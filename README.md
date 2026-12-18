# HungryMania - Restaurant Management Client

Next.js (App Router), Tailwind CSS and shadcn/ui.
API: https://github.com/romman-hossen/restaurant_management_server

## Run

Start the server first, then:

```bash
npm install
cp .env.example .env.local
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

## Language

An admin picks English or Bangla on the Settings page. In the code a text is
written as `t("Add to cart")`, or `<T>Add to cart</T>` on a server page, and its
translation goes in `src/lib/bangla.js`. Without one it stays English.

## Deploy on Vercel

Set `NEXT_PUBLIC_API_URL` in the Vercel project to the address of the deployed
server, then run `vercel --prod`. Locally it keeps using `.env.local`.
