# Overview

This is a modern barbershop website built as a single-page application featuring ultra-modern animations and premium design. The application is designed to create an impressive, jaw-dropping user experience with smooth animations, parallax effects, and interactive elements. The website showcases barbershop services with sections for About, Services, Portfolio (Our Work), Customer Reviews, and Contact/Location information.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Animations**: Framer Motion for complex animations, parallax effects, and scroll-triggered animations
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Component Structure**: Modular component architecture with separate sections (Hero, About, Services, Work, Reviews, Contact, Footer)

## Backend Architecture
- **Server**: Express.js with TypeScript
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Database Integration**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: Hot reload and development middleware with Vite integration

## Animation & Interaction Design
- **Scroll Animations**: Custom hooks for scroll-triggered reveals and parallax effects
- **Performance**: Intersection Observer API for efficient scroll detection
- **Mobile Responsive**: Adaptive animations that work across device sizes
- **Interactive Elements**: Hover effects, zoom animations, and smooth transitions

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema**: User management system with username/password authentication
- **Migrations**: Database migrations handled through Drizzle Kit
- **Development Storage**: In-memory storage implementation for development/testing

## Development Environment
- **Build System**: Vite with React plugin and TypeScript support
- **Development Tools**: Runtime error overlay, hot module replacement
- **Code Organization**: Monorepo structure with shared schemas between client and server
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)

# External Dependencies

## UI and Animation Libraries
- **shadcn/ui**: Complete UI component library built on Radix UI primitives
- **Framer Motion**: Advanced animation library for React applications
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

## Database and Backend Services
- **Neon Database**: Serverless PostgreSQL database platform (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Express.js**: Web application framework for Node.js

## Development and Build Tools
- **Vite**: Modern build tool with fast hot reload and optimized builds
- **TypeScript**: Static type checking for enhanced development experience
- **ESBuild**: Fast JavaScript bundler for production builds

## Utility Libraries
- **TanStack Query**: Powerful data synchronization for React
- **React Hook Form**: Performant forms with easy validation
- **date-fns**: Modern JavaScript date utility library
- **clsx & class-variance-authority**: Utility libraries for conditional CSS classes