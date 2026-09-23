# 🎓 لیسه عالی عبدالرحیم شهید — وبسایت رسمی
# Abdul Rahim Shahid High School — Official Website

React + Node.js + MongoDB | دوزبانه دری/انگلیسی | پنل مدیریت کامل

---

## 📋 اطلاعات مدرسه
- **نام:** لیسه عالی عبدالرحیم شهید
- **موقعیت:** دشت برچی، ناحیه ۱۳، غرب کابل، افغانستان
- **دانش‌آموزان:** بیش از ۱۸,۰۰۰
- **آموزگاران:** ۳۵۰+
- **نوبت‌ها:** صبح (پایه ۱-۶)، عصر (۷-۹)، شبانه (۱۰-۱۲)
- **تیم‌های فوتبال:** ۱۱

---

## 🚀 نصب محلی (Local Setup)

```bash
# 1. نصب وابستگی‌ها
npm install

# 2. env آماده است — فقط رمز عبور MongoDB را تأیید کنید
# فایل .env از قبل تنظیم شده

# 3. اجرا
npm run dev
```

---

## ☁️ هاست روی Vercel

### مرحله ۱ — MongoDB Atlas

1. بروید به [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. وارد حساب خود شوید → Cluster0 → **Connect**
3. **رمز عبور دیتابیس را تنظیم کنید:** در Atlas → Database Access → Edit user `robot97678_db_user` → رمز عبور را بگذارید: `MyMongoDB2026!Secure`
4. در Network Access: IP را `0.0.0.0/0` کنید (برای Vercel لازم است)

### مرحله ۲ — GitHub

```bash
git init
git add .
git commit -m "لیسه عبدالرحیم شهید - وبسایت رسمی"
git remote add origin https://github.com/YOUR_USERNAME/arshs-website.git
git push -u origin main
```

### مرحله ۳ — Vercel

1. [vercel.com](https://vercel.com) → New Project → Import از GitHub
2. **Framework:** Vite
3. **Build Command:** `npm run build`
4. **Output Directory:** `dist`

### مرحله ۴ — Environment Variables در Vercel

| Variable | Value |
|----------|-------|
| `MONGODB_URI` | `mongodb+srv://robot97678_db_user:MyMongoDB2026%21Secure@cluster0.svgizrc.mongodb.net/arshs-website?appName=Cluster0` |
| `JWT_SECRET` | `ArshsJwt$Secret#Kabul2024!XyZ987` |
| `FRONTEND_URL` | `https://your-app.vercel.app` |
| `NODE_ENV` | `production` |

### مرحله ۵ — ایجاد حساب ادمین

بعد از deploy، یک‌بار این دستور را اجرا کنید:

```bash
curl -X POST https://your-app.vercel.app/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@arshs.edu.af","password":"Arshs@Admin2024!","name":"Admin"}'
```

**آدرس ورود:** `https://your-app.vercel.app/admin/login`
- Email: `admin@arshs.edu.af`
- Password: `Arshs@Admin2024!`

---

## 📄 صفحات وبسایت

| مسیر | صفحه |
|------|------|
| `/` | صفحه اصلی |
| `/about` | درباره لیسه |
| `/programs` | برنامه‌های درسی (سه نوبت) |
| `/teachers` | آموزگاران |
| `/news` | اخبار و اطلاعیه‌ها |
| `/gallery` | گالری تصاویر |
| `/admissions` | ثبت نام |
| `/contact` | تماس با ما |
| `/events` | رویدادها |
| `/admin/login` | ورود ادمین |
| `/admin/dashboard` | داشبورد مدیریت |

---

## 🔑 اطلاعات ادمین

| | |
|-|-|
| **Email** | admin@arshs.edu.af |
| **Password** | Arshs@Admin2024! |
| **DB Password** | MyMongoDB2026!Secure |
| **JWT Secret** | ArshsJwt$Secret#Kabul2024!XyZ987 |

---

## 🌐 تکنولوژی‌ها

- **Frontend:** React 18, Vite, Tailwind CSS, React Router v6
- **زبان:** i18next (دری RTL + انگلیسی LTR) — فونت Vazirmatn
- **Backend:** Node.js, Express (Vercel Serverless)
- **Database:** MongoDB Atlas
- **Auth:** JWT
- **Deploy:** Vercel
