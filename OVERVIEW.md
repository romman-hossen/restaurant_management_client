# HungryMania: পুরো প্রজেক্টের ওভারভিউ

রেস্টুরেন্ট চালানোর একটা সম্পূর্ণ ওয়েবসাইট। কাস্টমার খাবার অর্ডার করে আর টেবিল
বুক করে, অ্যাডমিন ড্যাশবোর্ড থেকে সব সামলায়।

## কোন অংশ কী করে

| অংশ | কী দিয়ে তৈরি | কাজ |
| --- | --- | --- |
| Client (এই repo) | Next.js, Tailwind, shadcn/ui, Better Auth | সব পেজ, আর লগইন |
| Server (`restaurant_management_server`) | Express, Mongoose, Zod, jose-cjs | মেনু, অর্ডার, রিজার্ভেশন, ড্যাশবোর্ডের ডাটা |
| Database | MongoDB Atlas | দুটো অংশ একই database ব্যবহার করে |

## লগইন কীভাবে কাজ করে

1. কাস্টমার ওয়েবসাইটে লগইন করে। Better Auth পাসওয়ার্ড মিলিয়ে একটা session বানায়।
2. ব্রাউজার Better Auth থেকে একটা JWT নেয় আর `sessionStorage`-এ রাখে। ১৫ মিনিট পর
   নিজে থেকেই নতুন একটা আসে।
3. Server-এ প্রতিটা request-এর সাথে যায় `Authorization: Bearer <token>`।
4. Server `jose-cjs` দিয়ে token যাচাই করে, তারপর database-এ দেখে লগইনটা এখনো চালু কি না।
5. লগআউট করলে বা পাসওয়ার্ড বদলালে পুরোনো token সাথে সাথে বাতিল।

লগইন ছাড়া শুধু হোম, লগইন, রেজিস্টার, পাসওয়ার্ড ভুলে যাওয়া আর যোগাযোগ পেজ খোলে।
বাকি যেকোনো পেজে গেলে `src/proxy.js` লগইন পেজে পাঠায়, লগইনের পর আবার সেই পেজেই ফেরত আনে।

## কাস্টমার যা পারে

- মেনু আর ক্যাটাগরি দেখা, খোঁজা
- কার্টে যোগ করে অর্ডার দেওয়া, অর্ডারের অবস্থা দেখা, খাবারে স্টার দেওয়া
- টেবিল বুক করা বা বাতিল করা
- নিজের প্রোফাইল আর পাসওয়ার্ড বদলানো, মেসেজ পাঠানো

## অ্যাডমিন যা পারে

অ্যাডমিন একটা সাধারণ অ্যাকাউন্ট, যার `role` হলো `admin`। শুধু তার মেনুতে "Admin" দেখা
যায়। অন্য কেউ ঠিকানা লিখে ঢুকতে চাইলেও server তাকে আটকে দেয়।

| পেজ | কাজ |
| --- | --- |
| Dashboard | মোট অর্ডার, আয়, চার্ট |
| Cart | কার্ড আকারে খাবার দেখা, পপআপে নতুন খাবার যোগ |
| Manage Orders | অর্ডার আর পেমেন্টের অবস্থা বদলানো |
| Food Management, Manage Category | খাবার ও ক্যাটাগরি যোগ, এডিট, ডিলিট |
| Customers | অ্যাকাউন্ট বন্ধ বা চালু করা, নতুন পাসওয়ার্ড দেওয়া |
| Reservations, Manage Payment, Messages | বুকিং, পেমেন্ট, কাস্টমারের মেসেজ |
| Audit Logs | কে কখন কী বদলেছে |
| Settings | রেস্টুরেন্টের তথ্য, থিম (গাঢ়/হালকা), ভাষা |

প্রথম অ্যাডমিন বানাতে আগে ওয়েবসাইটে রেজিস্টার করুন, তারপর server ফোল্ডারে চালান:

```bash
npm run make-admin -- apnar@email.com
```

এরপর লগআউট করে আবার লগইন করুন।

## Vercel-এ যা যা বসাতে হবে

| Project | নাম | মান |
| --- | --- | --- |
| Server | `MONGO_URI` | MongoDB Atlas-এর লিংক |
| Server | `BETTER_AUTH_URL` | client-এর live ঠিকানা |
| Client | `MONGO_URI` | server-এর মতো একই লিংক |
| Client | `BETTER_AUTH_URL` | client-এর নিজের live ঠিকানা |
| Client | `BETTER_AUTH_SECRET` | নিজের কম্পিউটারের `.env`-এ যেটা আছে, হুবহু সেটাই |
| Client | `NEXT_PUBLIC_API_URL` | server-এর live ঠিকানা |

বসানোর পর দুটো project-ই আবার deploy করতে হয়।

`BETTER_AUTH_SECRET` দুই জায়গায় আলাদা হলে লগইনের token বানানো যাবে না, কারণ local আর
live একই database ব্যবহার করে, আর token-এর চাবি ওই secret দিয়ে তালা দেওয়া থাকে।

## কোডে কী কোথায়

- Client: `src/app` (পেজ), `src/components`, `src/lib/auth.js` (Better Auth),
  `src/lib/token.js` (JWT), `src/lib/api.js` (server-এ request), `src/app/globals.css` (থিমের রং)
- Server: `src/routes` → `src/controllers` → `src/services` → `src/models`,
  আর `src/common/token.js` (token যাচাই)
