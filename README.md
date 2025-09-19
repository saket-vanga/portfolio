# Personal Portfolio Website

A modern, responsive portfolio website built with Next.js, React, TypeScript, and TailwindCSS. Features a clean, minimal design with dark/light mode toggle, smooth scrolling navigation, and fully responsive layout.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15, React 18, TypeScript, TailwindCSS
- **Responsive Design**: Mobile-first approach with beautiful layouts on all devices
- **Dark/Light Mode**: Toggle between themes with persistent preference storage
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **SEO Optimized**: Meta tags, Open Graph, and semantic HTML structure
- **Accessibility**: ARIA labels, keyboard navigation, and focus management
- **Performance**: Optimized images, lazy loading, and efficient bundle size

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and TailwindCSS configuration
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── Navigation.tsx       # Sticky navigation with mobile menu
│   ├── Hero.tsx            # Hero section with animated introduction
│   ├── About.tsx           # About section with bio and interests
│   ├── Projects.tsx        # Projects showcase with grid layout
│   ├── Skills.tsx          # Skills section with animated progress bars
│   ├── Contact.tsx         # Contact form and information
│   └── Footer.tsx          # Footer with social links
└── public/
    ├── profile-picture.svg  # Profile picture placeholder
    └── project-*.svg       # Project image placeholders
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
```bash
npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization Guide

### 1. Personal Information

Update the following files with your personal information:

**Navigation.tsx** (Line 25):
```typescript
const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  // ... add more sections as needed
];
```

**Hero.tsx** (Lines 45-50):
```typescript
<h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Your Name
  </span>
</h1>
```

**About.tsx** (Lines 95-100):
```typescript
<h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
  Hi, I'm Your Name! 👋
</h3>
```

### 2. Profile Picture

Replace `/public/profile-picture.svg` with your actual profile picture:
- Recommended size: 400x400px
- Supported formats: JPG, PNG, WebP, SVG
- Update the path in `About.tsx` if using a different filename

### 3. Projects

Update the projects array in **Projects.tsx** (Lines 17-77):

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description...',
    image: '/your-project-image.svg',
    technologies: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/yourusername/project',
    liveUrl: 'https://your-project-demo.com',
    featured: true, // true for featured projects
  },
  // ... add more projects
];
```

### 4. Skills

Update the skills in **Skills.tsx** (Lines 15-80):

```typescript
const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React', level: 95, icon: '⚛️' },
      { name: 'Next.js', level: 90, icon: '▲' },
      // ... add more skills
    ],
  },
  // ... add more categories
];
```

### 5. Contact Information

Update contact details in **Contact.tsx** (Lines 25-40):

```typescript
const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
  },
  // ... add more contact methods
];
```

### 6. Social Media Links

Update social links in **Footer.tsx** (Lines 15-30):

```typescript
const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/yourusername',
    icon: Github,
  },
  // ... add more social links
];
```

### 7. SEO and Metadata

Update metadata in **layout.tsx** (Lines 10-19):

```typescript
export const metadata: Metadata = {
  title: "Your Name - Portfolio",
  description: "Your professional description...",
  keywords: ["portfolio", "developer", "your-skills"],
  authors: [{ name: "Your Name" }],
  // ... add more metadata
};
```

## 🎨 Styling Customization

### Colors

The portfolio uses a blue and purple color scheme. To change colors:

1. **Primary Colors**: Update TailwindCSS classes throughout components
2. **Gradients**: Modify gradient classes in Hero and other sections
3. **Theme Colors**: Update CSS variables in `globals.css`

### Fonts

The portfolio uses Inter font. To change fonts:

1. Update font import in `layout.tsx`
2. Modify font classes in `globals.css`
3. Update TailwindCSS configuration if needed

### Layout

- **Sections**: Each section is in its own component for easy modification
- **Spacing**: Adjust padding and margins using TailwindCSS classes
- **Grid Layouts**: Modify grid classes for different layouts

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy the `out` folder** to your hosting platform

## 📝 Additional Features

### Contact Form

The contact form is currently set up for demonstration. To make it functional:

1. Set up a backend API endpoint
2. Update the form submission logic in `Contact.tsx`
3. Add environment variables for API keys

### Analytics

Add Google Analytics or other tracking:

1. Install analytics package
2. Add tracking code to `layout.tsx`
3. Configure tracking events

### Blog Integration

To add a blog section:

1. Create blog pages in `app/blog/`
2. Add blog navigation to `Navigation.tsx`
3. Create blog post components

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide React](https://lucide.dev/) - Icon library