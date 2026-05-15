# UB RENTAL – Car Rental Website

## 📋 Overview
UB RENTAL is a modern, fully-functional car rental website built with React, Vite, Tailwind CSS, and Firebase. It features vehicle listings, online booking with UPI payment integration, and an admin dashboard.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Create a `.env` file from `.env.example` and add your Firebase credentials:
```bash
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

## 📁 Project Structure
```
src/
├── components/       # Reusable React components
├── pages/           # Page components (Home, Booking, Admin)
├── data/            # Static data (cars.js)
├── firebase/        # Firebase configuration
├── utils/           # Utility functions
├── App.jsx          # Main app component
├── main.jsx         # React entry point
└── index.css        # Global styles
```

## ✨ Features

✅ **Vehicle Listings** - Browse cars and bikes with detailed information  
✅ **Advanced Booking** - Select dates, times, and booking types  
✅ **UPI Payment** - Integrated QR code and payment gateway  
✅ **Responsive Design** - Mobile-friendly interface  
✅ **Glassmorphism UI** - Modern visual design  
✅ **Firebase Integration** - Scalable backend  
✅ **Admin Dashboard** - Manage bookings and inventory  
✅ **Smooth Animations** - Framer Motion effects  

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Payment:** UPI Integration
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Forms:** React Hook Form
- **Notifications:** React Hot Toast

## 🔐 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Enable Authentication (Email, Google)
5. Copy credentials to `.env` file
6. Update Firestore Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

## 📱 Pages

### Home (`/`)
- Display all available vehicles
- Vehicle cards with pricing and details
- Quick booking button

### Booking (`/booking/:id`)
- Full booking form
- Date and time selection
- Booking type (daily/weekly)
- Payment type selection
- UPI payment QR code
- Screenshot upload

### Admin (`/admin`)
- Dashboard statistics
- Total bookings
- Available vehicles
- Revenue tracking

## 💳 Payment Integration

UPI Payment flow:
1. Select booking details
2. Choose payment type (advance 30% or full)
3. QR code generates automatically
4. Scan with any UPI app
5. Upload payment screenshot
6. Enter UTR number
7. Confirm booking

## 📞 Contact
- Phone: 9340406860
- Email: infoubrental@gmail.com

## 📝 Terms & Conditions

- Minimum age: 21 years
- Original ID documents required
- Security deposit refundable after inspection
- Fuel, parking, and challans not included
- Customer liable for fines and damages
- Vehicle must be returned in same condition

## 🚀 Future Enhancements

- Real Firebase booking storage
- EmailJS confirmation emails
- Google & OTP login
- Cloudinary image upload
- Dynamic calendar availability
- PDF invoice generation
- SMS reminders
- Customer reviews
- Dynamic seasonal pricing
- Complete admin controls

## �배 Deployment

### Deploy on Vercel

1. Push to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Import repository
4. Add environment variables
5. Deploy

```bash
git add .
git commit -m "UB Rental - Production Ready"
git push origin main
```

## 📄 License
MIT License - Feel free to use this project

## 👨‍💻 Author
UB RENTAL Team
