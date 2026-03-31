# Dr. Anurag Kashyap – Frontend (React + Vite)

## API configuration (local vs deployed)

- **Local development**: uses `http://localhost:8080/api`
- **Deployed (production build)**: uses `https://anuragkashyapbackend.onrender.com/api`
- **Override anytime** by setting `VITE_API_BASE_URL`

To run locally:

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Deploy (recommended: Netlify)

### Netlify (easiest for Vite)
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Environment variables** (Site settings → Environment variables):
  - `VITE_API_BASE_URL = https://anuragkashyapbackend.onrender.com/api`

### Vercel (also works)
- Framework preset: **Vite**
- Set Environment Variable:
  - `VITE_API_BASE_URL = https://anuragkashyapbackend.onrender.com/api`

## Notes
- If you deploy and the login OTP call fails with a CORS error, the backend must allow the deployed frontend’s origin.

---

## React + Vite (template info)
This project was bootstrapped with Vite + React.
