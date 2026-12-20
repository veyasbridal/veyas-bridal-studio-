# Veyas Bridal Studio website

A responsive Next.js appointment-booking website for Veyas Bridal Studio, Salem.

## Included
- Luxury editorial-style responsive landing page
- Services and prices based on the details supplied
- Guest appointment request form
- Date and time selection
- Supabase database storage with unique date/time slot protection
- Resend acknowledgement email to the customer
- Optional new-booking notification to the studio
- Pay-at-studio wording; no online payment collection

## Before launch
This project is built, but it is **not live yet**. To accept real bookings, connect your own Supabase and Resend accounts and deploy it.

### 1. Install
Use Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
```

### 2. Set up Supabase
1. Create a project at https://supabase.com.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and `service_role` key into `.env.local`.
4. Keep `SUPABASE_SERVICE_ROLE_KEY` secret. Never add it to a `NEXT_PUBLIC_` variable.

### 3. Set up Resend email
1. Create an account at https://resend.com.
2. Create an API key and add it as `RESEND_API_KEY`.
3. Verify a sending domain and set `BOOKING_FROM_EMAIL` to an address on that domain.
4. Optionally set `STUDIO_NOTIFICATION_EMAIL` to the email address that should receive every new booking.

### 4. Run locally
```bash
npm run dev
```
Open http://localhost:3000.

### 5. Deploy
Push the project to a private GitHub repository and import it into https://vercel.com.
Add the same environment variables in Vercel → Project → Settings → Environment Variables, then deploy.
Set `NEXT_PUBLIC_SITE_URL` to the deployed website URL.

## Important operational notes
- The form records a request as `pending`; it does not automatically confirm the appointment.
- The unique date/time index prevents double-booking one slot. Adjust the slot list in `components/BookingForm.tsx` and the API allow-list together if your opening hours change.
- The studio should contact the customer to confirm the requested slot.
- The studio's notification email is optional but recommended.
- Replace the decorative photo placeholders in `app/globals.css` with your own licensed studio/bridal photos before publishing.
- Verify the service prices and timings before launch.
