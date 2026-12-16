# Database Schema
Tables: `users`, `donors`, `blood_inventory`, `blood_requests`, `appointments` (see `database/schema.sql`).

- `users.role` is an ENUM: admin / donor / hospital — this powers role-based access.
- `donors.blood_group` and `donors.city` are indexed for fast donor search.
- `blood_inventory` has one row per blood group with a `CHECK (units >= 0)` constraint.
- `blood_requests.requested_by` and `donors.user_id` reference `users(id)`.
- `appointments.donor_id` references `donors(id)` with `ON DELETE CASCADE`.
- Approving a request runs in a transaction with `SELECT ... FOR UPDATE`, so two approvals cannot over-draw the same stock.
