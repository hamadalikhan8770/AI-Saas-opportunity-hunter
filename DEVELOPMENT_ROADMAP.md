# AI Agency OS - Development Roadmap

## Current Status: ✅ Frontend MVP Complete

The frontend is fully functional and ready for backend integration. All UI/UX flows are complete and optimized for agency workflows.

---

## 🔄 Immediate Next Steps (Week 1-2)

### Backend Setup
```bash
# Initialize Supabase project
# 1. Create project at https://supabase.com
# 2. Get SUPABASE_URL and SUPABASE_ANON_KEY
# 3. Add to .env file
```

### Database Schema (PostgreSQL)
```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar_url TEXT,
  plan VARCHAR(50) DEFAULT 'free',
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP
);

-- Blueprints table
CREATE TABLE blueprints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  client_name VARCHAR(255) NOT NULL,
  industry VARCHAR(255),
  business_type VARCHAR(255),
  pain_points TEXT,
  goals TEXT,
  budget VARCHAR(50),
  automation_level VARCHAR(50),
  service_type VARCHAR(50),
  
  -- Generated content
  blueprint_data JSONB, -- Contains all 6 sections
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP,
  shared_token VARCHAR(255) UNIQUE,
  
  INDEX idx_user_id (user_id),
  INDEX idx_created_at (created_at)
);

-- Billing events (for tracking)
CREATE TABLE billing_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  event_type VARCHAR(50),
  stripe_event_id VARCHAR(255) UNIQUE,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎯 Phase 1: Authentication (Week 1)

### Features to Implement
- [ ] Email/password signup
- [ ] Email/password login
- [ ] Forgot password flow
- [ ] Google OAuth (optional for MVP)
- [ ] JWT token management
- [ ] Protected routes

### Code Structure
```
server/
  routes/
    auth.ts          # Signup, login, forgot password
  middleware/
    auth.ts          # JWT verification
  utils/
    email.ts         # Send verification emails
```

### Testing
```bash
# Test signup flow
POST /api/auth/signup
{
  "email": "agency@example.com",
  "password": "securePassword123",
  "name": "My Agency"
}

# Test login
POST /api/auth/login
{
  "email": "agency@example.com",
  "password": "securePassword123"
}
```

---

## 🤖 Phase 2: Blueprint Generation (Week 2-3)

### AI Integration
```typescript
// server/services/blueprint.ts
import { OpenAI } from "openai";

export async function generateBlueprint(formData: {
  clientName: string;
  industry: string;
  businessType: string;
  painPoints: string;
  goals: string;
  budget: string;
  automationLevel: string;
  serviceType: string;
}) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  
  // Generate each section in parallel
  const [
    opportunity,
    automation,
    aiStrategy,
    pricing,
    roadmap,
    proposal
  ] = await Promise.all([
    generateOpportunitySection(client, formData),
    generateAutomationSection(client, formData),
    generateAISection(client, formData),
    generatePricingSection(client, formData),
    generateRoadmapSection(client, formData),
    generateProposalSection(client, formData),
  ]);
  
  return {
    sections: [
      opportunity,
      automation,
      aiStrategy,
      pricing,
      roadmap,
      proposal
    ]
  };
}
```

### API Endpoint
```typescript
POST /api/blueprints
{
  "clientName": "Dental Clinic",
  "industry": "healthcare",
  ...
}

Response:
{
  "id": "uuid",
  "status": "processing" | "completed",
  "blueprint": { sections... }
}
```

---

## 💳 Phase 3: Lemon Squeezy & Bank Transfer Integration (Week 3-4)

### Payment Options
We support two payment methods:

**Option 1: Lemon Squeezy** (Primary - Monthly & Annual)
- Handles recurring billing
- Credit card, debit card, PayPal
- Instant activation
- Automatic subscription management

**Option 2: Direct Bank Transfer** (Secondary - Annual Only)
- Wire transfer or ACH
- No processing fees
- Invoice-based
- Manual invoice generation

### Lemon Squeezy Setup
```bash
# 1. Create Lemon Squeezy account at https://www.lemonsqueezy.com
# 2. Create products and pricing
# 3. Get API key
# 4. Add to .env:
LEMON_SQUEEZY_API_KEY=...
LEMON_SQUEEZY_STORE_ID=...
LEMON_SQUEEZY_PRO_PRODUCT_ID=...
```

### Lemon Squeezy Integration
```typescript
// server/services/lemon-squeezy.ts
import axios from 'axios';

