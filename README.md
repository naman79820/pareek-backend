# MediStore Backend (JavaScript)

A ready-to-run Node.js + Express + MongoDB backend for the MediStore project.

## Quick start

1. Clone or extract this folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in values (MongoDB URI, Cloudinary, email, Twilio credentials).
4. Start MongoDB locally or point `MONGODB_URI` to Atlas.
5. Run `npm run seed` to create admin and sample data.
6. Run `npm run dev` to start the server (nodemon).

## Endpoints
- `POST /api/admin/login` - Admin login
- `GET /api/categories` - Get categories
- `POST /api/categories` - Create category (admin)
- `GET /api/products` - Get products
- `POST /api/products` - Create product (admin)
- `POST /api/inquiries` - Submit inquiry (customer)
- `GET /api/inquiries` - Admin-only list inquiries
- `POST /api/uploads/cloudinary` - Admin image upload (multipart/form-data, field `file`)

## Notes
- Attach `Authorization: Bearer <token>` header for admin-protected routes after login.
- Inquiry endpoint attempts to send WhatsApp (via Twilio) and an email; failures are logged but do not block saving the inquiry.

## Troubleshooting
- If email sending fails with Gmail, create an App Password or use SMTP provider credentials.
- For Cloudinary uploads, ensure `CLOUDINARY_*` env vars are set.

