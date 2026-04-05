# CS432 - Databases | Assignment 3 | Track 1
### CheckInOut - Hostel Management System
**Mohit Kamlesh Panchal - 23110208**

---

## Module A - Transaction Engine & Crash Recovery

Extends the Assignment 2 B+ Tree DBMS with full ACID transaction support, write-ahead logging, and crash recovery.

| What | Where |
|---|---|
| B+ Tree implementation | `module-a/database/bplustree.py` |
| Table & DatabaseManager | `module-a/database/table.py`, `module-a/database/db_manager.py` |
| Transaction Manager (BEGIN/COMMIT/ROLLBACK) | `module-a/transaction_manager.py` |
| Write-Ahead Log (WAL) | `module-a/write_ahead_log.py` |
| Crash Recovery | `module-a/recovery_manager.py` |
| B+ Tree persistence (JSON serialization) | `module-a/bplus_persistence.py` |
| Base setup demo (3 B+ Tree relations) | `module-a/setup_demo.py` |
| Transaction tests | `module-a/test_transactions.py` |
| ACID validation experiments | `module-a/test_acid_validation.py` |
| Crash recovery tests | `module-a/test_recovery.py` |
| Report + visualisations + benchmarks (Assignment 2) | `module-a/report.ipynb` |

---

## Module B - Concurrent Workload & Stress Testing

Extends the Assignment 2 Next.js API with multi-user stress tests, race condition detection, and failure simulation.

| What | Where |
|---|---|
| API routes (CRUD) | `module-b/app/api/` |
| Auth (JWT + bcrypt) | `module-b/lib/auth.ts` |
| RBAC middleware | `module-b/lib/middleware.ts` |
| Audit logging | `module-b/lib/audit.ts` |
| Database schema (Drizzle) | `module-b/lib/db/schema.ts` |
| SQL indexes | `module-b/sql/indexes.sql` |
| Benchmark script | `module-b/sql/benchmark.py` |
| Concurrent user simulation | `module-b/stress/concurrent_test.py` |
| Race condition test | `module-b/stress/race_condition_test.py` |
| Failure simulation | `module-b/stress/failure_simulation.py` |
| Stress test | `module-b/stress/stress_test.py` |
| Stress test results | `module-b/stress/results/` |
| Assignment 2 Module B report | `module-b/assignment2_report.md` |

---

## Assignment 3 Report

`group_cio_report.pdf` - main submission report covering Module A (transactions, WAL, recovery, ACID experiments) and Module B (concurrent workload, race conditions, failure simulation, stress test).
