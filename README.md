# HungryMania - Restaurant Management Client

Next.js (App Router), Tailwind CSS and shadcn/ui.
API: https://github.com/romman-hossen/restaurant_management_server

## Run

Start the server first, then:

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

Open http://localhost:3000

## Pages

| Path             | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `/`              | Categories, the 6 most ordered items, services   |
| `/menu`          | The whole menu                                   |
| `/items`         | All items, with search and a category filter     |
| `/categories`    | All categories                                   |
| `/cart`          | Your cart and placing an order (login needed)    |
| `/orders`        | Your orders, with search and stars for the food  |
| `/reservations`  | Book a table, see and cancel your bookings       |
| `/about`         | About the restaurant                             |
| `/contact`       | Address, hours and a contact form                |
| `/profile`       | Your details and password                        |
| `/register`, `/login` | Create an account, log in                   |
| `/forgot-password` | How to get a new password from the restaurant  |

**Dashboard, only for admins**

| Path                  | What it does                                |
| --------------------- | ------------------------------------------- |
| `/admin/dashboard`    | Numbers, charts and recent orders           |
| `/admin/cart`         | Item cards, with a popup to create one      |
| `/admin/orders`       | Live orders, payment and order status       |
| `/admin/menu`         | Add, edit, delete and switch off menu items |
| `/admin/categories`   | Add, edit, hide and delete categories       |
| `/admin/customers`    | Customer accounts                           |
| `/admin/reservations` | Table bookings                              |
| `/admin/payments`     | Payments, mark as paid, failed or refunded   |
| `/admin/messages`     | Messages from the contact form              |
| `/admin/audit-logs`   | Who changed what, with filters              |
| `/admin/profile`      | Your details and password                   |
| `/admin/settings`     | Restaurant details, emails, look, language  |

The server README explains how to make the first admin.

## Alerts

The alerts in the corner use [Sonner](https://sonner.emilkowal.ski).
Call `showSuccess`, `showError` or `showInfo` from `src/lib/notify.js`. Instead of
`window.confirm` use `if (!(await askFirst("Sure?"))) return;`.
`src/components/Alerts.jsx` draws them in the colours of the theme.

## Login

[Better Auth](https://www.better-auth.com) runs on this website (`src/lib/auth.js`,
`/api/auth`) and keeps accounts in MongoDB.

1. Logging in sets a safe cookie (httpOnly) for this website.
2. The browser then asks Better Auth for a JWT and keeps it in `sessionStorage`
   (`src/lib/token.js`).
3. Every request to the restaurant server sends it as `Authorization: Bearer ...`
   (`src/lib/api.js`). After 15 minutes a new one is fetched by itself.

Without a login only the home page, login, register, forgot password and contact
open. `src/proxy.js` sends every other page to `/login` and back again after it.

## Language

An admin picks English or Bangla on the Settings page. In the code a text is
written as `t("Add to cart")`, or `<T>Add to cart</T>` on a server page, and its
translation goes in `src/lib/bangla.js`. Without one it stays English.

## Deploy on Vercel

Add these to the Vercel project, then deploy again:

| Name                  | Value                                              |
| --------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | address of the deployed restaurant server          |
| `MONGO_URI`           | the same database as the server                    |
| `BETTER_AUTH_URL`     | address of this website, also set on the server    |
| `BETTER_AUTH_SECRET`  | the same text as in your local `.env`, because both use the same database |