export async function createCheckout(userId: string, productId: string) {
  const response = await axios.post(
    'https://api.lemonsqueezy.com/v1/checkouts',
    {
      data: {
        type: 'checkouts',
        attributes: {
          product_id: productId,
          custom_data: { user_id: userId }
        }
      }
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.LEMON_SQUEEZY_API_KEY}`
      }
    }
  );
  return response.data.data.attributes.url;
}
```

### Webhook Handler
```typescript
POST /api/webhooks/lemon-squeezy

// Handle:
// - subscription_created
// - subscription_updated
// - subscription_cancelled
// - order_created
```

### Products to Create (in Lemon Squeezy Dashboard)
- Free plan: No product (community/free tier)
- Pro Monthly: $49/month
- Pro Annual: $490/year
- Enterprise: Custom (contact sales)

---

## 📊 Phase 4: Usage Tracking (Week 4)

### Track These Metrics
- Blueprints generated per user
- API credits used
- Subscription tier
- Feature usage

### Implementation
```typescript
// server/middleware/tracking.ts
app.use(async (req, res, next) => {
  if (req.user && req.path.includes('/api/blueprints')) {
    await trackUsage({
      userId: req.user.id,
      action: 'blueprint_generated',
      timestamp: new Date(),
    });
  }
  next();
});
```

---

## 🚀 Implementation Priority

### Must Have (MVP)
1. Authentication (email/password)
2. Blueprint generation endpoint
3. Stripe subscription
4. Usage limits enforcement
5. Export to PDF

### Should Have (Phase 1.5)
6. Google OAuth
7. Team seats
8. Advanced analytics
9. Email notifications
10. Sharing links

### Nice to Have (Phase 2)
11. White-label options
12. API access
13. Webhook automations
14. Custom integrations
15. Advanced features

---

## 🔐 Environment Variables Needed

```env
# Database
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=xxxxx
SUPABASE_SERVICE_KEY=xxxxx

# AI
OPENAI_API_KEY=sk-xxxxx

# Payments - Lemon Squeezy
LEMON_SQUEEZY_API_KEY=xxxxx
LEMON_SQUEEZY_STORE_ID=xxxxx
LEMON_SQUEEZY_PRO_MONTHLY_ID=xxxxx
LEMON_SQUEEZY_PRO_ANNUAL_ID=xxxxx
LEMON_SQUEEZY_WEBHOOK_SECRET=xxxxx

# Bank Transfer (for invoicing)
BANK_ACCOUNT_NAME=Your Company Name
BANK_ROUTING_NUMBER=xxxxx
BANK_ACCOUNT_NUMBER=xxxxx
BANK_SWIFT_CODE=xxxxx

# Email (for sending verification, password reset, invoices)
SENDGRID_API_KEY=SG.xxxxx
SENDGRID_FROM_EMAIL=noreply@agencyos.com

# App
JWT_SECRET=your-super-secret-key
NODE_ENV=development
VITE_API_URL=http://localhost:8080
```

---

## 📦 Dependencies to Add

```bash
pnpm add @supabase/supabase-js
pnpm add openai
pnpm add stripe
pnpm add jsonwebtoken
pnpm add bcryptjs
pnpm add dotenv
pnpm add nodemailer
```

---

## 🧪 Testing Checklist

### Authentication
- [ ] Can sign up with email
- [ ] Can login with email
- [ ] Token is created and stored
- [ ] Protected routes redirect to login

### Blueprint Generation
- [ ] Form submission triggers generation
- [ ] Loading state shows progress
- [ ] Blueprint is saved to database
- [ ] User can view their own blueprints
- [ ] User cannot view others' blueprints

### Billing
- [ ] Free users get 2 blueprints/month limit
- [ ] Pro users get 20/month limit
- [ ] Usage is tracked correctly
- [ ] Stripe subscription works
- [ ] Cancel subscription works

### Export
- [ ] PDF export works
- [ ] Markdown export works
- [ ] Copy to clipboard works

---

## 📈 Metrics to Track

```sql
-- Daily Active Users
SELECT COUNT(DISTINCT user_id) 
FROM blueprints 
WHERE DATE(created_at) = TODAY();

-- Blueprint generation rate
SELECT COUNT(*) 
FROM blueprints 
WHERE DATE(created_at) = TODAY();

-- Subscription breakdown
SELECT plan, COUNT(*) 
FROM users 
GROUP BY plan;

-- Revenue
SELECT SUM(amount) 
FROM billing_events 
WHERE event_type = 'payment.success';
```

---

## 🎓 Key Implementation Notes

### State Management
- Store user in React Context or Zustand
- Store current blueprint in localStorage during generation
- Clear after successful save

### Error Handling
- User-friendly error messages
- Retry logic for API calls
- Graceful degradation if OpenAI is down
- Stripe webhook verification

### Performance
- Cache blueprints locally
- Lazy load results sections
- Debounce form inputs
- Background job for PDF generation

### Security
- HTTPS everywhere
- CORS configured
- Rate limiting on API
- Input validation on all endpoints
- SQL injection prevention (use ORM)

---

## 📞 Quick Commands

```bash
# Start dev server
pnpm dev

# Run tests
pnpm test

# TypeCheck
pnpm typecheck

# Build
pnpm build

# Deploy
pnpm start
```

---

## 🎯 Success Criteria

- ✅ User can sign up and login
- ✅ User can generate blueprint with real AI content
- ✅ User can see usage limits
- ✅ User can upgrade plan via Stripe
- ✅ User can export blueprint as PDF
- ✅ Admin can see basic analytics
- ✅ <2 second response time for most operations

---

This roadmap assumes a solo developer or small team. Adjust timelines as needed.
