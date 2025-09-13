# Overview

This is a precision engineering financial benchmarking web application that allows small manufacturing companies to compare their financial performance (revenue and EBIT) against four major industry competitors. The application provides data visualization through dual bar charts and includes a comment system for user feedback and admin moderation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based architecture
- **Styling**: Tailwind CSS with a comprehensive design system based on Material Design principles
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility and consistency
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Data Visualization**: Recharts library for responsive financial charts

## Backend Architecture
- **Framework**: Express.js with TypeScript for API development
- **Database ORM**: Drizzle ORM for type-safe database operations and schema management
- **API Design**: RESTful endpoints with proper error handling and validation
- **Development Environment**: Vite for fast development builds and hot module replacement

## Database Schema
- **Companies Table**: Stores user company submissions (name, contact info, financial data)
- **Competitors Table**: Industry leader financial data (DMG Mori, Okuma, Yamazaki Mazak, FANUC)
- **Comments Table**: User feedback system with approval workflow for moderation

## Design System
- **Color Palette**: Professional blue primary (#63 81% 45%) with dark surfaces for data-heavy analytics
- **Typography**: Inter font for exceptional readability in financial contexts
- **Layout**: Tailwind spacing units (4, 6, 8, 12, 16) for consistent component spacing
- **Charts**: Horizontal dual bar charts with color-coded user company highlighting and industry averages

## Data Flow
- Form submission validates user input through Zod schemas
- Financial data comparison fetches competitor data (placeholder for Yahoo Finance API integration)
- Charts display responsive visualizations with user company highlighted in success green
- Comment system includes admin approval workflow before publication

# External Dependencies

## Database
- **NeonDB**: PostgreSQL database service for data persistence
- **Connection**: Neon serverless driver with connection pooling

## UI Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Recharts**: Chart library for financial data visualization

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast bundling for production builds

## Planned Integrations
- **Yahoo Finance API**: Real-time competitor financial data (currently using mock data)
- **Replit Auth**: User authentication system (referenced in project requirements)

## Form Validation
- **Zod**: Runtime type checking and validation
- **React Hook Form**: Form state management with validation integration