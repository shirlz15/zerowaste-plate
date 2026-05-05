# 🚀 ZeroWaste Plate Donor App - Quick Setup Guide

## ⚡ 60-Second Setup

### Step 1: Install Dependencies
```bash
cd d:\zerowaste-plate\donor-app
npm install
```

### Step 2: Start Backend (if not already running)
```bash
# In another terminal
cd d:\zerowaste-plate\backend
npm run dev
```

### Step 3: Start React App
```bash
# In donor-app folder
npm start
```

🎉 **Done!** The app will open at `http://localhost:3000`

---

## 📋 Detailed Setup

### Prerequisites
- Node.js 14+ ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- Backend running on port 5000

### Installation Steps

#### 1. Navigate to Project
```bash
cd d:\zerowaste-plate\donor-app
```

#### 2. Install All Dependencies
```bash
npm install
```

**This installs:**
- React 18.2.0
- React Router DOM
- Axios for API calls
- React Scripts

**Expected output:**
```
added XXX packages in XXs
```

#### 3. Verify Files Exist
Make sure these files are present:
- ✅ `Signup.jsx`
- ✅ `Signup.css`
- ✅ `App.jsx`
- ✅ `App.css`
- ✅ `index.js`
- ✅ `index.css`
- ✅ `package.json`
- ✅ `public/index.html`

#### 4. Ensure Backend is Running
```bash
cd d:\zerowaste-plate\backend
npm run dev
```

**Expected output:**
```
✓ [DB] MongoDB connected successfully
✓ [ROUTES] All routes registered
✓ [SERVER] Running on port 5000
```

#### 5. Start Frontend App
```bash
cd d:\zerowaste-plate\donor-app
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view zerowaste-plate-donor-app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://YOUR_IP:3000
```

---

## ✅ Testing the App

### 1. Open Browser
Go to: `http://localhost:3000`

### 2. Fill Signup Form
- **Full Name:** John Doe
- **Email:** john@example.com
- **Password:** Password123
- **Phone:** +1234567890
- **Address:** 123 Main St
- **Role:** Donor

### 3. Click Sign Up
You should see:
- ✅ "Account created successfully!" message
- ✅ Redirect to dashboard
- ✅ User data saved to localStorage

---

## 🔧 Troubleshooting

### Error: `npm: command not found`
**Solution:** Node.js is not installed. [Download and install Node.js](https://nodejs.org/)

### Error: `Cannot find module 'react'`
**Solution:** Dependencies not installed
```bash
npm install
```

### Error: Backend connection fails
**Solution:** Backend not running on port 5000
1. Check backend is running: `npm run dev` in backend folder
2. Check terminal for any errors

### Port 3000 is already in use
**Solution:** Kill the process or use different port
```bash
npm start -- --port 3001
```

### Styling looks broken
**Solution:** Clear cache and refresh
1. Press `Ctrl + Shift + Delete` to clear cache
2. Hard refresh: `Ctrl + Shift + R`
3. Restart React app: `npm start`

---

## 📝 File Structure

```
donor-app/
├── src/
│   ├── Signup.jsx              # Main signup component
│   ├── Signup.css              # Signup styling
│   ├── App.jsx                 # App router
│   ├── App.css                 # Global styles
│   ├── index.js                # React entry
│   └── index.css               # Global CSS
├── public/
│   └── index.html              # HTML template
├── package.json                # Dependencies
├── README.md                   # Full documentation
└── .gitignore                  # Git ignore
```

---

## 🌐 API Endpoints

### Signup
- **Endpoint:** `POST http://localhost:5000/api/auth/signup`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "phone": "+1234567890",
  "address": "123 Main St",
  "role": "donor"
}
```
- **Response:** User data + JWT token

---

## 🎨 Customization

### Change Primary Color
Find all `#4CAF50` in `Signup.css` and replace with your color:
```css
/* Change from #4CAF50 (green) to your color */
#4CAF50 → #YourColor
```

### Change Background Image
In `Signup.jsx`, update the image URL:
```javascript
background: url('YOUR_IMAGE_URL')
```

---

## 📱 Responsive Testing

### Desktop
- Full two-column layout
- Image on left, form on right

### Tablet (768px)
- Single column
- Reduced padding

### Mobile (480px)
- Full-width form
- Touch-friendly inputs
- Larger font sizes

**Test:** Resize browser or use F12 DevTools

---

## 🚀 Production Build

### Create Optimized Build
```bash
npm run build
```

Creates `build/` folder ready for deployment

### Deploy to Netlify
1. Build: `npm run build`
2. Drag & drop `build/` to [Netlify](https://app.netlify.com)

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

---

## ✨ Features

✅ Responsive signup form
✅ Backend API integration
✅ Form validation
✅ Error handling
✅ Loading states
✅ Success alerts
✅ Token management
✅ Glassmorphism UI
✅ Mobile optimized

---

## 🆘 Need Help?

1. **Check console:** Press F12 → Console tab for errors
2. **Check Network:** Network tab to see API calls
3. **Verify backend:** `http://localhost:5000/api/health` should return OK
4. **Read README.md** for more detailed documentation

---

## 📧 Backend Connection Check

Test if backend is accessible:

```bash
# In PowerShell
Invoke-RestMethod http://localhost:5000/api/health

# Response should be:
# {"status":"OK","message":"ZeroWaste Plate Backend is running"}
```

---

**Happy coding! 🎉**