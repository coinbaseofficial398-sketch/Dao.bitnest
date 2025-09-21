# Overview

BitNest is a Web 3.0 decentralized finance (DeFi) platform that provides liquidity management, ROI calculations, and community-driven financial services. The application features a modern React frontend with a Node.js Express backend, utilizing PostgreSQL for data persistence and real-time liquidity tracking from blockchain contracts.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **Routing**: Wouter for client-side routing with pages for dashboard, ecosystem, ROI calculator, admin panel, team management, and community features
- **UI Library**: Radix UI components with shadcn/ui for consistent design system
- **Styling**: Tailwind CSS with custom BitNest color scheme (primary green #00bf63, secondary lime #a3e635)
- **State Management**: TanStack Query for server state management with custom hooks for data fetching
- **Component Structure**: Modular components including liquidity display, navigation grid, and technical integrations

## Backend Architecture
- **Runtime**: Node.js with Express server using TypeScript
- **API Design**: RESTful endpoints for user management, liquidity data, admin operations, notifications, and ROI calculations
- **Database Layer**: Drizzle ORM with type-safe schema definitions
- **Storage Interface**: Abstracted storage layer with comprehensive CRUD operations for all entities
- **Error Handling**: Centralized error middleware with structured error responses
- **Email Integration**: Nodemailer for sending notifications and user alerts

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema**: Five main tables - users, liquidity_data, admin_users, notifications, and roi_calculations
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Connection**: Connection pooling with websocket support for real-time features

## Authentication and Authorization
- **Admin System**: Username/password authentication for administrative functions
- **User Management**: Wallet-based user identification without traditional authentication
- **Session Management**: Express sessions with PostgreSQL session store
- **Password Security**: bcrypt hashing for admin credentials

## External Dependencies
- **Blockchain Integration**: Neon Database serverless PostgreSQL for production data storage
- **Smart Contract**: Ethereum-based liquidity tracking from contract address 0x92b7807bF19b7DDdf89b706143896d05228f3121
- **Email Service**: Gmail SMTP for automated notifications and user communications
- **Social Platforms**: Telegram integration for community groups and news channels
- **Wallet Providers**: Support for MetaMask, TokenPocket, and Coinbase wallet connections
- **Development Tools**: Replit-specific plugins for development environment integration