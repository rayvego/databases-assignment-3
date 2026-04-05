import { NextRequest, NextResponse } from "next/server";
import { eq, sql, and } from "drizzle-orm";
import { db, allocation, room } from "@/lib/db";
import { requireAuth, requireAdmin, isNextResponse } from "@/lib/middleware";
import { logAction } from "@/lib/audit";

export async function GET(request: NextRequest) {
  const session = await requireAuth(request);
  if (isNextResponse(session)) return session;

  try {
    const allocations = await db.select().from(allocation);
    return NextResponse.json(allocations);
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await requireAdmin(request);
  if (isNextResponse(session)) return session;

  try {
    const body = await request.json();
    const roomId = body.roomId;

    // Atomically try to increment occupancy only if there's capacity
    // This uses SQL to do the comparison in a single atomic operation
    const updateResult = await db
      .update(room)
      .set({ currentOccupancy: sql`current_occupancy + 1` })
      .where(and(
        eq(room.roomId, roomId),
        sql`current_occupancy < capacity`
      ))
      .returning();

    // If no rows were updated, the room is at full capacity
    if (updateResult.length === 0) {
      // Check if room exists
      const roomCheck = await db
        .select()
        .from(room)
        .where(eq(room.roomId, roomId));

      if (roomCheck.length === 0) {
        return NextResponse.json({ error: "Room not found" }, { status: 404 });
      }
      return NextResponse.json(
        { error: "Room is at full capacity" },
        { status: 409 }
      );
    }

    // Occupancy incremented successfully, now insert the allocation
    // If INSERT fails, we need to rollback the occupancy increment
    let newAllocation: typeof allocation.$inferInsert;
    try {
      const insertResult = await db
        .insert(allocation)
        .values(body)
        .returning();
      newAllocation = insertResult[0];
    } catch (insertError) {
      // Rollback: decrement occupancy since INSERT failed
      try {
        await db
          .update(room)
          .set({ currentOccupancy: sql`current_occupancy - 1` })
          .where(eq(room.roomId, roomId));
      } catch (rollbackError) {
        console.error("Failed to rollback occupancy:", rollbackError);
      }
      throw insertError;
    }

    logAction({
      tableName: "allocation",
      action: "INSERT",
      recordId: newAllocation.allocationId,
      performedBy: session.userId,
      details: {
        studentId: newAllocation.studentId,
        roomId: newAllocation.roomId,
      },
    });

    return NextResponse.json(newAllocation, { status: 201 });
  } catch (error) {
    console.error("POST /api/allocations:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
