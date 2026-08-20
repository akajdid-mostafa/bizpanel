<div align="center">

# BizPanel

**A modern, full-featured business management dashboard built with Next.js**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)](https://www.chartjs.org)

[Live Demo](https://bizpaneel.netlify.app) &nbsp;|&nbsp; [Report Bug](https://github.com/akajdid-mostafa/bizpanel/issues) &nbsp;|&nbsp; [Request Feature](https://github.com/akajdid-mostafa/bizpanel/issues)

</div>

---

## About

BizPanel is a comprehensive SaaS-style admin dashboard designed for managing online retail businesses. It provides a clean, modern interface with a full suite of tools — from analytics and inventory to customer management and marketing campaigns.

> All data is mock/simulated. No real backend is connected — this project focuses on frontend architecture, UI/UX, and component design.

## Features

### Authentication
- Login, Registration, Email Verification (OTP), Forgot Password
- Centered card layout with branded branding

### Dashboard Analytics
- Revenue, orders, avg. order value, lifetime value stats
- Sales performance line chart (net income, total sales, revenue)
- Payment methods doughnut chart (cash, card, wallet)
- Inventory alerts & employee performance widgets

### Product Management
- Product grid with category filtering (Shoes, Clothing, Accessories, Electronics)
- Create, Edit, Delete products with slide-in drawers and modals

### Customer & Employee Management
- Customer table with status, spending, and last order info
- Employee cards with department/status filters
- Full CRUD operations for both

### Sales & Transactions
- Sales history with status tracking (Completed, Pending, Cancelled, Refunded)
- Create new transactions with product catalog selection
- Multi-step checkout flow (Address → Payment → Review)

### Marketing
- Campaign cards with reach, clicks, and conversion metrics
- Create, edit, delete, and stop campaigns

### History & Notifications
- Transaction, refund, and activity log tabs
- Notification center with All / Unread / Archived filters

### Settings & Profile
- Language, timezone, notification, and security settings
- User profile with editable info, connected accounts, and activity timeline

### Integrations
- Connect/disconnect third-party services (Slack, Stripe, Google Analytics, Mailchimp, Shopify, Zapier)

### Help Center
- Searchable help articles with category browsing and dynamic routes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (Pages Router) |
| UI | React 19 |
| Styling | Tailwind CSS 4 |
| Charts | Chart.js + react-chartjs-2 |
| Icons | react-icons (Feather Icons) |
| Font | Inter (Google Fonts) |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
git clone https://github.com/akajdid-mostafa/bizpanel.git
cd bizpanel
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production

```bash
npm run build
npm run start
```

## Project Structure

```
bizpanel/
├── components/
│   ├── layout/        # Layout, Sidebar, Navbar, AuthLayout
│   ├── cards/         # StatsCard, ProductCard
│   ├── charts/        # SalesPerformanceChart, PaymentMethodsChart
│   ├── tables/        # OrderListTable
│   ├── widgets/       # InventoryAlerts, EmployeePerformance
│   ├── drawers/       # Create drawers (Order, Product, Customer, etc.)
│   ├── modals/        # View, Edit, Delete modals for all entities
│   ├── dropdowns/     # Filter and action dropdowns
│   ├── checkout/      # Step indicator, input groups, summary
│   └── popup/         # Payment, success, and promo popups
├── pages/
│   ├── index.jsx              # Login
│   ├── register.jsx           # Registration
│   ├── verify.jsx             # Email verification
│   ├── forgot-password.jsx    # Password reset
│   └── dashboard/
│       ├── index.jsx          # Main dashboard
│       ├── products.jsx       # Product management
│       ├── customers.jsx      # Customer management
│       ├── employees.jsx      # Employee management
│       ├── sales.jsx          # Sales history
│       ├── transaction.jsx    # Create transaction
│       ├── checkout.jsx       # Checkout flow
│       ├── marketing.jsx      # Marketing campaigns
│       ├── history.jsx        # Activity history
│       ├── notifications.jsx  # Notifications
│       ├── settings.jsx       # App settings
│       ├── profile.jsx        # User profile
│       ├── integrations.jsx   # Third-party integrations
│       └── help/              # Help center with dynamic routes
├── styles/
│   └── globals.css    # Tailwind + CSS variables + dark mode
└── public/            # Static assets (favicon, icons)
```

## Author

**Mostafa Akajdid**

- GitHub: [@akajdid-mostafa](https://github.com/akajdid-mostafa)
- LinkedIn: [Mostafa Akajdid](https://www.linkedin.com/in/mostafa-akajdid/)
- Portfolio: [akajdidm.vercel.app](https://akajdidm.vercel.app/)
- Email: mostafaakajdid6@gmail.com

## Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).
