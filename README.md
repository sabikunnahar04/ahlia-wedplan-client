
# WedPlan — Wedding Planning Platform

## Project Overview

WedPlan is a wedding planning platform where customers can discover wedding-related services and request bookings from vendors. Vendors can manage their services and booking requests, while admins manage users, services, and transactions.

## Live Website

https://ahlia-wedplan-client.vercel.app

## GitHub Repositories

- Client: https://github.com/sabikunnahar04/ahlia-wedplan-client
- Server: https://github.com/sabikunnahar04/ahlia-wedplan-server

## Features

### Customer
- Browse wedding services.
- Search services by name.
- Filter services by category and location.
- View service details, images, and vendor information.
- Request service bookings.
- Track booking status.
- Cancel pending bookings.
- Update profile information.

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

## Technologies Used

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

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sabikunnahar04/ahlia-wedplan-client.git
```

### 2. Go to the Project Folder

```bash
cd ahlia-wedplan-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Environment Variables

Create a `.env.local` file in the project root directory.

Add the required environment variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_better_auth_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Use your own credentials. Never upload secret keys or environment files to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

- Frontend is deployed on Vercel.
- Backend is deployed on Vercel.
- MongoDB is used for database storage.
- Configure the required environment variables in Vercel.
- Configure authentication and Google OAuth URLs for production.
- Configure the Stripe webhook endpoint for payment verification.

## Project Goal

The goal of WedPlan is to make wedding planning easier by connecting customers with wedding service providers through a simple, secure, and user-friendly platform.
