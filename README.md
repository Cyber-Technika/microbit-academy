# Kitronik Inventors Kit — Python Academy

Interactive learning companion for the BBC Micro:bit Kitronik Inventors Kit.
Built with React + Vite. PyBot AI powered by Anthropic. Hosted on Vercel.

---

## Prerequisites

- Node.js installed (https://nodejs.org — grab the LTS version)
- Git installed (https://git-scm.com)
- Vercel account (https://vercel.com)
- Anthropic API key (https://platform.anthropic.com — sign up, go to API Keys)

---

## Step 1 — Get the project running locally (PowerShell)

```powershell
# Navigate to wherever you want the project to live
cd C:\Users\YourName\Projects

# Install dependencies
npm install

# Create your local environment file
Copy-Item .env.example .env.local

# Open .env.local in VS Code and paste your Anthropic API key
code .env.local
# Change:  ANTHROPIC_API_KEY=sk-ant-your-key-goes-here
# To:      ANTHROPIC_API_KEY=sk-ant-api03-xxxxxx...  (your actual key)

# Start the dev server
npm run dev
```

Then open http://localhost:5173 in your browser. The app should be running!

> Note: The PyBot AI chat won't work locally because Vercel serverless
> functions don't run with `npm run dev`. To test PyBot locally, install
> the Vercel CLI (Step 2) and use `vercel dev` instead of `npm run dev`.

---

## Step 2 — Install Vercel CLI and link the project

```powershell
# Install Vercel CLI globally
npm install -g vercel

# Log in to Vercel (opens browser)
vercel login

# Initialise the project (run from the project folder)
vercel

# It will ask a few questions — answer like this:
# Set up and deploy? Y
# Which scope? (pick your account)
# Link to existing project? N
# Project name: microbit-academy  (or whatever you like)
# In which directory is your code? ./  (just press Enter)
# Want to override settings? N
```

---

## Step 3 — Add your API key to Vercel (keeps it secret)

```powershell
# Add the environment variable to Vercel
vercel env add ANTHROPIC_API_KEY

# It will prompt:
# What's the value? → paste your sk-ant-... key
# Which environments? → select all three (Production, Preview, Development)
```

Or do it in the Vercel dashboard:
Project → Settings → Environment Variables → Add ANTHROPIC_API_KEY

---

## Step 4 — Deploy to production

```powershell
# Build and deploy to production
vercel --prod
```

Vercel will give you a live URL like:
  https://microbit-academy-yourname.vercel.app

That's the link to share with the lad!

---

## Making changes

Edit `src/App.jsx` in VS Code, then redeploy:

```powershell
vercel --prod
```

Vercel deploys in about 30 seconds.

---

## Custom domain (optional)

In the Vercel dashboard: Project → Settings → Domains
You can add a custom domain if you have one — something like
microbit.yourdomain.com would be nice for the kid!

---

## Project structure

```
microbit-academy/
├── api/
│   └── chat.js          ← Vercel serverless function (API proxy)
├── src/
│   ├── main.jsx          ← React entry point
│   └── App.jsx           ← The full app
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
├── .env.example
├── .env.local            ← Your secrets (never committed to git)
└── .gitignore
```

---

## Costs

- Vercel hosting: FREE (hobby tier is plenty for this)
- Anthropic API: Very cheap. Claude Haiku is ~$0.001 per conversation.
  A kid using PyBot daily for a month would cost cents.
  Set a usage limit at platform.anthropic.com → Billing → Usage limits.
