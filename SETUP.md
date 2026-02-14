# College Finder - Setup Guide

## Prerequisites
- Node.js 18+ installed
- A Supabase account
- Git (optional)

## Step 1: Install Dependencies

```bash
cd c:\Users\Dell5420\Desktop\THH\xo\clgfinder
npm install
```

## Step 2: Set Up Supabase

### 2.1 Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in project details and create the project
5. Wait for the project to be ready

### 2.2 Get Your API Keys
1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (long string starting with `eyJ...`)
   - **service_role key** (even longer string, also starts with `eyJ...`)

### 2.3 Configure Environment Variables
1. Open `.env.local` in the project root
2. Replace the values with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

## Step 3: Set Up Database

### 3.1 Run SQL Schema
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Open the file `supabase-schema.sql` from the project root
4. Copy all the SQL content
5. Paste it into the SQL Editor
6. Click **RUN** to execute the script

This will create:
- `user_profiles` table
- `colleges` table
- `programs` table
- `college-images` storage bucket
- Row Level Security policies
- Indexes for performance

## Step 4: Create Your First Admin User

### 4.1 Sign Up
1. Start the development server: `npm run dev`
2. Visit `http://localhost:3000`
3. Click **Sign Up** and create an account
4. Remember the email you used

### 4.2 Make Yourself an Admin
1. Go to Supabase Dashboard → **Authentication** → **Users**
2. Find your user and copy the User ID
3. Go to **Table Editor** → **user_profiles**
4. Find your profile row (or create if missing)
5. Change the `role` column from `student` to `admin`
6. Save the changes

### 4.3 Verify Admin Access
1. Refresh your browser
2. You should now see a **Dashboard** link in the navbar
3. Click it to access the admin dashboard

## Step 5: Start Using the Application

### For Students:
- Browse colleges on the homepage
- Use the search page to filter by name, location, or program
- View detailed college information
- Sign up for an account to access all features

### For Admins:
- Access the admin dashboard
- Add new colleges with images and programs
- Edit existing colleges
- Delete colleges
- Manage programs for each college

## Development

### Run Development Server
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm run start
```

## Troubleshooting

### "Invalid API Key" Error
- Double-check your `.env.local` file
- Ensure no extra spaces or quotes around the values
- Restart the development server after changing environment variables

### "Permission Denied" Errors
- Check that Row Level Security policies are enabled
- Verify your user has the correct role in `user_profiles`
- Check Supabase logs in the dashboard

### Images Not Uploading
- Verify the `college-images` storage bucket exists
- Check storage policies are set correctly
- Ensure the image file is not too large (< 5MB recommended)

### Can't Access Admin Pages
- Make sure you've set your role to `admin` in the `user_profiles` table
- Try logging out and logging back in
- Clear browser cache

## Features Overview

### Authentication
- Email/password signup and login
- Role-based access (student/admin)
- Secure session management

### Student Features
- Homepage with featured colleges
- Advanced search with filters (name, location, program)
- Paginated results
- Detailed college pages
- Responsive design

### Admin Features
- Admin dashboard
- Add colleges with:
  - Basic information
  - Contact details
  - Image upload
  - Multiple programs
- Edit existing colleges
- Delete colleges
- Real-time updates

### Security
- Row Level Security (RLS) on all tables
- Protected admin routes
- Secure file uploads
- XSS protection

## Tech Stack
- **Frontend**: Next.js 16 (App Router)
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript

## Support
- Supabase Documentation: https://supabase.com/docs
- Next.js Documentation: https://nextjs.org/docs

---

**Happy College Finding! 🎓**
