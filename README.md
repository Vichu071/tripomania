# 🌿 Tripomania — Complete Travel Marketplace

India's #1 Budget Travel Marketplace. Built with Next.js 14, TailwindCSS, Framer Motion.

---

## 🚀 QUICK START (5 Steps)

### Step 1 — Move to C:\projects (Windows) or ~/projects (Mac)

**Windows:** Extract ZIP to `C:\projects\tripomania` (NOT in Downloads!)

**Mac:** Extract to `~/projects/tripomania`

### Step 2 — Set your WhatsApp number

Rename `.env.example` → `.env.local` and set:
```
NEXT_PUBLIC_ADMIN_WHATSAPP=919876543210
```
Replace `919876543210` with your number (country code + 10 digits, no + sign).

### Step 3 — Install dependencies

Open terminal in the project folder:
```bash
npm install --legacy-peer-deps
```

### Step 4 — Start the website
```bash
npm run dev
```

### Step 5 — Open in browser
```
http://localhost:3000
```

---

## ➕ HOW TO ADD A NEW TRIP

1. Open `/data/trips.json` in VS Code
2. Add a new object to the array:

```json
{
  "id": "mysore-palace-tour",
  "title": "Royal Mysore Palace Tour",
  "location": "Mysore, Karnataka",
  "state": "Karnataka",
  "category": "heritage",
  "price": 3999,
  "original_price": 6500,
  "duration": "2N / 3D",
  "group_size": "2–10",
  "rating": 4.7,
  "review_count": 89,
  "is_featured": true,
  "is_trending": false,
  "discount_percent": 38,
  "emi_available": true,
  "emi_monthly": 667,
  "agency_id": "desi-explorers",
  "image": "https://images.unsplash.com/photo-1594135086183-5a7f4c3dc3cf?w=800",
  "gallery": ["url1", "url2"],
  "short_description": "Experience the grandeur of the Mysore Palace and Karnataka's royal heritage.",
  "description": "Full description here...",
  "highlights": ["Palace tour", "Brindavan Gardens"],
  "inclusions": ["Hotel stay", "Breakfast"],
  "exclusions": ["Airfare", "Lunch"],
  "itinerary": [
    { "day": 1, "title": "Arrival", "description": "Arrive in Mysore, check in." },
    { "day": 2, "title": "Palace Tour", "description": "Visit Mysore Palace." },
    { "day": 3, "title": "Departure", "description": "Breakfast and departure." }
  ]
}
```

3. Save the file — the page `/trips/mysore-palace-tour` auto-generates!

**Categories:** budget | beach | trekking | pilgrimage | strangers | adventure | heritage | wildlife | hill-station | hidden-gem

---

## ➕ HOW TO ADD A NEW AGENCY

1. Open `/data/agencies.json` in VS Code
2. Add a new object:

```json
{
  "id": "sikkim-trails",
  "name": "Sikkim Trails Co.",
  "tagline": "Northeast India Specialists",
  "logo": "https://images.unsplash.com/...",
  "cover_image": "https://images.unsplash.com/...",
  "owner_name": "Tenzin Dorje",
  "email": "hello@sikkimtrails.in",
  "whatsapp": "919876543210",
  "phone": "+91 98765 43210",
  "website": "https://sikkimtrails.in",
  "address": "MG Marg, Gangtok, Sikkim - 737101",
  "city": "Gangtok",
  "state": "Sikkim",
  "verified": true,
  "rating": 4.9,
  "review_count": 156,
  "years_experience": 8,
  "trips_completed": 650,
  "description": "About the agency...",
  "specialties": ["Mountain Treks", "Monastery Tours"],
  "certifications": ["Ministry of Tourism Registered"],
  "packages": [],
  "social": {
    "instagram": "https://instagram.com/sikkimtrails",
    "facebook": "https://facebook.com/sikkimtrails"
  }
}
```

---

## 💳 RAZORPAY PAYMENT SETUP

1. Sign up at https://dashboard.razorpay.com
2. Go to Settings → API Keys → Generate Test Key
3. Add to `.env.local`:

```
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
```

4. Switch to Live keys when ready to go live.

**How it works:**
- User fills booking form → clicks "Pay Online"
- Razorpay checkout opens (UPI, Cards, Net Banking)
- On success → WhatsApp confirmation sent to admin
- You receive payment + WhatsApp message

---

## 🔐 SIGN IN / SIGN UP

The website has full auth using browser localStorage.

- Users can create accounts at `/auth/signup`
- Sign in at `/auth/signin`
- Their bookings are pre-filled with their name/email
- For production: replace with NextAuth.js + PostgreSQL

---

## 🛠️ ADMIN DASHBOARD

URL: `http://localhost:3000/admin`
Password: `admin123` (change in `.env.local` → `NEXT_PUBLIC_ADMIN_PASSWORD`)

Features:
- View all trips with live links
- View all agencies
- Full instructions to add new content

---

## 🌐 DEPLOY TO VERCEL (Live in 5 mins)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Tripomania launch"
```
Create new repo on github.com and push (follow GitHub's instructions).

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com → Sign up with GitHub
2. Click "Add New Project" → Import your repo
3. Before deploying → click "Environment Variables" → add all from `.env.local`
4. Click Deploy!

Your site is live at: `https://tripomania.vercel.app` 🎉

### Step 3 — Custom Domain (optional)
In Vercel → Project Settings → Domains → Add your domain.

---

## 📁 PROJECT STRUCTURE

```
tripomania/
├── data/
│   ├── trips.json        ← ADD TRIPS HERE
│   └── agencies.json     ← ADD AGENCIES HERE
├── src/
│   ├── app/
│   │   ├── page.tsx                  ← Homepage
│   │   ├── trips/
│   │   │   ├── page.tsx              ← All trips with filters
│   │   │   └── [id]/page.tsx         ← Auto-generated trip pages
│   │   ├── agencies/
│   │   │   ├── page.tsx              ← All agencies
│   │   │   └── [id]/page.tsx         ← Auto-generated agency pages
│   │   ├── auth/
│   │   │   ├── signin/page.tsx       ← Sign in page
│   │   │   └── signup/page.tsx       ← Sign up page
│   │   ├── admin/page.tsx            ← Admin dashboard
│   │   ├── register-agency/page.tsx  ← Agency registration
│   │   └── api/
│   │       ├── checkout/route.ts     ← Razorpay order creation
│   │       ├── contact/route.ts      ← Contact form handler
│   │       └── trips/route.ts        ← Trips API
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx            ← Responsive nav with auth menu
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       ├── TripCard.tsx          ← Trip card with image
│   │       ├── AgencyCard.tsx        ← Agency card
│   │       └── BookingModal.tsx      ← Booking + Razorpay + WhatsApp
│   ├── context/
│   │   └── AuthContext.tsx           ← Sign in / Sign up state
│   └── lib/
│       └── data.ts                   ← All data access functions
├── .env.example                      ← Copy to .env.local
└── README.md                         ← This file
```

---

## ❓ COMMON ERRORS

**"EPERM" on Windows**
→ Move project to `C:\projects\tripomania` and run terminal as Administrator.

**Blank page / module errors**
→ Delete `node_modules` folder, run `npm install --legacy-peer-deps` again.

**WhatsApp opens wrong number**
→ Check `NEXT_PUBLIC_ADMIN_WHATSAPP` in `.env.local`. No + sign, starts with 91.

**Razorpay not working**
→ Make sure you've added both keys in `.env.local`. Restart the server after adding.

**Sign in not working**
→ This uses browser localStorage. Clear browser data and try again.
