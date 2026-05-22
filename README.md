# 📚 Tutoring Dashboard

An interactive web-based study management system designed for secondary school students and tutors. Track progress, organize study materials, manage sessions, and prepare for exams all in one place.

![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/react-18.2.0-61dafb)

## ✨ Features

- **📊 Dashboard Overview** - Quick stats on sessions, improvements, and upcoming exams
- **📖 Study Materials** - Organize materials by subject (Math, English, Science, History)
- **📝 Session Notes** - Log and track every tutoring session with detailed observations
- **📈 Progress Tracking** - Visual progress bars showing improvement in different areas
- **📅 Exam Preparation** - Countdown timers and exam-specific preparation materials
- **🎬 Video Integration** - Quick links to Google Meet, WhatsApp, and FaceTime
- **📱 Mobile Responsive** - Works perfectly on phones, tablets, and desktops
- **🎨 Beautiful UI** - Modern, clean interface with smooth animations

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/tutoring-dashboard.git
cd tutoring-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📦 Project Structure

```
tutoring-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx              # Main dashboard component
│   ├── index.jsx            # React entry point
│   └── index.css            # Styles
├── package.json
├── .gitignore
└── README.md
```

## 🎯 Usage

### Overview Tab
- View session statistics
- Check improvement areas
- See upcoming exams
- Quick video meeting access

### Study Materials
- Navigate through subjects
- Access organized study resources
- Link to Google Drive folders

### Session Notes
- Create new session entries
- Track date, subject, topic, and observations
- Edit or delete notes
- Build a comprehensive history

### Progress Tracker
- Visual progress indicators
- Track multiple improvement areas
- Monitor status (Improved/In Progress/Needs Work)
- Update progress percentage

### Exam Schedule
- View upcoming exams
- Days remaining countdown
- Exam date and time information
- Quick access to prep materials

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode.

### `npm run build`
Builds the app for production.

### `npm run deploy`
Deploys to GitHub Pages (requires gh-pages setup).

## 🔧 Customization

### Edit Dashboard Title and Content
Open `src/App.jsx` and modify:
```jsx
<h1 className="text-3xl font-bold mb-1">📚 Study Dashboard</h1>
<p className="text-indigo-100">Your Nephew's Name - Secondary School</p>
```

### Add Your Subjects
Modify the subjects array:
```jsx
{['Mathematics', 'English', 'Science', 'History', 'Your Subject'].map(...)}
```

### Update Exam Dates
Edit the `upcomingExams` state:
```jsx
const upcomingExams = [
  { subject: 'Your Subject', date: 'Your Date', daysLeft: 0 },
];
```

## 🚀 Deployment

### Deploy to GitHub Pages

1. **Update package.json homepage**
```json
"homepage": "https://yourusername.github.io/tutoring-dashboard"
```

2. **Install gh-pages**
```bash
npm install gh-pages --save-dev
```

3. **Deploy**
```bash
npm run deploy
```

Your app will be live at `https://yourusername.github.io/tutoring-dashboard`

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
2. **Go to https://vercel.com**
3. **Import repository**
4. **Vercel will auto-deploy on every push**

## 📱 Mobile Optimization

The dashboard is fully responsive and mobile-friendly:
- Touch-friendly buttons
- Optimized for small screens
- Smooth scrolling
- Fast loading

### Add to Home Screen
**iOS (Safari):**
1. Tap Share
2. Select "Add to Home Screen"

**Android (Chrome):**
1. Tap Menu
2. Select "Install app"

## 🎨 Customizing Styles

This project uses Tailwind CSS. To modify colors and styles:

1. Edit `src/index.css`
2. Modify Tailwind utility classes in components
3. Add custom CSS classes as needed

## 📊 Data Management

Currently, the dashboard stores data in React state (browser memory). For persistent data storage, you can integrate:

- **Firebase** - Real-time database
- **MongoDB** - Cloud database
- **Supabase** - PostgreSQL alternative
- **Google Sheets API** - Spreadsheet backend

## 🔐 Privacy & Security

- No data is sent to external servers by default
- All data is stored locally in browser
- For cloud storage, use secure authentication
- Never store sensitive information in code

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npm start -- --port 3001
```

### Dependencies installation fails
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
npm run build -- --stats
```

## 🤝 Contributing

Contributions are welcome! Here's how to help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 Roadmap

- [ ] Data persistence with Firebase
- [ ] User authentication
- [ ] Parent portal for progress reports
- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] Calendar integration
- [ ] Video recording within app
- [ ] PDF annotation tools
- [ ] AI-powered progress suggestions
- [ ] Dark mode

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Credits

- Built with [React](https://reactjs.org/)
- UI Icons by [Lucide React](https://lucide.dev/)
- Styles with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support, questions, or feedback:
- Open an issue on GitHub
- Email: your.email@example.com
- Submit a pull request

## 🎓 Educational Purpose

This dashboard is designed to help students and tutors:
- Organize study materials effectively
- Track learning progress
- Prepare for exams systematically
- Improve communication during tutoring sessions
- Build better study habits

---

**Happy Learning! 📚✨**

Made with ❤️ for students everywhere
