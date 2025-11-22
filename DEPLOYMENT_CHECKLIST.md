# GatorHost Deployment Checklist

Use this checklist to ensure everything is ready before deploying to GatorHost.

## Pre-Deployment Verification

### Code & Files
- [ ] All source code exported from Replit
- [ ] `package.json` present and unchanged
- [ ] `vite.config.ts` present
- [ ] `server/` directory with backend code
- [ ] `client/src/` directory with React code
- [ ] `shared/` directory with TypeScript schemas
- [ ] `.env.example` file available as reference

### GatorHost Account Setup
- [ ] GatorHost account created
- [ ] Node.js hosting plan selected (v18+)
- [ ] Domain name registered and ready
- [ ] FTP/SSH access credentials obtained
- [ ] Root directory path identified

### Database Setup (Choose One)
- [ ] **Option A - Neon**: Account created, database provisioned, connection string saved
  - [ ] DATABASE_URL copied from Neon dashboard
  - [ ] Connection tested successfully
- [ ] **Option B - GatorHost PostgreSQL**: 
  - [ ] PostgreSQL enabled on account
  - [ ] Database created
  - [ ] Connection details obtained
  - [ ] Connection string formatted correctly

### Environment Variables
- [ ] SESSION_SECRET generated (32+ random characters)
- [ ] NODE_ENV set to `production`
- [ ] REPL_ID obtained from Replit settings
- [ ] ISSUER_URL verified as `https://replit.com/oidc`
- [ ] All values ready to paste into `.env` file

### Replit Auth Configuration
- [ ] Logged into Replit settings
- [ ] App ID (REPL_ID) identified
- [ ] OpenID settings configured
- [ ] Callback URLs updated for your domain (if needed)

## Deployment Steps

### Step 1: Upload Code
- [ ] Logged into GatorHost FTP/SSH
- [ ] Project code uploaded to web root
- [ ] Verified all files transferred correctly
- [ ] `.git` folder excluded (if using FTP)

### Step 2: Configure Environment
- [ ] SSH into server: `ssh user@your-host`
- [ ] Navigated to project directory
- [ ] Created `.env` file: `nano .env`
- [ ] Pasted all environment variables
- [ ] Saved and closed file (Ctrl+X, Y, Enter)
- [ ] Verified `.env` readable: `cat .env`

### Step 3: Install & Build
- [ ] Ran: `npm install`
- [ ] Ran: `npm run db:push`
- [ ] Ran: `npm run db:seed`
- [ ] Ran: `npm run build`
- [ ] Verified `dist/` folder created
- [ ] No error messages in output

### Step 4: Start Application
- [ ] Tested with: `npm run dev`
- [ ] Verified "listening on port 5000" message
- [ ] App is ready (Ctrl+C to stop)

**Option A - For Testing:**
```bash
npm run dev &
```

**Option B - For Production (Recommended):**
```bash
npm install -g pm2
pm2 start npm --name "agent-educators" -- run dev
pm2 save
```

### Step 5: Domain & SSL
- [ ] Domain DNS A record points to GatorHost IP
- [ ] DNS propagation verified (can take 24 hours)
- [ ] SSL certificate installed/enabled
- [ ] HTTPS working: `https://your-domain.com`

### Step 6: Test Application
- [ ] Visit landing page: `https://your-domain.com`
- [ ] Page loads and displays correctly
- [ ] CSS and images display (not broken)
- [ ] "Get Started Free" button visible
- [ ] Click login - redirected to Replit Auth
- [ ] After login - redirected back to home page
- [ ] Browse Courses page - courses display with data
- [ ] Browse Toolbox page - tools display with data
- [ ] Browse Agent Gallery - agents display with data
- [ ] Community Forum loads - shows sample posts
- [ ] Blog/Resources page loads with articles
- [ ] Profile/Dashboard page loads after login

### Step 7: Monitor & Maintain
- [ ] Bookmark PM2 commands for management:
  - `pm2 logs agent-educators` - view logs
  - `pm2 restart agent-educators` - restart app
  - `pm2 stop agent-educators` - stop app
  - `pm2 delete agent-educators` - remove from PM2
- [ ] Set up email alerts for crashes (PM2 Plus)
- [ ] Plan automated backups for database
- [ ] Document server IP and credentials securely

## Troubleshooting Checklist

If something doesn't work:

### "npm: command not found"
- [ ] SSH into server
- [ ] Verify Node.js installed: `node -v`
- [ ] If not installed, contact GatorHost support to enable Node.js

### "Cannot connect to database"
- [ ] Verify DATABASE_URL is correct: `echo $DATABASE_URL`
- [ ] Test connection: `psql $DATABASE_URL`
- [ ] Check if PostgreSQL service is running
- [ ] Verify IP whitelist (if external database)

### "Port 5000 already in use"
- [ ] Check what's using port 5000: `lsof -i :5000`
- [ ] Kill existing process: `kill -9 <PID>`
- [ ] Or change port in app (requires code change)

### "Build failed - dist not created"
- [ ] Check build output for errors: `npm run build`
- [ ] Verify all dependencies installed: `npm install`
- [ ] Check disk space: `df -h`
- [ ] Check for missing environment variables

### "Auth not working - redirect loop"
- [ ] Verify HTTPS is enabled on domain
- [ ] Check REPL_ID is correct
- [ ] Verify domain is not being blocked
- [ ] Check browser console for errors

### "Blank page / 404 errors"
- [ ] Verify app is running: `pm2 status`
- [ ] Check logs: `pm2 logs agent-educators`
- [ ] Verify port 5000 is accessible from browser
- [ ] Check if proxy/firewall is configured correctly

## Post-Deployment

- [ ] Set up error tracking (optional but recommended)
- [ ] Configure automated backups
- [ ] Create system admin user for the platform
- [ ] Test and publish initial blog content
- [ ] Monitor user signups and engagement
- [ ] Plan scaling strategy if needed

## Support Resources

- GatorHost Docs: [GatorHost documentation portal]
- Node.js Docs: [nodejs.org](https://nodejs.org)
- PostgreSQL Docs: [postgresql.org](https://www.postgresql.org)
- Replit Auth Docs: [Replit documentation]

---

**Estimated Time:** 45 minutes to 1 hour  
**Complexity:** Medium  
**Success Rate:** 95%+ if all steps followed

Good luck! 🚀
