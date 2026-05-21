# Backend Knowledge — La Maison Archive

Extracted from a working reference project (`C:\Users\kasper\Desktop\website`).
This document covers architecture decisions, data models, and deployment infrastructure.
Design and UI are intentionally excluded — La Maison Archive has its own design system.

---

## 1. Authentication

### Stack
- **JWT** (`jsonwebtoken`) — stateless, 7-day expiry
- **bcryptjs** — password hashing, salt rounds: 10
- **express-rate-limit** — 5 attempts per 15 minutes on auth endpoints
- **sessionStorage** on frontend (not localStorage — clears on tab close)

### Login Flow
```
Client POST /api/auth/login { email, password }
  → validate credentials against DB
  → compare bcrypt hash
  → sign JWT with JWT_SECRET
  → return { token, user }
Client stores token + user in sessionStorage
All subsequent requests: Authorization: Bearer <token>
```

### Mongoose Pre-save Hook (password hashing)
```javascript
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 10)
})
```

### Auth Middleware
```javascript
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ message: '未授權' })
  }
}
```

### Password Reset
- User requests reset → SHA256-hashed token stored on user record with 1-hour expiry
- Token sent via **EmailJS** (client-side email SDK, no SMTP server needed)
- Reset endpoint validates token, accepts new password, clears reset fields

---

## 2. User Schema (MongoDB / Mongoose)

```javascript
const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, minlength: 1, maxlength: 50 },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // bcrypt hashed
  role:     { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
})
```

**For La Maison Archive — extend with:**
```javascript
{
  phone:          String,                          // optional contact
  lineId:         String,                          // customer's LINE ID
  preferredLang:  { type: String, default: 'zh-TW' },
  orderHistory:   [{ type: ObjectId, ref: 'Order' }]
}
```

---

## 3. Admin Architecture

### Role Check Middleware
```javascript
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {           // or hardcoded email check
    return res.status(403).json({ message: '無管理員權限' })
  }
  next()
}
```

Apply **both** middlewares to admin routes:
```javascript
router.get('/users', auth, adminOnly, getAllUsers)
router.post('/products', auth, adminOnly, createProduct)
```

### Admin Capabilities (La Maison Archive)
| Action | Endpoint |
|---|---|
| View all users | `GET /api/admin/users` |
| View all orders | `GET /api/admin/orders` |
| Update order status | `PUT /api/admin/orders/:id/status` |
| Add/edit products | `POST/PUT /api/admin/products` |
| Delete products | `DELETE /api/admin/products/:id` |
| View LINE inquiries | `GET /api/admin/inquiries` |

### Audit Logging Pattern
```javascript
const auditLogSchema = new mongoose.Schema({
  action:       String,   // e.g. 'update_order_status', 'delete_product'
  adminEmail:   String,
  targetId:     ObjectId,
  details:      String,   // human-readable description
  timestamp:    { type: Date, default: Date.now }
})
```

---

## 4. Data Storage

### MongoDB Atlas Setup
1. Create cluster at cloud.mongodb.com (free M0 tier)
2. Add DB user with password
3. Whitelist `0.0.0.0/0` for Render (dynamic IPs)
4. Get connection string: `mongodb+srv://<user>:<pass>@cluster.mongodb.net/<dbname>`

### Mongoose Connection
```javascript
mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000
})
```

### Collections for La Maison Archive
```
users          → customer accounts
products       → replaces static products.ts when ready
orders         → LINE inquiry → confirmed order lifecycle
inquiries      → raw LINE messages / customer requests
auditLogs      → admin action trail
```

### Order Schema (La Maison Archive)
```javascript
{
  userId:       { type: ObjectId, ref: 'User' },
  products:     [{ productId: ObjectId, name: String, price: Number, qty: Number }],
  totalNTD:     Number,
  status:       { type: String, enum: ['inquiry','confirmed','sourcing','shipped','delivered','cancelled'] },
  lineThreadId: String,    // LINE conversation reference
  notes:        String,
  createdAt:    { type: Date, default: Date.now },
  updatedAt:    Date
}
```

---

## 5. Deployment — Vercel + Render

### Architecture
```
Browser → Vercel (Next.js frontend)
              ↓ API calls
           Render (Express backend)
              ↓
           MongoDB Atlas
```

### Vercel (Frontend)
- Auto-deploys on push to `main`
- Environment variables: set in Vercel dashboard → Settings → Environment Variables
- For Next.js API routes: no `vercel.json` needed
- For pure SPA: add `vercel.json` rewrite:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
  ```
- Custom domain: Vercel dashboard → Domains → add domain → update DNS

### Render (Express Backend)
- Create "Web Service" → connect GitHub repo
- Set root directory to `server/` if monorepo
- Build command: `npm install`
- Start command: `node index.js`
- Environment variables: set in Render dashboard → Environment

**Cold start prevention** (Render free tier sleeps after 15 min inactivity):
```javascript
// Add health endpoint to Express
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }))
```
Then ping it every 10 minutes via **cron-job.org** (free).

### CORS Configuration
```javascript
app.use(cors({
  origin: [
    'https://your-app.vercel.app',
    'https://www.lamaisonarchive.com'
  ],
  credentials: true
}))
```

### Environment Variables

**Render (backend):**
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/lamaisonarchive
JWT_SECRET=<long random string — generate with: openssl rand -base64 32>
PORT=5000
ADMIN_EMAIL=kasper.chen@stranity.com
FRONTEND_URL=https://www.lamaisonarchive.com
```

**Vercel (frontend):**
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
```

### Scheduled Jobs (node-cron on backend)
```javascript
import cron from 'node-cron'

// Runs daily at midnight Taiwan time (UTC+8 = 16:00 UTC)
cron.schedule('0 16 * * *', async () => {
  await processOrderReminders()
  await sendDailyReport()
})
```

Add catch-up logic on server start to replay missed jobs after Render downtime.

---

## 6. EmailJS Integration (No SMTP Server)

Used for: password reset, order confirmations, contact form.

```javascript
// Frontend only — no backend needed
import emailjs from '@emailjs/browser'

emailjs.send(
  'service_r5tkpmj',           // EmailJS service ID
  'template_id',               // template ID from EmailJS dashboard
  { to_email, subject, body }, // template variables
  '-OqOdX_57LHgr1Ycv'        // EmailJS public key
)
```

Create templates at emailjs.com → dashboard → Email Templates.
Free tier: 200 emails/month.
