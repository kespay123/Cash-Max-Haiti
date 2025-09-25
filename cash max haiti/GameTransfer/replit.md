# CashMax Haiti - Financial Services Platform

## Overview

CashMax Haiti is a comprehensive financial services platform designed for the Haitian market, offering gaming top-ups, currency exchange, and international money transfers. The application provides a user-friendly interface with 100% Haitian Creole localization and integrates with multiple payment methods including PayPal, Zelle, Cash App, Moncash, and Natcash.

The platform serves as a one-stop solution for digital financial services in Haiti, focusing on gaming credit purchases, rapid currency exchange between local and international payment methods, and global money transfers with competitive commission rates. All 7 individual transfer services (Western Union, MoneyGram, CAM Transfer, Ria Transfer, Zelle, PayPal, Wise) are fully operational with complete Haitian Creole interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client application is built with React 18 and TypeScript, utilizing a modern component-based architecture. The UI is styled with Tailwind CSS and uses shadcn/ui components for consistent design patterns. Routing is handled by Wouter for lightweight client-side navigation. State management is implemented through TanStack Query for server state and React hooks for local state.

The application uses Vite as the build tool and development server, providing fast hot module replacement and optimized builds. The frontend is structured with clear separation of concerns: pages for route components, components for reusable UI elements, hooks for custom logic, and lib for utilities and configuration.

### Backend Architecture
The server is built with Express.js and TypeScript, following a RESTful API design pattern. The backend uses an in-memory storage implementation that can be easily replaced with a database solution. The API handles user management, transaction processing, commission calculations, and payment method configurations.

The server implements comprehensive error handling, request logging, and CORS support. PayPal integration is handled through the official PayPal Server SDK with proper environment-based configuration for sandbox and production modes.

### Data Storage
The application uses Drizzle ORM with PostgreSQL as the primary database solution. The schema defines tables for users, transactions, commission settings, payment methods, and admin commissions. The database is configured through environment variables and uses Drizzle Kit for migrations.

A temporary in-memory storage implementation is used for development and testing, allowing the application to run without a database dependency while maintaining the same interface for easy migration to persistent storage.

### Authentication and Authorization
The system implements role-based access control with user and admin roles. Users can access their own transactions and perform financial operations, while admins have additional privileges for managing commission settings, viewing system statistics, and monitoring all transactions.

Session management and user verification are handled through the user model, with plans for implementing secure authentication mechanisms including password hashing and session tokens.

### Commission System
The platform implements a flexible commission system that supports different rates for various transaction types (gaming, exchange, transfer, payment). Commission settings are configurable through the admin interface and automatically calculated during transaction processing.

Admin commissions are tracked separately to provide insights into platform revenue and fee collection across different service categories. The Admin Account tab allows for complete commission management and withdrawal configuration with earnings automatically directed to the admin account.

### Transfer Services
Seven individual transfer service pages are fully implemented:
- **Western Union**: Complete form with sender/receiver info, country/city selection, and estimated 15-30 minute processing
- **MoneyGram**: Streamlined interface with 10-20 minute processing time
- **CAM Transfer**: Rapid processing with 5-15 minute delivery times  
- **Ria Transfer**: International transfer service with 10-30 minute processing
- **Zelle**: Instant transfers with email/phone receiver identification
- **PayPal**: Direct email-based transfers with instant processing
- **Wise**: Multi-currency support with 1-2 business day processing

All transfer pages feature complete Haitian Creole interface, real-time balance checking, commission calculation, and form validation.

## External Dependencies

### Payment Processing
- **PayPal SDK**: Official PayPal Server SDK for handling payment processing, order creation, and capture operations
- **Neon Database**: PostgreSQL database hosting service configured through environment variables

### Frontend Libraries
- **shadcn/ui**: Comprehensive UI component library built on Radix UI primitives
- **TanStack Query**: Server state management and caching solution for API interactions
- **Wouter**: Lightweight client-side routing library
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library providing consistent iconography

### Development Tools
- **Vite**: Fast build tool and development server with TypeScript support
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL support
- **ESBuild**: JavaScript bundler for server-side code compilation

### Third-Party Services
- **PayPal**: Payment processing for add money functionality
- **Font Awesome**: Additional icons for payment method representations
- **Google Fonts**: Inter font family for consistent typography

The application is designed to be easily deployable on various platforms with environment-based configuration for database connections, PayPal credentials, and other service integrations.