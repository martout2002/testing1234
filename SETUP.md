# Setup Guide

This guide will help you set up all the services and integrations for this project.

## Prerequisites

- Node.js 20 or higher installed
- A code editor (VS Code recommended)
- Git installed

## Database Setup

This project uses Supabase for the database.

### Step 1: Create a Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Choose a name and database password
4. Select a region close to your users
5. Wait for provisioning (2-3 minutes)

### Step 2: Get Your Connection Details

1. Navigate to **Project Settings** > **API**
2. Copy the "Project URL" (starts with https://)
3. Copy the "anon public" key
4. Copy the "service_role" key (keep this secret!)

### Step 3: Configure Environment Variables

Add to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Step 4: Set Up Database Tables

1. Navigate to the SQL Editor in your Supabase dashboard
2. Create your tables using the SQL editor or Table Editor
3. Set up Row Level Security (RLS) policies for data protection

### Step 5: Test the Connection

```bash
npm run dev
# Visit http://localhost:3000
# Try database operations to verify connection
```

## Authentication Setup

This project uses Supabase for authentication.

### Step 1: Create Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Choose a name and database password
4. Wait for provisioning (2-3 minutes)

### Step 2: Get API Keys

1. Navigate to **Project Settings** > **API**
2. Copy the "Project URL"
3. Copy the "anon public" key

Add to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Step 3: Configure Authentication Providers

1. Go to **Authentication** > **Providers** in Supabase dashboard
2. Enable the providers you want (Email, Google, GitHub, etc.)
3. For OAuth providers, add their credentials

#### GitHub OAuth with Supabase

1. Create GitHub OAuth app (see GitHub OAuth section above)
2. In Supabase, go to Authentication > Providers > GitHub
3. Enable GitHub provider
4. Add your GitHub Client ID and Secret
5. Copy the Callback URL from Supabase
6. Add it to your GitHub OAuth app settings

### Step 4: Test Authentication

```bash
npm run dev
# Visit http://localhost:3000
# Try signing up/in with configured providers
```

## External Services Summary

This project integrates with the following external services:


- **Supabase Auth**: User authentication
- **Supabase (PostgreSQL)**: Data storage


Make sure all required API keys and connection strings are added to your `.env.local` file.

### Security Best Practices

1. **Never commit** `.env.local` or `.env` files to version control
2. **Use different keys** for development and production
3. **Rotate keys regularly**, especially if they may have been exposed
4. **Limit API key permissions** to only what's needed
5. **Monitor usage** in service dashboards to detect unusual activity

## Environment Variables Reference

All required environment variables are documented in `.env.example`.

### Required Variables

- `DATABASE_URL` or Supabase keys - Database connection

### Optional Variables

- None

### Loading Environment Variables

- **Development**: Variables are loaded from `.env.local`
- **Production**: Set variables in your deployment platform's dashboard
- **Testing**: Use `.env.test` for test-specific variables

### Troubleshooting

If environment variables aren't loading:

1. Verify file name is exactly `.env.local` (not `.env`)
2. Restart the development server after changes
3. Check for syntax errors (no spaces around `=`)
4. Ensure file is in the project root directory