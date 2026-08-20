# CommerceHub

CommerceHub is a Node.js microservices backend for an e-commerce platform. It manages users, products, carts, orders, payments, notifications, seller reporting, and an AI shopping assistant through independently running services.

## What the Project Does

A customer can:

- Register and log in securely.
- Manage saved delivery addresses.
- Browse, search, and view products.
- Add products to a personal cart.
- Create orders from cart items.
- Make and verify payments through Razorpay.
- Receive email notifications for account and payment events.
- Use the AI Buddy assistant to search products and add products to the cart.

A seller can:

- Create and manage products.
- Upload product images through ImageKit.
- View seller-owned products and orders.
- View sales, revenue, and top-selling product metrics.

## Architecture

The project is divided into eight independently running services:

| Service          | Port | Responsibility                                                   |
| ---------------- | ---: | ---------------------------------------------------------------- |
| Auth             | 3000 | Registration, login, JWT authentication, logout, and addresses   |
| Product          | 3001 | Product creation, search, updates, deletion, and image uploads   |
| Cart             | 3002 | User cart and cart item management                               |
| Order            | 3003 | Order creation, order history, cancellation, and address updates |
| Payment          | 3004 | Razorpay payment creation and verification                       |
| AI Buddy         | 3005 | Socket.IO AI assistant for product and cart actions              |
| Notification     | 3006 | Email notifications consumed from RabbitMQ events                |
| Seller Dashboard | 3007 | Seller products, orders, and sales metrics                       |

Each service has its own Express application, routes, controllers, models, database connection, and package configuration.

## Communication Flow

- **HTTP/REST** is used for client requests and communication between selected services.
- **MongoDB** stores service data.
- **Redis** supports authentication-related token storage.
- **RabbitMQ** carries asynchronous events such as user creation, product creation, order creation, and payment updates.
- **Socket.IO** provides the real-time connection for AI Buddy.
- **Razorpay** handles payment operations.
- **ImageKit** stores product images.
- **Google Gemini through LangChain** powers the AI assistant.

The seller dashboard maintains its own read models and receives data through RabbitMQ events.

## Project Structure

```text
commercehub/
├── auth/
├── product/
├── cart/
├── order/
├── payment/
├── notification/
├── seller-dashboard/
└── ai-buddy/
```

Each service can be installed and started independently from its own directory.

## Environment Configuration

The services read configuration from environment variables. Create a `.env` file in the relevant service directory and provide the values required by that service.

Common variables include:

```env
MONGO_URI=
JWT_SECRET=
RABBIT_URL=
REDIS_HOST=
REDIS_PORT=
REDIS_PASSWORD=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
EMAIL_USER=
CLIENT_ID=
CLIENT_SECRET=
REFRESH_TOKEN=
GOOGLE_API_KEY=
```

Do not commit real credentials or `.env` files.

## Running a Service

From a service directory:

```bash
npm install
npm run dev
```

For a normal start:

```bash
npm start
```

The services require their dependent infrastructure and credentials to be available. RabbitMQ, MongoDB, and Redis must be configured before starting services that use them.

## Project Scope

CommerceHub is a backend learning and portfolio project demonstrating how an e-commerce system can be separated into domain-focused microservices and connected with synchronous APIs and asynchronous events. It is currently a prototype intended for development and experimentation rather than a complete production deployment.
