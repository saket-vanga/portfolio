import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

/**
 * Footer component with social media links and copyright
 * Features:
 * - Social media icons with hover effects
 * - Copyright information
 * - Responsive design
 * - Dark mode support
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Social media links - replace with your actual URLs
  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/saket-vanga',
      icon: Github,
    },
    {
      name: 'Email',
      href: 'mailto:Saketvangareddy@gmail.com',
      icon: Mail,
    },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} Saket Vanga. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Built with Next.js, React, and TailwindCSS
            </p>
          </div>

          {/* Social Media Links */}
          <div className="flex space-x-6">
            {socialLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                  aria-label={`Visit my ${link.name} profile`}
                >
                  <IconComponent className="h-6 w-6" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Additional Footer Content */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-500">
              Thank you for visiting my portfolio! Feel free to reach out if you'd like to collaborate.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
