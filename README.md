# PizzaHub

PizzaHub is an online pizza ordering and delivery marketplace where customers can order food, vendors can manage their products and orders, and admins can manage the platform.

## Live Website

https://pizza-hub-client-smoky.vercel.app

## Key Features

- Responsive and user-friendly interface.
- Email, Google and GitHub authentication.
- Role-based dashboards for Customers, Vendors and Admins.
- Product search, filtering and sorting.
- Product management and image uploads.
- Customer order placement and cancellation.
- Vendor order acceptance and rejection.
- Free and Premium vendor membership.
- Stripe payment integration.
- Admin user management and product approval.
- Dashboard statistics and charts.
- User profile management.
- Order status timeline.
- Dark and light theme switching.

## Technologies Used

- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Shadcn UI
- Better Auth
- MongoDB
- Motion
- Recharts
- Stripe
- ImgBB

## Installation

Clone the repository:

```bash
git clone https://github.com/marufibnehossain/PizzaHub-Client.git
cd PizzaHub-Client
npm install
```

Create a `.env.local` file with the required environment variables:

```env
MONGODB_URI=
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
IMGBB_API_KEY=
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run the project:

```bash
npm run dev
```

## Server Repository

https://github.com/marufibnehossain/PizzaHub-Server