# Supabase Integration Setup Guide

This guide will help you connect your PG Management System to Supabase for authentication and database management.

## Prerequisites

1. A Supabase account (sign up at https://supabase.com)
2. Node.js and npm installed

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project name (e.g., "pg-management")
5. Enter a secure database password
6. Select a region close to your users
7. Click "Create new project"

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to Settings → API
2. Copy your Project URL and anon (public) key
3. Create a `.env` file in your project root:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## Step 3: Set Up Database Schema

1. In your Supabase dashboard, go to the SQL Editor
2. Copy and paste the contents of `supabase-schema.sql`
3. Click "Run" to execute the SQL
4. This will create all necessary tables, indexes, and security policies

## Step 4: Configure Authentication

1. Go to Authentication → Settings in your Supabase dashboard
2. Configure your site URL (e.g., `http://localhost:5173` for development)
3. Set up email templates if needed
4. Configure any OAuth providers you want to use

## Step 5: Update Your Application

### Replace AuthContext with SupabaseAuthContext

In your `src/main.tsx`, replace the import:

```typescript
// Replace this
import { AuthProvider } from "./contexts/AuthContext";

// With this
import { SupabaseAuthProvider } from "./contexts/SupabaseAuthContext";
```

And update the provider:

```typescript
// Replace this
<AuthProvider>

// With this
<SupabaseAuthProvider>
```

### Update useAuth Hook Usage

In components that use authentication, replace:

```typescript
// Replace this
import { useAuth } from "@/contexts/AuthContext";

// With this
import { useSupabaseAuth as useAuth } from "@/contexts/SupabaseAuthContext";
```

## Step 6: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Try to sign up a new user through your app
3. Check your Supabase dashboard → Authentication → Users to see the new user
4. Verify that the user profile is created in the `profiles` table

## Step 7: Seed Initial Data (Optional)

You can add some initial data through the Supabase dashboard:

1. Go to Table Editor
2. Select the table you want to populate
3. Click "Insert" → "Insert row"
4. Add your data

Or use the SQL Editor to run INSERT statements.

## Using the Database Services

The application now includes database service functions in `src/services/database.ts`. Example usage:

```typescript
import { tenantsService } from '@/services/database';

// Get all tenants
const tenants = await tenantsService.getAll();

// Create a new tenant
const newTenant = await tenantsService.create({
  name: "John Doe",
  email: "john@example.com",
  // ... other fields
});
```

## Row Level Security (RLS)

The schema includes RLS policies that:
- Allow users to view and edit their own profiles
- Allow admins to access all data
- Restrict access based on user roles
- You can customize these policies in the Supabase dashboard

## Environment Variables

Make sure to set these environment variables:

### Development (.env)
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Production
Set the same variables in your production environment.

## Security Considerations

1. **Never expose your service role key** in client-side code
2. Use Row Level Security policies to control data access
3. Regularly rotate your API keys
4. Set up proper CORS settings in Supabase
5. Use environment variables for all sensitive data

## Troubleshooting

### Common Issues:

1. **"Invalid JWT" Error**: Check that your environment variables are correct
2. **CORS Error**: Make sure your site URL is configured in Supabase settings
3. **Permission Denied**: Check your RLS policies
4. **Table doesn't exist**: Make sure you've run the schema SQL

### Debug Steps:

1. Check browser console for detailed error messages
2. Check Supabase logs in the dashboard
3. Verify environment variables are loaded correctly
4. Test API calls in the Supabase dashboard

## Next Steps

1. Customize RLS policies based on your business needs
2. Set up email templates for auth emails
3. Configure backup and monitoring
4. Set up production environment
5. Add more database indexes for performance

## API Documentation

The database services provide the following methods:

- `tenantsService`: CRUD operations for tenants
- `unitsService`: CRUD operations for rooms/units
- `propertiesService`: Property management
- `maintenanceService`: Maintenance request handling
- `paymentsService`: Payment record management
- `tenantFeesService`: Tenant fee tracking
- `analyticsService`: Dashboard statistics

Each service includes error handling and follows Supabase best practices.