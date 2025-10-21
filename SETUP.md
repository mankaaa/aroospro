# Quick Setup Guide

## 1. Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (usually takes 1-2 minutes)
3. Go to **Settings** → **API**
4. Copy your **Project URL** and **anon public** key

## 2. Environment Variables

1. Rename `.env.local` or create it with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 3. Database Setup

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the entire content from `supabase-schema.sql`
3. Paste it and click **Run**
4. You should see "Success. No rows returned" message

## 4. Test the Application

1. Run `npm run dev`
2. Go to `http://localhost:3000`
3. Create a test event
4. Generate QR codes
5. Test scanning by visiting the check-in URL

## 5. QR Code Testing

The generated QR codes will contain URLs like:

```
http://localhost:3000/check-in/INV-ABC123XYZ
```

You can:

- Use your phone's camera to scan the QR code
- Or manually visit the URL to test the check-in process

## Troubleshooting

**"Failed to create event"**: Check your Supabase URL and key in `.env.local`

**Database errors**: Make sure you ran the SQL schema in Supabase

**QR codes not generating**: Check browser console for errors and verify Supabase connection
