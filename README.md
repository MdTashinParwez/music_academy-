# 🎵 MUSIC ACADEMY
**Master Music. Own Your Stage.**

A Modern Full-Stack Music Learning Platform with interactive courses, upcoming webinars, and expert instructors guiding your musical journey.

### Tech Stack
![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Latest-0055FF?style=for-the-badge&logo=framer)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel)

## 🌐 Live Demo

🔗 **Live Website:** [https://music-academy-blush.vercel.app/](https://music-academy-blush.vercel.app/)



<img width="1883" height="863" alt="image" src="https://github.com/user-attachments/assets/9898b0a4-2bfb-4f20-8e69-6baa01420b9e" />



---

## 📋 Project Overview

**Music Academy** is a premium platform designed to help aspiring musicians unlock their potential through:
- Expert-led music courses
- Live interactive webinars
- Experienced instructor profiles
- Student testimonials and success stories
- Responsive design for seamless learning across devices

### Project Type
Full-Stack Web Application (Frontend-focused)

### Technology Stack
- **Framework:** Next.js 15.5.4
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **UI Components:** Custom animations & effects
- **Icons:** Lucide React & React Icons
- **Deployment:** Vercel

---

## 🎯 Project Objectives

### 1. **Course Discovery**
Allow users to browse and explore featured music courses with detailed information.

### 2. **Webinar Management**
Display upcoming webinars with easy registration and event details.

### 3. **Instructor Showcase**
Highlight expert instructors and their qualifications.

### 4. **Responsive Design**
Optimal UI experience across desktop, tablet, and mobile devices.

### 5. **Modern User Experience**
Smooth animations, gradients, and interactive components for engagement.

---

## 📁 Project Structure

```
music_academy/
├── public/                          (Static Assets)
│   └── images/
│       └── courses/                (Course Images)
│
├── src/
│   ├── app/                        (Next.js App Directory)
│   │   ├── layout.tsx              (Root Layout)
│   │   ├── page.tsx                (Home Page)
│   │   ├── globals.css             (Global Styles)
│   │   ├── about/
│   │   │   └── page.tsx            (About Page)
│   │   ├── contact/
│   │   │   └── page.tsx            (Contact Page)
│   │   ├── courses/
│   │   │   └── page.tsx            (Courses Page)
│   │   └── webinar/
│   │       └── page.tsx            (Webinars Page)
│   │
│   ├── components/                 (React Components)
│   │   ├── Navbar.tsx              (Navigation Bar)
│   │   ├── Footer.tsx              (Footer)
│   │   ├── HeroSection.tsx          (Hero Banner)
│   │   ├── FeaturedCourses.tsx      (Course Showcase)
│   │   ├── Instructors.tsx          (Instructor Profiles)
│   │   ├── TestimonialCards.tsx     (Student Reviews)
│   │   ├── UpcomingWebinars.tsx     (Webinar Events)
│   │   ├── WhyChooseUs.tsx          (USP Section)
│   │   └── ui/                     (Reusable UI Components)
│   │       ├── 3d-card.tsx
│   │       ├── animated-tooltip.tsx
│   │       ├── background-beams.tsx
│   │       ├── background-gradient.tsx
│   │       ├── card-hover-effect.tsx
│   │       ├── hover-border-gradient.tsx
│   │       ├── infinite-moving-cards.tsx
│   │       ├── moving-border.tsx
│   │       ├── Spotlight.tsx
│   │       ├── sticky-scroll-reveal.tsx
│   │       └── wavy-background.tsx
│   │
│   ├── data/                       (Static Data)
│   │   └── music_courses.json      (Course Data)
│   │
│   └── lib/
│       └── utils.ts                (Utility Functions)
│
├── next.config.ts                  (Next.js Config)
├── tsconfig.json                   (TypeScript Config)
├── tailwind.config.ts              (Tailwind Config)
├── eslint.config.mjs               (ESLint Config)
├── postcss.config.mjs              (PostCSS Config)
├── package.json
└── README.md
```

---

## ✨ Key Features

### 🎓 Course Management
- Featured music courses with detailed descriptions
- Course categories (Guitar, Piano, Vocals, etc.)
- Interactive course cards with hover effects

### 🎤 Webinar System
- Upcoming webinar events
- Event details with dates and times
- Easy registration interface

### 👨‍🏫 Instructor Directory
- Expert instructor profiles
- Qualifications and experience
- Professional instructor showcase

### 💬 Testimonials
- Student success stories
- Rating and feedback system
- Social proof for credibility

### 🎨 UI/UX Features
- Modern dark theme design
- Gradient overlays and animations
- Smooth page transitions
- 3D card effects
- Responsive mobile layout
- Loading animations
- Spotlight effects
- Sticky scroll reveals

### 📱 Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface

---

## 🖥️ How To Run Project

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd music_academy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   
   The application will start at `http://localhost:3000`

### Production Build

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

### ESLint Validation
```bash
npm run lint
```

---

## 🚀 Deployment

The project is deployed on **Vercel** for seamless hosting and continuous deployment:

1. Push code to GitHub
2. Connect repository to Vercel
3. Automatic builds and deployments on every push
4. Live at: [https://music-academy-blush.vercel.app/](https://music-academy-blush.vercel.app/)

---

## 🎨 Design Highlights

### Typography & Spacing
- Professional serif fonts for headings
- Clean sans-serif for body text
- Consistent spacing and hierarchy

### Color Scheme
- Dark background (#000000)
- Cyan/Teal accents (#00D4FF)
- White text (#FFFFFF)
- Gradient overlays for depth

### Animations
- Framer Motion for smooth transitions
- Hover effects on interactive elements
- Fade-in animations on scroll
- Parallax effects

---

## 📚 Pages Overview

| Page | Purpose |
|------|---------|
| **Home** | Hero section with featured courses and CTAs |
| **About** | Company information and mission |
| **Courses** | Complete course catalog |
| **Webinars** | Upcoming events and registration |
| **Contact** | Contact form and support information |

---

## 🔧 Tech Stack Details

### Frontend
- **Next.js 15.5.4** - React framework for production
- **React 19.1.0** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling

### Animations & Effects
- **Framer Motion** - Advanced animations
- **Simplex Noise** - Procedural noise for effects
- **Custom CSS Animations** - Tailored animations

### Icons & UI
- **Lucide React** - Modern icon library
- **React Icons** - Additional icon sets
- **Custom Components** - Reusable UI elements

---

## 🛡️ Best Practices

- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ ESLint for code quality
- ✅ Responsive design principles
- ✅ SEO-friendly Next.js setup
- ✅ Optimized images and assets
- ✅ Clean code organization
- ✅ Reusable components

---

## 🚀 Future Enhancements

- 📧 Email subscription for course updates
- 🔐 User authentication system
- 💳 Payment integration for course enrollment
- 📊 Student dashboard and progress tracking
- 🎥 Video lesson integration
- ⭐ Rating and review system
- 🔔 Push notifications for webinars
- 📱 Mobile app version
- 🌍 Multi-language support
- 📈 Analytics dashboard

---

## 📝 Contributing

Contributions are welcome! Feel free to:
- Fork the repository
- Create a feature branch
- Submit pull requests
- Report issues

---

## 📄 License

This project is open source and available under the MIT License.

---


## 📞 Support & Contact

- **Website:** [https://music-academy-blush.vercel.app/](https://music-academy-blush.vercel.app/)
- **Issues:** Report via GitHub issues

---

**Master Music. Own Your Stage.** 🎵
