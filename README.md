# AroosPro - Wedding Event QR Code Generator

A modern wedding event management system that generates scannable QR codes for guest check-ins using Next.js and Supabase.

## Features

- 🎉 Create wedding events with custom details
- 📱 Generate real scannable QR codes for each guest
- 🎨 Multiple theme options (Traditional Somali, Modern, Royal Gold, Garden Green)
- 💾 Supabase database integration
- ✅ Real-time guest check-in system
- 📊 Track guest attendance

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Create Database Tables

Run the SQL commands in `supabase-schema.sql` in your Supabase SQL editor:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Click "Run"

This will create:

- `events` table for storing event details
- `qr_codes` table for storing QR code data
- Proper indexes and Row Level Security policies

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## How It Works

### Event Creation Flow

1. **Step 1**: Enter event details (name, type, date, time, venue, number of invites)
2. **Step 2**: Customize theme and add optional message
3. **Step 3**: Review details and generate QR codes
4. **Step 4**: View generated QR codes and download options

### QR Code Check-in Process

1. Each QR code contains a unique URL: `/check-in/{unique_id}`
2. When scanned, guests are taken to a check-in page
3. The system verifies the QR code against the database
4. Valid codes allow one-time check-in
5. Used codes show "Already Checked In" status

### Database Schema

**Events Table:**

- `id` (UUID, Primary Key)
- `event_name` (Text)
- `event_type` (Text)
- `venue` (Text)
- `date` (Date)
- `time` (Time)
- `custom_message` (Text, Optional)
- `theme` (Text)
- `created_at` (Timestamp)

**QR Codes Table:**

- `id` (UUID, Primary Key)
- `event_id` (UUID, Foreign Key)
- `unique_id` (Text, Unique)
- `check_in_url` (Text)
- `is_used` (Boolean)
- `guest_number` (Integer)
- `scanned_at` (Timestamp, Optional)
- `created_at` (Timestamp)

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Supabase** - Database and real-time features
- **QRCode.js** - QR code generation
- **Lucide React** - Icons

## Event Types Supported

- **Aroos (Wedding)** 💍
- **Meher Ceremony** 🤝
- **Nikaah** 📿
- **Reception** 🎉

## Themes Available

- **Traditional Somali** - Amber to Rose gradient
- **Modern Elegant** - Purple to Pink gradient
- **Royal Gold** - Yellow to Amber gradient
- **Garden Green** - Emerald to Teal gradient

## Deployment to Vercel

### Quick Deploy (Recommended)

1. **Install Vercel CLI:**

   ```bash
   npm install -g vercel
   ```

2. **Login and Deploy:**

   ```bash
   vercel login
   vercel
   ```

3. **Add Environment Variables:**

   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```

4. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

### Alternative: Use PowerShell Script (Windows)

```powershell
.\deploy.ps1
```

### Alternative: GitHub Integration

1. Push your code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

**📖 See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions**

## Post-Deployment Checklist

- [ ] Add environment variables to Vercel
- [ ] Update Supabase CORS settings with your domain
- [ ] Test QR code generation
- [ ] Test check-in process
- [ ] Verify database connections

## Future Enhancements

- [ ] PDF generation for bulk QR code downloads
- [ ] WhatsApp integration for sharing invitations
- [ ] Real-time dashboard for event organizers
- [ ] Guest management system
- [ ] Email invitation system
- [ ] Analytics and reporting
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
