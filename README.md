# Event Management System

Full-stack assignment starter using:
- Frontend: React + Vite + React Router + TailwindCSS
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Auth/session: token-based (no `express-session`)

## Structure
- `client/` React app
- `server/` Express API

## Run
1. Install dependencies:
   - `cd client && npm install`
   - `cd ../server && npm install`
2. Ensure MongoDB is running locally (or via Docker mapped to host).
3. Configure backend env:
   - `cp server/.env.example server/.env`
   - Update `MONGODB_URI` / `MONGODB_DB` if needed
4. Start backend:
   - `cd server && npm run start`
5. Start frontend:
   - `cd client && npm run dev`

## Demo Users
- Admin: `admin1@mail.com / admin123`
- Vendor: `vendor1@mail.com / vendor123`
- User: `user1@mail.com / user123`

## Notes
- Password inputs are hidden.
- Role access is enforced:
  - Admin: maintenance/reports/transactions
  - User: reports/transactions only (no maintenance)
  - Vendor: vendor flows
- Add/Update Membership rules are implemented per assignment defaults.
- Signup pages available for Admin, Vendor, and User.
