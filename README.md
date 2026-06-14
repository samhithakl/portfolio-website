# Portfolio Website

A complete full-stack portfolio website built with React, Express, MongoDB, and Tailwind CSS. This project showcases your professional profile, resume, projects, achievements, activities, and gallery.

## Features

✨ **Core Features:**
- **Home Page** - Attractive landing page with personal introduction
- **About Page** - Detailed personal profile and background information
- **Resume/CV** - Academic details, work experience, and objectives
- **Projects** - Showcase your technical projects with technologies used
- **Achievements** - Display academic, professional, and other accomplishments
- **Extracurricular Activities** - Clubs, certifications, volunteering, hobbies
- **Gallery** - Visual showcase of work and activities
- **Contact Page** - Contact form for visitors to reach out

✅ **Technical Features:**
- Fully responsive design with mobile optimization
- RESTful API backend
- MongoDB database integration
- Modern UI with Tailwind CSS
- Component-based architecture
- Easy data management

## Project Structure

```
portfolio_website/
├── server/                    # Backend (Express + MongoDB)
│   ├── models/               # Database schemas
│   ├── controllers/          # Business logic
│   ├── routes/              # API endpoints
│   ├── middleware/          # Custom middleware
│   ├── server.js            # Main server file
│   ├── package.json
│   └── .env.example
│
├── client/                   # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── utils/           # Utility functions and API client
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local or cloud instance)
- **npm** or **yarn**

## Installation & Setup

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

4. Start the server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Available Scripts

### Server
- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload

### Client
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Endpoints

### Users
- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Resume
- `POST /api/resumes` - Create resume
- `GET /api/resumes/user/:userId` - Get resume by user ID
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume

### Portfolio
- `POST /api/portfolios` - Create portfolio
- `GET /api/portfolios/user/:userId` - Get portfolio by user ID
- `POST /api/portfolios/project` - Create project
- `GET /api/portfolios/projects/user/:userId` - Get projects by user ID
- `PUT /api/portfolios/project/:id` - Update project
- `DELETE /api/portfolios/project/:id` - Delete project

### Achievements
- `POST /api/achievements` - Create achievement
- `GET /api/achievements/user/:userId` - Get achievements by user ID
- `PUT /api/achievements/:id` - Update achievement
- `DELETE /api/achievements/:id` - Delete achievement

### Activities
- `POST /api/activities` - Create activity
- `GET /api/activities/user/:userId` - Get activities by user ID
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

### Gallery
- `POST /api/gallery` - Create gallery item
- `GET /api/gallery/user/:userId` - Get gallery by user ID
- `PUT /api/gallery/:id` - Update gallery item
- `DELETE /api/gallery/:id` - Delete gallery item

## Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  location: String,
  bio: String,
  profileImage: String,
  about: String,
  socialLinks: {
    github: String,
    linkedin: String,
    twitter: String,
    instagram: String,
    portfolio: String
  },
  timestamps: true
}
```

### Resume
```javascript
{
  userId: ObjectId,
  education: [
    {
      institution: String,
      degree: String,
      field: String,
      startDate: Date,
      endDate: Date,
      gpa: String,
      description: String
    }
  ],
  experience: [
    {
      company: String,
      position: String,
      startDate: Date,
      endDate: Date,
      currentlyWorking: Boolean,
      description: String
    }
  ],
  objective: String
}
```

### Portfolio
```javascript
{
  userId: ObjectId,
  skills: [
    {
      name: String,
      category: String,
      proficiency: String
    }
  ],
  projects: [ObjectId]
}
```

### Project
```javascript
{
  title: String,
  description: String,
  technologies: [String],
  image: String,
  liveLink: String,
  githubLink: String,
  startDate: Date,
  endDate: Date,
  featured: Boolean
}
```

### Achievement
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  category: String,
  date: Date,
  issuer: String,
  image: String,
  credentialLink: String
}
```

### Activity
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  category: String,
  startDate: Date,
  endDate: Date,
  image: String,
  link: String,
  organization: String
}
```

### Gallery
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  image: String,
  category: String,
  featured: Boolean
}
```

## Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-origin requests
- **Dotenv** - Environment variables

## Customization

### Colors
Edit `client/tailwind.config.js` to customize colors:
```javascript
colors: {
  primary: '#2563eb',
  secondary: '#1e40af',
  accent: '#0ea5e9',
}
```

### Navigation Items
Edit `client/src/components/Navigation.jsx` to add/remove navigation links

### Content
Update the text content in each page component (`client/src/pages/`) to match your information

## Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables on your hosting platform
2. Deploy using your platform's deployment process
3. Update the API URL in frontend `.env` if needed

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update the API proxy URL in `client/vite.config.js`

## Getting Started Guide

1. **Set up MongoDB** - Create a local MongoDB instance or use MongoDB Atlas (cloud)

2. **Configure Environment**:
   - In `server/`, rename `.env.example` to `.env` and update values

3. **Start Services**:
   - Start MongoDB
   - Start backend: `cd server && npm run dev`
   - Start frontend: `cd client && npm run dev` (in another terminal)

4. **Add Data**:
   - Use API endpoints to add your profile information
   - Or create a simple admin panel for data management

5. **Customize**:
   - Update colors, fonts, and layout in `client/src/`
   - Modify API endpoints in `client/src/utils/api.js`
   - Add additional features as needed

## Best Practices Implemented

✅ **Code Organization**
- Separated concerns (Models, Controllers, Routes)
- Reusable React components
- Clean folder structure

✅ **Performance**
- Lazy loading for gallery images
- Optimized Tailwind CSS builds
- Efficient API calls with Axios

✅ **Security**
- CORS configured
- Environment variables for sensitive data
- Input validation (can be enhanced)

✅ **UI/UX**
- Responsive design
- Smooth transitions and animations
- Accessible components
- Mobile-first approach

## Future Enhancements

- [ ] Authentication & Authorization
- [ ] Admin panel for easy content management
- [ ] File upload for profile images
- [ ] Search and filter functionality
- [ ] Blog section
- [ ] Analytics dashboard
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] SEO optimization
- [ ] Testing (Jest, React Testing Library)

## Support

For issues or questions, please create an issue in the repository.

## License

This project is open source and available under the MIT License.

---

**Happy coding! Build an amazing portfolio! 🚀**
