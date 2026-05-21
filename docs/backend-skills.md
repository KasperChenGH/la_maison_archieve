# Backend Skills — La Maison Archive

Step-by-step implementation procedures. Each skill is self-contained.
Read `docs/backend-knowledge.md` first for full context.

---

## Skill 1: Add Express Backend to This Project

```bash
mkdir server && cd server
npm init -y
npm install express mongoose jsonwebtoken bcryptjs cors dotenv express-rate-limit node-cron
npm install -D nodemon
```

**server/index.js structure:**
```javascript
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import adminRoutes from './routes/admin.js'

dotenv.config()
const app = express()

app.use(cors({ origin: [process.env.FRONTEND_URL], credentials: true }))
app.use(express.json())

app.get('/health', (_, res) => res.json({ status: 'ok' }))
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5000))
```

**server/package.json scripts:**
```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon index.js",
    "start": "node index.js"
  }
}
```

---

## Skill 2: Implement Login + Signup

**server/routes/auth.js:**
```javascript
import { Router } from 'express'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import User from '../models/User.js'

const router = Router()
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 })

// Signup
router.post('/signup', limiter, async (req, res) => {
  try {
    const { name, email, password } = req.body
    const user = await User.create({ name, email, password })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({ token, user: { id: user._id, name, email } })
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Email 已存在' })
    res.status(400).json({ message: err.message })
  }
})

// Login
router.post('/login', limiter, async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: '帳號或密碼錯誤' })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, name: user.name, email } })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
```

**server/models/User.js:**
```javascript
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
})

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password)
}

export default mongoose.model('User', userSchema)
```

---

## Skill 3: Protect Routes with Auth + Admin Middleware

**server/middleware/auth.js:**
```javascript
import jwt from 'jsonwebtoken'

export const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return res.status(401).json({ message: '請先登入' })
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ message: 'Token 無效或已過期' })
  }
}

export const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin')
    return res.status(403).json({ message: '無管理員權限' })
  next()
}
```

**Usage:**
```javascript
import { auth, adminOnly } from '../middleware/auth.js'

router.get('/users', auth, adminOnly, getAllUsers)
router.put('/orders/:id', auth, adminOnly, updateOrder)
```

---

## Skill 4: Connect Frontend (Next.js) to Backend

**src/lib/api.ts:**
```typescript
const API = process.env.NEXT_PUBLIC_API_URL

export async function apiPost(path: string, body: object, token?: string) {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function apiGet(path: string, token?: string) {
  const res = await fetch(`${API}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  })
  if (!res.ok) throw await res.json()
  return res.json()
}
```

**Login page usage:**
```typescript
const { token, user } = await apiPost('/api/auth/login', { email, password })
sessionStorage.setItem('token', token)
sessionStorage.setItem('user', JSON.stringify(user))
router.push('/dashboard')
```

**Reading session on protected pages:**
```typescript
const token = sessionStorage.getItem('token')
const user = JSON.parse(sessionStorage.getItem('user') ?? 'null')
if (!token) router.push('/login')
```

---

## Skill 5: Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# From project root
vercel

# Follow prompts:
# - Link to existing project or create new
# - Root directory: ./ (La Maison Archive root)
# - Framework: Next.js (auto-detected)
```

**Set environment variables:**
```bash
vercel env add NEXT_PUBLIC_API_URL
# enter: https://your-backend.onrender.com
```

**Auto-deploy on push:**
```bash
git push origin main   # Vercel auto-deploys on every push to main
```

**Custom domain:**
1. Vercel dashboard → Project → Settings → Domains
2. Add `lamaisonarchive.com` and `www.lamaisonarchive.com`
3. Update DNS records at your registrar to point to Vercel

---

## Skill 6: Deploy Backend to Render

1. Push `server/` code to GitHub (same or separate repo)
2. render.com → New → Web Service → Connect GitHub repo
3. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
   - **Instance Type:** Free (sleeps after 15 min)
4. Environment → Add variables:
   ```
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=<openssl rand -base64 32>
   PORT=5000
   FRONTEND_URL=https://www.lamaisonarchive.com
   ADMIN_EMAIL=kasper.chen@stranity.com
   ```
5. After deploy, add `/health` endpoint and set up cron-job.org to ping it every 10 min

---

## Skill 7: Set Up MongoDB Atlas

1. cloud.mongodb.com → Create free M0 cluster (512MB, sufficient for MVP)
2. Database Access → Add user with password (save credentials)
3. Network Access → Add IP `0.0.0.0/0` (allow all — required for Render dynamic IPs)
4. Connect → Drivers → copy connection string
5. Replace `<password>` and `<dbname>` in the URI
6. Paste into Render environment variable `MONGODB_URI`

---

## Skill 8: Migrate Products from Static File to MongoDB

When ready to leave `data/products.ts`:

**1. Create Product model:**
```javascript
const productSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  brand:         { type: String, required: true },
  price:         { type: Number, required: true },
  originalPrice: Number,
  badge:         { type: String, enum: ['熱銷','新品','售完','限量','特價'] },
  category:      { type: String, required: true },
  imageUrl:      String,
  inStock:       { type: Boolean, default: true },
  createdAt:     { type: Date, default: Date.now }
})
```

**2. Seed script (run once):**
```javascript
import { allProducts } from '../src/data/products.ts'
await Product.insertMany(allProducts)
```

**3. Replace static import in pages:**
```typescript
// Before
import { beauty } from '@/data/products'

// After
const beauty = await fetch(`${API}/api/products?category=beauty`).then(r => r.json())
```
