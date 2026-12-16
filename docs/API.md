# API Documentation
Base URL: `http://localhost:5000/api` — protected routes need header `Authorization: Bearer <token>`.

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | /auth/register | public | Register (admin / donor / hospital) |
| POST | /auth/login | public | Login, returns JWT |
| GET | /auth/me | any | Current user |
| GET | /dashboard | any | Totals, inventory, low-stock groups |
| GET | /donors?bloodGroup=O+&search=mysuru | any | Search / filter donors |
| POST | /donors | admin, donor | Register donor |
| DELETE | /donors/:id | admin | Delete donor |
| GET | /inventory | any | Units per blood group |
| PATCH | /inventory/:bloodGroup `{delta}` | admin | Add / remove units |
| GET | /requests?status=Pending | any | List requests |
| POST | /requests | admin, hospital | Create blood request |
| PATCH | /requests/:id/approve | admin, hospital | Approve + deduct stock (transaction) |
| PATCH | /requests/:id/reject | admin, hospital | Reject request |
| GET | /appointments | any | List appointments |
| POST | /appointments | any | Book appointment |
| PATCH | /appointments/:id/complete | admin, hospital | Complete donation (+1 unit) |
| PATCH | /appointments/:id/cancel | any | Cancel appointment |
