'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

/**
 * About section component with personal information and interests
 * Features:
 * - Profile picture with hover effects
 * - Animated text content
 * - Skills/interests grid
 * - Responsive layout
 */
export default function About() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  // Personal interests/skills - customize these
  const interests = [
    { name: 'Web Development', icon: '🌐' },
    { name: 'Interactive Games', icon: '🎮' },
    { name: 'Formula 1', icon: '🏎️' },
    { name: 'Home Automation', icon: '🏠' },
    { name: 'Problem Solving', icon: '🧩' },
    { name: 'Tech Trends', icon: '⚡' },
  ];

  return (
    <section 
      id="about" 
      className="py-20 bg-white dark:bg-gray-900 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Picture */}
            <motion.div 
              variants={itemVariants}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative">
                  <Image
                    src="/profile-picture.svg"
                    alt="Profile Picture"
                    width={400}
                    height={400}
                    className="rounded-full shadow-2xl group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Hi, I&apos;m Saket Vanga! 👋
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  I&apos;m a passionate developer who loves building interactive and practical websites. 
                  I enjoy experimenting with new ideas, solving problems through code, and creating 
                  projects that not only work well but also look and feel great.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  My journey in tech is driven by curiosity, and I&apos;m always looking for ways to 
                  sharpen my skills while keeping up with the latest trends in web development. 
                  Beyond coding, I enjoy following Formula 1, diving into home automation, and 
                  exploring how everyday life can be made smarter with technology.
                </p>
              </div>

            </motion.div>
          </div>

          {/* Interests/Skills Grid */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              What I Love Working With
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300"
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {interest.icon}
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {interest.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
