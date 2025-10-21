# Deploy AroosPro to Vercel

## Method 1: Deploy via Vercel CLI (Recommended)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy from your project directory

```bash
vercel
```

Follow the prompts:

- **Set up and deploy?** → Yes
- **Which scope?** → Select your account
- **Link to existing project?** → No
- **Project name?** → aroospro (or your preferred name)
- **Directory?** → ./ (current directory)
- **Override settings?** → No

### Step 4: Add Environment Variables

After deployment, add your Supabase credentials:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Enter your Supabase URL and anon key when prompted.

### Step 5: Redeploy with Environment Variables

```bash
vercel --prod
```

---

## Method 2: Deploy via Vercel Dashboard

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Push your code:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/aroospro.git
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### Step 3: Add Environment Variables

In the Vercel dashboard:

1. Go to your project settings
2. Click "Environment Variables"
3. Add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key

### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

---

## Method 3: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/aroospro)

---

## Post-Deployment Setup

### 1. Update Supabase CORS Settings

In your Supabase dashboard:

1. Go to **Settings** → **API**
2. Scroll to **CORS origins**
3. Add your Vercel domain: `https://your-project.vercel.app`

### 2. Test Your Deployment

1. Visit your Vercel URL
2. Create a test event
3. Generate QR codes
4. Test the check-in process

### 3. Custom Domain (Optional)

1. In Vercel dashboard, go to **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Update Supabase CORS with your custom domain

---

## Environment Variables Needed

Make sure these are set in Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## Troubleshooting

**Build fails**: Check that all dependencies are in `package.json`

**Environment variables not working**: Make sure they start with `NEXT_PUBLIC_`

**Supabase connection fails**: Verify your environment variables and CORS settings

**QR codes not working**: Ensure the check-in URLs use your production domain

---

## Automatic Deployments

Once connected to GitHub, Vercel will automatically deploy:

- **Production**: When you push to `main` branch
- **Preview**: When you create pull requests

Your AroosPro app will be live at: `https://your-project.vercel.app`
