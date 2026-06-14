import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Resume from './models/Resume.js';
import { Project } from './models/Portfolio.js';
import Achievement from './models/Achievement.js';
import Activity from './models/Activity.js';
import Gallery from './models/Gallery.js';

dotenv.config();

const sampleData = {
  user: {
    name: 'John Developer',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Full Stack Developer | Problem Solver | Open Source Enthusiast',
    about: 'I am a passionate full-stack developer with 5+ years of experience building scalable web applications. I love working with modern technologies and solving complex problems.',
    profileImage: 'https://via.placeholder.com/200',
    socialLinks: {
      github: 'https://github.com/johndev',
      linkedin: 'https://linkedin.com/in/johndev',
      twitter: 'https://twitter.com/johndev',
      portfolio: 'https://johndev.com'
    }
  },
  resume: {
    objective: 'Seeking a challenging role as a Senior Full Stack Developer to leverage my expertise in building scalable web applications and leading development teams.',
    education: [
      {
        institution: 'Stanford University',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        startDate: new Date('2016-09-01'),
        endDate: new Date('2020-05-31'),
        gpa: '3.8',
        description: 'Graduated with honors, focus on web development and software engineering.'
      },
      {
        institution: 'Coursera',
        degree: 'Certification',
        field: 'Full Stack Web Development',
        startDate: new Date('2020-06-01'),
        endDate: new Date('2020-12-31'),
        gpa: '4.0',
        description: 'Completed comprehensive course covering MERN stack.'
      }
    ],
    experience: [
      {
        company: 'Tech Innovations Inc.',
        position: 'Senior Full Stack Developer',
        startDate: new Date('2022-01-15'),
        currentlyWorking: true,
        description: 'Led development of microservices architecture, mentored junior developers, and improved system performance by 40%.'
      },
      {
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        startDate: new Date('2020-06-01'),
        endDate: new Date('2021-12-31'),
        description: 'Developed and deployed full-stack web applications using MERN stack, worked with agile teams.'
      }
    ]
  },
  projects: [
    {
      title: 'E-Commerce Platform',
      description: 'A fully functional e-commerce platform with payment integration and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveLink: 'https://ecommerce-demo.com',
      githubLink: 'https://github.com/johndev/ecommerce',
      featured: true,
      image: 'https://via.placeholder.com/300x200'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates and team collaboration features.',
      technologies: ['React', 'Firebase', 'Tailwind CSS'],
      liveLink: 'https://taskapp-demo.com',
      githubLink: 'https://github.com/johndev/taskapp',
      featured: true,
      image: 'https://via.placeholder.com/300x200'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather application with geolocation and detailed forecast information.',
      technologies: ['React', 'OpenWeather API', 'Redux'],
      liveLink: 'https://weather-dash.com',
      githubLink: 'https://github.com/johndev/weather',
      featured: false,
      image: 'https://via.placeholder.com/300x200'
    }
  ],
  achievements: [
    {
      title: 'Best Innovation Award',
      description: 'Won the hackathon with an innovative solution for sustainable energy tracking.',
      category: 'award',
      date: new Date('2023-05-15'),
      issuer: 'TechFest 2023',
      image: 'https://via.placeholder.com/200'
    },
    {
      title: 'AWS Certified Solutions Architect',
      description: 'Professional certification in AWS cloud architecture and best practices.',
      category: 'certification',
      date: new Date('2023-03-20'),
      issuer: 'Amazon Web Services',
      credentialLink: 'https://aws.amazon.com/certification'
    },
    {
      title: 'Open Source Contribution',
      description: 'Contributed significantly to popular open-source projects with 500+ stars.',
      category: 'professional',
      date: new Date('2023-01-10'),
      issuer: 'GitHub Community'
    }
  ],
  activities: [
    {
      title: 'Developer Community Lead',
      description: 'Leading a community of 1000+ developers, organizing events and sharing knowledge.',
      category: 'club',
      organization: 'Tech Community Hub',
      startDate: new Date('2021-01-01'),
      endDate: null,
      image: 'https://via.placeholder.com/200'
    },
    {
      title: 'Mentoring Program Volunteer',
      description: 'Mentoring junior developers and helping them grow in their careers.',
      category: 'volunteering',
      organization: 'Code Fellowship',
      startDate: new Date('2022-06-01'),
      endDate: null
    },
    {
      title: 'Web Development Bootcamp Instructor',
      description: 'Teaching full-stack web development to aspiring developers.',
      category: 'event',
      organization: 'Tech Academy',
      startDate: new Date('2023-09-01'),
      endDate: null
    }
  ],
  gallery: [
    {
      title: 'Team at TechFest',
      description: 'Our team celebrating the innovation award win at TechFest 2023.',
      image: 'https://via.placeholder.com/300x250',
      category: 'event',
      featured: true
    },
    {
      title: 'Project Demo Screenshot',
      description: 'Dashboard view of the e-commerce platform project.',
      image: 'https://via.placeholder.com/300x250',
      category: 'project',
      featured: true
    },
    {
      title: 'Mentoring Session',
      description: 'Working with junior developers during mentoring program.',
      image: 'https://via.placeholder.com/300x250',
      category: 'activity',
      featured: false
    }
  ]
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Resume.deleteMany({}),
      Project.deleteMany({}),
      Achievement.deleteMany({}),
      Activity.deleteMany({}),
      Gallery.deleteMany({})
    ]);
    console.log('🗑️  Cleared existing data');

    // Create user
    const user = await User.create(sampleData.user);
    console.log('👤 User created:', user._id);

    // Create resume
    const resume = await Resume.create({
      ...sampleData.resume,
      userId: user._id
    });
    console.log('📄 Resume created:', resume._id);

    // Create projects
    const projects = await Project.insertMany(
      sampleData.projects.map(p => ({
        ...p,
        startDate: new Date('2020-01-01'),
        endDate: new Date()
      }))
    );
    console.log('🎯 Projects created:', projects.length);

    // Create achievements
    const achievements = await Achievement.insertMany(
      sampleData.achievements.map(a => ({
        ...a,
        userId: user._id
      }))
    );
    console.log('🏆 Achievements created:', achievements.length);

    // Create activities
    const activities = await Activity.insertMany(
      sampleData.activities.map(a => ({
        ...a,
        userId: user._id
      }))
    );
    console.log('🎪 Activities created:', activities.length);

    // Create gallery items
    const gallery = await Gallery.insertMany(
      sampleData.gallery.map(g => ({
        ...g,
        userId: user._id
      }))
    );
    console.log('📸 Gallery items created:', gallery.length);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 User ID:', user._id);
    console.log('💾 Save this ID to localStorage with key "userId" to see your data in the frontend');
    console.log('\nExample: localStorage.setItem("userId", "' + user._id + '")');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
