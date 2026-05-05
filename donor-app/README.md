# ZeroWaste Plate - Donor App

A beautiful, responsive React signup page for ZeroWaste Plate donors. Connect surplus food with people in need.

## Features

✅ **Beautiful UI** - Glassmorphism design matching the reference UI
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Backend Integration** - Connected to Node.js/Express backend
✅ **Form Validation** - Client-side validation before submission
✅ **Loading States** - Visual feedback during submission
✅ **Error Handling** - Clear error messages for failed requests
✅ **Success Alerts** - Confirmation on successful signup

## Project Structure

```
donor-app/
├── Signup.jsx          # Main signup component
├── Signup.css          # Signup styling
├── App.jsx             # App router configuration
├── App.css             # Global app styles
├── index.js            # React entry point
├── index.css           # Global CSS
├── package.json        # Dependencies
└── public/
    └── index.html      # HTML template
```

## Setup Instructions

### 1. **Install Node.js and npm**
Make sure you have Node.js 14+ installed on your system.

### 2. **Navigate to donor-app folder**
```bash
cd d:\zerowaste-plate\donor-app
```

### 3. **Install Dependencies**
```bash
npm install
```

This will install:
- React 18.2.0
- React Router DOM 6.8.0
- Axios 1.6.2
- React Scripts 5.0.1

### 4. **Create public/index.html**

Create a file `public/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#4CAF50" />
    <meta
      name="description"
      content="ZeroWaste Plate - Donate surplus food to people in need"
    />
    <title>ZeroWaste Plate - Donor Signup</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
```

### 5. **Start Development Server**
```bash
npm start
```

The app will open at `http://localhost:3000` by default.

### 6. **Ensure Backend is Running**

The backend server must be running on `http://localhost:5000`:

```bash
cd d:\zerowaste-plate\backend
npm run dev
```

## Configuration

### Backend URL

If your backend is running on a different port, update the API endpoint in `Signup.jsx`:

```javascript
// Line ~40 in Signup.jsx
const response = await axios.post(
  'http://localhost:5000/api/auth/signup',  // Change this URL
  signupData
);
```

### Environment Variables (Optional)

Create a `.env` file in the donor-app folder:

```
REACT_APP_API_URL=http://localhost:5000
```

Then update Signup.jsx to use:
```javascript
const response = await axios.post(
  `${process.env.REACT_APP_API_URL}/api/auth/signup`,
  signupData
);
```

## Form Fields

The signup form collects:
- **Full Name** - User's full name (required)
- **Email** - Valid email address (required)
- **Password** - Secure password (required)
- **Phone Number** - Contact number (optional)
- **Address** - Delivery address (optional)
- **Role** - Select Donor or Volunteer (required)

## API Integration

### Signup Endpoint

**Endpoint:** `POST /api/auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "donor",
  "phone": "+1234567890",
  "address": "123 Main St, City, Country"
}
```

**Success Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "donor"
  }
}
```

**Error Response (400/500):**
```json
{
  "message": "Error message",
  "error": "Detailed error"
}
```

## Features Explained

### 1. **Form Validation**
- Validates required fields before submission
- Email format validation
- Prevents empty submissions

### 2. **Error Handling**
- Displays backend error messages
- Shows network errors
- Provides user feedback through alerts

### 3. **Success Flow**
- Saves authentication token to localStorage
- Stores user data to localStorage
- Redirects to `/dashboard` after 2 seconds

### 4. **Responsive Design**
- Desktop: Full two-column layout with background image
- Tablet: Adjusted spacing and font sizes
- Mobile: Single column layout with form only

## Customization

### Change Green Color

The app uses `#4CAF50` (green) as the primary color. To change it:

1. In `Signup.css`, find and replace all instances of `#4CAF50` with your color
2. Also replace `#388E3C` (darker green) for hover states
3. Update `#7FD356` (light green) for accent text

### Change Background Image

In `Signup.jsx`, update the background image URL:

```css
background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
            url('YOUR_NEW_IMAGE_URL')
            center/cover no-repeat;
```

## Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers

## Troubleshooting

### Issue: "Cannot find module axios"
**Solution:** Run `npm install axios`

### Issue: Backend connection fails
**Solution:** 
1. Ensure backend is running: `npm run dev` in backend folder
2. Check backend is on port 5000
3. Check firewall isn't blocking connections

### Issue: Form not submitting
**Solution:**
1. Open browser console (F12)
2. Check for error messages
3. Verify all required fields are filled

### Issue: Styling looks broken
**Solution:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Restart development server

## Production Build

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build/` folder, ready to deploy.

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify

1. Build: `npm run build`
2. Go to https://app.netlify.com
3. Drag and drop the `build/` folder

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review browser console for errors
3. Verify backend API is running
4. Check network tab in DevTools for API calls

## License

MIT License - Feel free to use and modify for your project.

---

**Made with ❤️ for ZeroWaste Plate**