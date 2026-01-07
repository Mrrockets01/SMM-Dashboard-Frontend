# TurboSMM - Social Media Marketing Panel

## Overview

TurboSMM is a social media marketing (SMM) panel application that allows users to purchase social media services (likes, followers, views, etc.). The platform features a modern React frontend with a dark violet/indigo theme, an Express backend API, and PostgreSQL database storage. Users can browse services by category, place orders, track order history, and manage their account balance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom design tokens (dark theme with violet/indigo accent colors)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a page-based architecture with shared layout components (Sidebar, Header). Custom hooks in `use-smm.ts` encapsulate all API interactions using React Query.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type safety
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session**: Currently uses mock authentication for demo purposes (attaches demo user to requests)

The backend uses a storage abstraction layer (`IStorage` interface) implemented by `DatabaseStorage` class, allowing for easy testing or database swapping.

### Data Storage
- **Database**: PostgreSQL (configured via `DATABASE_URL` environment variable)
- **Schema**: Four main tables:
  - `users` - Account info and balance (numeric with 2 decimal precision)
  - `categories` - Service groupings with sort order
  - `services` - Individual offerings with rate per 1000, min/max quantities
  - `orders` - User purchases with status tracking (pending/processing/completed/canceled)
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization

### Shared Code Structure
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts` - Drizzle table definitions and Zod insert schemas
- `routes.ts` - API endpoint definitions with request/response type schemas

This pattern ensures type safety across the full stack.

### Build System
- Development: Vite dev server with HMR proxied through Express
- Production: esbuild bundles server code, Vite builds client to `dist/public`
- Certain dependencies are bundled to reduce cold start times (see `script/build.ts` allowlist)

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management
- **connect-pg-simple**: PostgreSQL session store (available but not currently in use)

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **Radix UI**: Accessible, unstyled component primitives (dialog, dropdown, tabs, etc.)
- **Tailwind CSS**: Utility-first styling with custom theme configuration
- **lucide-react**: Icon library
- **date-fns**: Date formatting utilities
- **wouter**: Lightweight client-side routing

### Backend Libraries
- **Express**: HTTP server framework
- **Zod**: Runtime type validation for API inputs/outputs
- **drizzle-zod**: Generate Zod schemas from Drizzle table definitions

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development experience plugins