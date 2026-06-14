# Portfolio Website - Complete Setup Guide

## ✅ Prerequisites

Before you start, make sure you have installed:

1. **Node.js** (v14 or higher) - Download from https://nodejs.org/
   - Verify: Open terminal and run `node --version`

2. **MongoDB** (Choose one option):
   - **Option A**: Download MongoDB Community Edition from https://www.mongodb.com/try/download/community
   - **Option B**: Use MongoDB Atlas (Cloud) - Create free account at https://www.mongodb.com/cloud/atlas

3. **Git** (Optional but recommended) - Download from https://git-scm.com/

## 🚀 Quick Start (Windows)

### Method 1: Automatic Setup (Recommended)
1. Double-click `start.bat` in the project root
2. Choose option 1 to start everything
3. Both services will open in new terminal windows

### Method 2: Manual Setup

#### Terminal 1 - Start Backend:
```bash
cd server
npm run dev
```

#### Terminal 2 - Start Frontend:
```bash
cd client
npm run dev
```

**Expected Output:**
- Backend: `Server running on http://localhost:5000`
- Frontend: `Local: http://localhost:3000`

## 📝 Step-by-Step Setup

### Step 1: Configure MongoDB

**If Using Local MongoDB:**
1. Download MongoDB Community Edition
2. Start MongoDB service:
   - Windows: Run `mongod` in terminal
   - Or use MongoDB Compass app

**If Using MongoDB Atlas (Cloud):**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Get connection string
4. Update `server/.env` with your connection string

### Step 2: Setup Environment

1. Open `server/.env` file
2. Update with your settings:

```env
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_change_this
```

### Step 3: Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### Step 4: Load Sample Data (Optional)

To populate with sample data:

```bash
cd server
npm run seed
```

This will create:
- 1 user with complete profile
- 1 resume with education & experience
- 3 sample projects
- 3 achievements
- 3 activities
- 3 gallery items

**Important:** After seeding, save the User ID shown in console.

### Step 5: Add User ID to Frontend

1. Go to browser at http://localhost:3000
2. Open browser Developer Tools (F12)
3. Go to Console tab
4. Paste this command (replace with actual ID):
```javascript
localStorage.setItem("userId", "YOUR_USER_ID_HERE")
```
5. Press Enter
6. Refresh the page

Now you should see all your data!

## 🌐 Access Your Portfolio

After starting services:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 📱 Navigate Your Portfolio

1. **Home** - Landing page with introduction
2. **About** - Your profile information
3. **Resume** - Education, experience, and objectives
4. **Projects** - Your portfolio projects
5. **Achievements** - Awards, certifications, accomplishments
6. **Activities** - Clubs, volunteering, hobbies
7. **Gallery** - Visual showcase
8. **Contact** - Contact form

## 🛠️ Common Tasks

### Add New Content

#### Add Projects (via API):
```bash
POST http://localhost:5000/api/portfolios/project
```

#### Add Achievements (via API):
```bash
POST http://localhost:5000/api/achievements
```

#### Using cURL (Example):
```bash
curl -X POST http://localhost:5000/api/achievements \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "title": "Achievement Title",
    "description": "Description",
    "category": "award",
    "date": "2024-01-15",
    "issuer": "Organization"
  }'
```

### Customize Your Portfolio

1. **Update Colors**: Edit `client/tailwind.config.js`
2. **Update Navigation**: Edit `client/src/components/Navigation.jsx`
3. **Update Homepage**: Edit `client/src/pages/Home.jsx`
4. **Add Social Links**: Update in your user profile

### Clear All Data

```bash
cd server
npm run seed  # This clears and reloads sample data
```

Or use MongoDB Compass to manually delete collections.

## 🐛 Troubleshooting

### Port Already in Use

**Port 5000 (Backend):**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Port 3000 (Frontend):**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Connection Error

1. Check MongoDB is running
2. Verify connection string in `.env`
3. For Atlas, use connection string format: `mongodb+srv://user:password@cluster.mongodb.net/portfolio`

### CORS Errors

1. Ensure backend is running on port 5000
2. Check `client/vite.config.js` has proxy configured
3. Clear browser cache (Ctrl+Shift+Delete)

### Dependencies Won't Install

1. Delete `node_modules` folder and `package-lock.json`
2. Run `npm install` again
3. If still fails, update Node.js version

### Frontend Shows "No data available"

1. Make sure backend is running
2. Check User ID is set in localStorage (Open F12 → Console → check `localStorage`)
3. Try `npm run seed` to load sample data

## 📚 API Documentation

See [README.md](README.md) for complete API endpoint documentation.

## 🎨 Customization Examples

### Change Primary Color
Edit `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#FF6B6B',      // Change this
  secondary: '#4ECDC4',
  accent: '#95E1D3',
}
```

### Add New Navigation Item
Edit `client/src/components/Navigation.jsx`:
```javascript
const navItems = [
  // ... existing items
  { label: 'Blog', path: '/blog' },
];
```

Then create `client/src/pages/Blog.jsx` component.

## 📦 Build for Production

### Build Backend
Backend runs as Node.js app:
```bash
cd server
npm start  # For production
```

### Build Frontend
```bash
cd client
npm run build
npm run preview
```

Production files will be in `client/dist/` folder.

## 🌐 Deploy to Production

### Deploy Backend (Heroku Example)
```bash
heroku create your-app-name
git push heroku main
```

### Deploy Frontend (Vercel Example)
```bash
npm install -g vercel
vercel
```

### Deploy Frontend (Netlify Example)
```bash
npm run build
netlify deploy --prod --dir dist
```

## 📞 Support

- Check README.md for detailed documentation
- Review API endpoints in README.md
- Check browser console (F12) for errors
- Verify all services are running

## ✅ Verification Checklist

Before considering setup complete:

- [ ] Node.js installed and working
- [ ] MongoDB running (local or Atlas)
- [ ] Backend started (http://localhost:5000)
- [ ] Frontend started (http://localhost:3000)
- [ ] Can see API health: http://localhost:5000/api/health
- [ ] Sample data loaded (optional)
- [ ] User ID set in localStorage
- [ ] Can see portfolio content on pages
- [ ] Can navigate between pages

## 🎉 Next Steps

1. ✅ Complete setup above
2. ✅ Add your personal information
3. ✅ Upload your profile photo
4. ✅ Add your projects
5. ✅ Add your achievements
6. ✅ Customize colors and content
7. ✅ Deploy to production
8. ✅ Share with world!

---

**Happy building! 🚀**

For questions or issues, refer to the main README.md file.
