# Deployment Guide for Agent Educators Platform

This guide walks you through deploying the Agent Educators Platform to GatorHost or any Node.js-compatible hosting provider.

## Prerequisites

Before you start, ensure you have:
- GatorHost account with Node.js support (v18+)
- Access to a PostgreSQL database (GatorHost or external like Neon)
- Your domain name configured and ready
- Git or FTP access to your server
- A terminal/command line interface

## Step 1: Prepare Your Code

### Export from Replit
1. Go to your Replit project
2. Download the entire project as a ZIP file, or clone via git
3. Extract locally and navigate to the project directory

### Install Dependencies Locally (Optional but Recommended)
```bash
npm install
```

## Step 2: Set Up Database

### Option A: Use Neon (Recommended - Easy Setup)
1. Visit [neon.tech](https://neon.tech) and create a free account
2. Create a new PostgreSQL database
3. Copy the connection string (looks like: `postgresql://user:password@host/dbname?sslmode=require`)
4. Save this - you'll need it for environment variables

### Option B: Use GatorHost PostgreSQL
1. Contact GatorHost support to enable PostgreSQL access
2. Get your connection details
3. Connection string format: `postgresql://username:password@hostname:port/database_name`

## Step 3: Upload Code to GatorHost

### Using Git (If GatorHost supports it)
```bash
git remote add gatorhost your-gatorhost-git-url
git push gatorhost main
```

### Using FTP
1. Connect to your GatorHost via FTP (FileZilla recommended)
2. Upload the entire project to your web root or designated directory
3. Ensure `package.json`, `vite.config.ts`, and `server/` directories are present

## Step 4: Configure Environment Variables

### Create `.env` file on GatorHost
SSH into your server and create/edit `.env`:

```bash
ssh user@your-gatorhost-domain.com
cd /path/to/your/app
nano .env
```

### Paste the Following (Update with Your Values)
```
NODE_ENV=production
DATABASE_URL=your_postgresql_connection_string_here
SESSION_SECRET=generate_random_secure_string_32_chars_min
REPL_ID=your-replit-app-id
ISSUER_URL=https://replit.com/oidc
```

**Generate SESSION_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 5: Install & Build

SSH into your GatorHost server:

```bash
cd /path/to/your/app

# Install dependencies
npm install

# Push database schema
npm run db:push

# Seed sample data (courses, tools, agents, etc.)
npm run db:seed

# Build React frontend
npm run build
```

## Step 6: Start the Application

### Option A: Simple Start (Development)
```bash
npm run dev
```

Your app will run on port 5000.

### Option B: Production with PM2 (Recommended)
```bash
# Install PM2 globally
npm install -g pm2

# Start app with PM2
pm2 start npm --name "agent-educators" -- run dev

# Save PM2 config to restart on reboot
pm2 startup
pm2 save
```

### Option C: Using systemd (Advanced)
Create `/etc/systemd/system/agent-educators.service`:
```ini
[Unit]
Description=Agent Educators Platform
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/your/app
Environment="NODE_ENV=production"
EnvironmentFile=/path/to/your/app/.env
ExecStart=/usr/bin/npm run dev
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl daemon-reload
sudo systemctl enable agent-educators
sudo systemctl start agent-educators
```

## Step 7: Point Your Domain

### Update DNS Records
1. Point your domain's A record to your GatorHost server IP
2. Wait 24-48 hours for DNS propagation (or check sooner with `nslookup`)

### Set Up HTTPS (Required for Auth)
GatorHost usually provides free SSL via Let's Encrypt:
1. Check your GatorHost control panel for SSL options
2. Install certificate for your domain
3. Redirect HTTP to HTTPS in your app (usually automatic)

## Step 8: Test Your Deployment

1. Visit `https://your-domain.com` in your browser
2. You should see the landing page
3. Click "Get Started Free" to test Replit Auth login
4. Explore the courses, toolbox, and agent gallery
5. Test creating a forum post (requires login)

## Troubleshooting

### App Won't Start
```bash
# Check for errors
npm run dev

# Common issues:
# - Missing dependencies: npm install
# - Database connection: Verify DATABASE_URL
# - Port in use: Change PORT in .env or kill process on port 5000
```

### Database Connection Failed
```bash
# Test connection
psql "your_database_url"

# Verify DATABASE_URL format:
# postgresql://user:password@host:port/dbname?sslmode=require
```

### Auth Not Working
1. Verify `REPL_ID` and `ISSUER_URL` are set correctly
2. Check that your domain is whitelisted in Replit settings
3. Ensure HTTPS is enabled on your domain

### Blank Page or 404 Errors
- Check that frontend build succeeded: `npm run build`
- Verify `dist/` folder exists in project root
- Check browser console for error messages

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host/db?sslmode=require` |
| `SESSION_SECRET` | Secret key for session encryption | Random 32-char string |
| `NODE_ENV` | Runtime environment | `production` |
| `REPL_ID` | Replit OpenID app identifier | From Replit settings |
| `ISSUER_URL` | OpenID provider URL | `https://replit.com/oidc` |

## Performance Tips for Production

1. **Enable Caching**: Set appropriate cache headers for static assets
2. **Database Optimization**: Create indexes on frequently queried columns
3. **Monitoring**: Set up error tracking (Sentry, DataDog, etc.)
4. **Backups**: Set up automatic database backups
5. **Logs**: Implement centralized logging for debugging

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review server error logs: `pm2 logs agent-educators`
3. Contact GatorHost support for hosting-specific issues
4. Test locally before deploying: `npm run dev`

## Next Steps After Deployment

1. Create admin user for managing the platform
2. Write and publish blog articles
3. Monitor user engagement and feedback
4. Plan for scaling if needed

---

**Last Updated:** November 2025
