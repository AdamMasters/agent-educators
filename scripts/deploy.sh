#!/bin/bash

# Agent Educators Platform - Deployment Script
# Run this on your GatorHost server after uploading the code

set -e

echo "🚀 Agent Educators Platform - Deployment Script"
echo "================================================"

# Check Node.js
echo "✓ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

NODE_VERSION=$(node -v)
echo "  Found: $NODE_VERSION"

# Check if .env exists
echo ""
echo "✓ Checking environment configuration..."
if [ ! -f .env ]; then
    echo "❌ .env file not found!"
    echo ""
    echo "Please create a .env file with the following variables:"
    echo "  NODE_ENV=production"
    echo "  DATABASE_URL=postgresql://your_connection_string"
    echo "  SESSION_SECRET=your_32_char_secret"
    echo "  REPL_ID=your_replit_app_id"
    echo "  ISSUER_URL=https://replit.com/oidc"
    echo ""
    echo "You can copy from .env.example: cp .env.example .env"
    exit 1
fi
echo "  .env file found ✓"

# Install dependencies
echo ""
echo "✓ Installing dependencies..."
npm install

# Push database schema
echo ""
echo "✓ Pushing database schema..."
npm run db:push

# Seed sample data
echo ""
echo "✓ Seeding sample data..."
npm run db:seed

# Build frontend
echo ""
echo "✓ Building frontend..."
npm run build

# Check if build succeeded
if [ ! -d "dist" ]; then
    echo "❌ Build failed - dist folder not found"
    exit 1
fi

echo ""
echo "✅ Deployment preparation complete!"
echo ""
echo "Next steps:"
echo "  1. Start the app: npm run dev"
echo "  2. Or use PM2: pm2 start npm --name 'agent-educators' -- run dev"
echo "  3. Visit: https://your-domain.com"
echo ""
echo "App will run on port 5000"
echo "Make sure your firewall/proxy is configured to route to port 5000"
