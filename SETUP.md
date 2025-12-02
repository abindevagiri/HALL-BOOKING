ok# Quick Setup Guide - Hall Booking System

## 🚀 Quick Start Instructions

### Option 1: Using MongoDB Atlas (Cloud - Recommended for Quick Start)

**No installation needed! Use MongoDB's free cloud service:**

1. **Create Free MongoDB Atlas Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free (no credit card required)
   - Create a new cluster (select FREE tier)

2. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
   - Replace `<password>` with your database password

3. **Update backend/.env**
   ```env
   MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/hall-booking?retryWrites=true&w=majority
   ```

### Option 2: Install MongoDB Locally

**Download and install MongoDB Community Edition:**

1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer (choose "Complete" installation)
3. Install as a Windows Service (check the box during installation)
4. MongoDB will start automatically

**Or use Chocolatey (if installed):**
```powershell
choco install mongodb
```

**Start MongoDB:**
```powershell
# MongoDB should auto-start as a service
# To check if running:
Get-Service MongoDB

# To start manually if needed:
net start MongoDB
```

---

## 📧 Email Configuration

### Using Gmail (Recommended)

1. **Enable 2-Factor Authentication**
   - Go to: https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the 16-character password

3. **Update backend/.env**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=abcd efgh ijkl mnop
   ```

### Using Other Email Services

**Outlook/Hotmail:**
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your_email@outlook.com
EMAIL_PASS=your_password
```

**Yahoo:**
```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
EMAIL_USER=your_email@yahoo.com
EMAIL_PASS=your_app_password
```

---

## 🎯 Complete Setup Steps

### Step 1: Configure Environment Variables

Edit `backend/.env` file with your settings:

```env
# MongoDB (choose one option)
# Option A - MongoDB Atlas (Cloud):
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hall-booking

# Option B - Local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/hall-booking

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_jwt_key_change_this_12345

# Email Configuration (use your email service)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_char_app_password

# College Information (already configured)
COLLEGE_NAME=St. Joseph's College (Autonomous), Devagiri
COLLEGE_EMAIL=sjcdevagiri@yahoo.co.in
COLLEGE_PHONE=04952355901
COLLEGE_ADDRESS=Medical College P O, Kozhikode, Kerala 673008

# Server Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Step 2: Seed Database with Halls

```powershell
cd backend
npm run seed:halls
```

**Expected Output:**
```
MongoDB Connected
Existing halls cleared
✅ 7 halls created successfully:
1. Ambedkar Hall (Seminar Hall) (Capacity: 150)
2. PTA Hall (Capacity: 200)
...
🎉 Database seeding completed!
```

### Step 3: Create Admin Account

```powershell
npm run create:admin
```

**Follow the prompts:**
```
Enter username: admin
Enter email: admin@devagiricollege.org
Enter password: admin123
```

**Save these credentials - you'll need them to login!**

### Step 4: Start Backend Server

```powershell
# Make sure you're in the backend directory
npm run dev
```

**Expected Output:**
```
🚀 Server running on port 5000
🏛️  St. Joseph's College (Autonomous), Devagiri
📍 Environment: development
```

### Step 5: Start Frontend (New Terminal)

```powershell
# Open a NEW terminal window
cd "C:\Users\pc50\Desktop\HALL BOOKING\frontend"
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 6: Access the Application

Open your browser and go to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api/health

---

## ✅ Testing the Application

### Test User Booking Flow

1. Go to http://localhost:5173
2. Click "Book Hall"
3. Fill the form:
   - Program Name: "Tech Fest 2025"
   - Coordinator: "Your Name"
   - Department: "Computer Science"
   - Phone: "9876543210"
   - Email: "your_email@gmail.com"
   - Select any hall
   - Choose tomorrow's date
   - Time: 09:00 to 12:00
   - Check some requirements
   - Upload 1-2 images (optional)
4. Submit and check your email!

### Test Admin Flow

1. Go to http://localhost:5173/admin
2. Login with admin credentials
3. View the booking you just created
4. Click "View Details"
5. Click "Accept" or "Reject"
6. Check email for status update
7. Try "Export to Excel"

---

## 🐛 Troubleshooting

### MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solutions:**
1. Check MongoDB is running: `Get-Service MongoDB`
2. Verify connection string in `.env`
3. For Atlas: Check IP whitelist (allow 0.0.0.0/0 for testing)
4. For local: Ensure MongoDB service is started

### Email Not Sending

**Error:** Email notifications fail

**Solutions:**
1. Verify Gmail App Password (not regular password)
2. Check 2FA is enabled on Gmail
3. Test with a simple email first
4. Check spam folder
5. Verify EMAIL_USER and EMAIL_PASS in `.env`

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solutions:**
1. Change PORT in `backend/.env` to 5001
2. Or kill the process using port 5000:
   ```powershell
   netstat -ano | findstr :5000
   taskkill /PID <PID_NUMBER> /F
   ```

### Frontend Build Errors

**Error:** Module not found or dependency issues

**Solutions:**
```powershell
cd frontend
rm -rf node_modules
npm install
npm run dev
```

---

## 📞 Need Help?

If you encounter any issues:

1. Check the main README.md for detailed documentation
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running
4. Check console logs for specific errors

**Contact:**
- Email: sjcdevagiri@yahoo.co.in
- Phone: 04952355901

---

## 🎉 You're All Set!

Once both servers are running:
- ✅ Users can book halls at http://localhost:5173/book
- ✅ Admins can manage bookings at http://localhost:5173/admin
- ✅ Email notifications will be sent automatically
- ✅ Excel reports can be downloaded

**Enjoy your Hall Booking System! 🏛️**
