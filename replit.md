# Overview

This is an ultra-modern, heavily animated barbershop website for "House of Fades Barbershop" built as a single-page application featuring premium design and jaw-dropping animations. The application creates an immersive, luxury experience with advanced CSS animations, Framer Motion effects, parallax scrolling, and interactive 3D elements. The website showcases barbershop services with sections for About, Services, Portfolio (Our Work), Customer Reviews, and Contact/Location information.

## Business Information
- **Name**: House of Fades Barbershop
- **Address**: 4005 S Telegraph Rd, Dearborn Heights, MI 48125, United States
- **Phone**: (313) 254-2281
- **Email**: info@houseoffades.com
- **Hours**: 
  - Monday: Closed
  - Tuesday-Thursday: 10 AM - 7 PM
  - Friday-Saturday: 9 AM - 7 PM
  - Sunday: 10 AM - 2 PM
- **Google Maps**: Integrated with real location link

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

## Ultra-Premium Animation & Interaction Design
- **Advanced CSS Animations**: Custom keyframes with 3D transforms, morphing effects, and holographic elements
- **Framer Motion**: Complex orchestrated animations with spring physics and elastic timing
- **Scroll Animations**: Custom hooks for scroll-triggered reveals with staggered timing and parallax effects
- **3D Interactive Elements**: Rotational hover effects, depth-based scaling, and perspective transforms
- **Luxury Visual Effects**: 
  - Text shimmer animations with gradient transitions
  - Liquid morphing borders with dynamic border-radius changes
  - Ultra-glow effects with multiple shadow layers
  - Ripple effects with complex easing curves
  - Elastic slide animations with skew transforms
- **Performance**: Intersection Observer API for efficient scroll detection and GPU-accelerated transforms
- **Mobile Responsive**: Adaptive animations that scale appropriately across device sizes
- **Interactive Micro-animations**: Advanced hover states, rotation effects, and floating elements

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