# Quick Start: Deploy in 5 Steps

TL;DR for experienced developers who just want to ship.

## 1️⃣ Database (5 min)

**Choose one:**

**Neon (Easy):**
```bash
# Sign up at neon.tech
# Create database
# Copy connection string
export DATABASE_URL="postgresql://user:password@host.neon.tech/db?sslmode=require"
```

**GatorHost PostgreSQL:**
```bash
# Get from GatorHost control panel
export DATABASE_URL="postgresql://user:pass@localhost:5432/dbname"
```

## 2️⃣ Generate Secrets (2 min)

```bash
# Generate SESSION_SECRET
node -e "console.log('SESSION_SECRET=' + require('crypto').randomBytes(32).toString('hex'))"

# Get REPL_ID from Replit settings
# ISSUER_URL is always: https://replit.com/oidc
```

## 3️⃣ Create .env on GatorHost (1 min)

```bash
ssh user@your-host
cd /your/app/path
cat > .env << EOF
NODE_ENV=production
DATABASE_URL=your_database_url
SESSION_SECRET=your_generated_secret
REPL_ID=your_replit_id
ISSUER_URL=https://replit.com/oidc
EOF
```

## 4️⃣ Deploy (10 min)

```bash
npm install
npm run db:push
npm run db:seed
npm run build
npm run dev &    # or use: pm2 start npm --name agent-educators -- run dev
```

## 5️⃣ Point Domain

Update your domain DNS A record to your GatorHost IP, wait for propagation, enable HTTPS.

---

**Done!** 🎉

Your app is live at `https://your-domain.com`

## Common Issues

| Issue | Fix |
|-------|-----|
| `npm: command not found` | Install Node.js on server |
| `Cannot connect to database` | Verify DATABASE_URL |
| `Port 5000 in use` | Kill: `lsof -i :5000` then `kill -9 <PID>` |
| `Auth redirect loop` | Ensure HTTPS enabled |
| `Blank page` | Check `pm2 logs agent-educators` |

See `DEPLOYMENT.md` for detailed guide.
