# WedPlan — Wedding Planning Platform

## Project Description

WedPlan is a wedding planning platform where customers can discover wedding-related services and request bookings from vendors. Vendors can manage their services and booking requests, while admins manage users, services, and transactions.

## Live Website

https://ahlia-wedplan-client.vercel.app

## GitHub Repositories

- **Client:** https://github.com/sabikunnahar04/ahlia-wedplan-client
- **Server:** https://github.com/sabikunnahar04/ahlia-wedplan-server

## Important Features

### Customer
- Browse wedding services.
- Search services by name.
- Filter services by category and location.
- View service details, images, and vendor information.
- Request service bookings.
- Track booking status.
- Cancel pending bookings.
- Manage profile information.

### Vendor
- Create and manage wedding services.
- Upload multiple service images.
- Manage booking requests.
- Accept or reject booking requests.
- Manage service availability.
- Free plan supports up to 3 active services.
- Premium plan allows unlimited active services.

### Admin
- Manage customers and vendors.
- Search and filter users.
- Block and unblock users.
- Approve or reject services.
- Manage service listings.
- View platform transactions.
- Monitor dashboard statistics.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- ShadCN UI
- Framer Motion

### Backend
- Node.js
- Express.js
- MongoDB

### Authentication
- Better Auth
- Google Authentication
- JWT

### Payment and Image Hosting
- Stripe Checkout
- ImgBB

## Installation Instructions

### 1. Clone the Client Repository

```bash
git clone https://github.com/sabikunnahar04/ahlia-wedplan-client.git
```

### 2. Install Client Dependencies

```bash
cd ahlia-wedplan-client
npm install
```

### 3. Configure Client Environment Variables

Create a `.env.local` file in the client project root.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_better_auth_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

### 4. Clone the Server Repository

Open another terminal and run:

```bash
git clone https://github.com/sabikunnahar04/ahlia-wedplan-server.git
```

### 5. Install Server Dependencies

```bash
cd ahlia-wedplan-server
npm install
```


## How to Run the Project Locally

### Run the Server

Inside the server project folder:

```bash
npm run dev
```

The backend server will run on:

http://localhost:5000

### Run the Client

Open another terminal inside the client project folder:

```bash
npm run dev
```

Open the website in your browser:

http://localhost:3000

## Deployment

- Frontend is deployed on Vercel.
- Backend is deployed on Vercel.
- MongoDB is used for database storage.
- Stripe Checkout handles payments.
- Stripe webhook verifies payment events before Premium activation.

## Project Goal

The goal of WedPlan is to make wedding planning easier by connecting customers with wedding service providers through a simple, secure, and user-friendly platform.