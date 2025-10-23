import React from 'react'
import { Link } from 'react-router-dom'
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa'

const footerLinks = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Transactions', href: '/transactions' },
  { name: 'Budgets', href: '/budgets' },
  { name: 'Reports', href: '/reports' },
  { name: 'Settings', href: '/settings' },
]

const socialLinks = [
  { name: 'GitHub', icon: <FaGithub className="h-5 w-5" />, href: 'https://github.com/yourusername' },
  { name: 'Twitter', icon: <FaTwitter className="h-5 w-5" />, href: 'https://twitter.com/yourusername' },
  { name: 'LinkedIn', icon: <FaLinkedin className="h-5 w-5" />, href: 'https://linkedin.com/in/yourusername' },
]

export default function Footer() {
  return (
    <footer className=" text-gray-200">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col items-center md:items-start mb-4 md:mb-0">
            <h2 className="text-xl font-bold text-white">Expense Tracker</h2>
            <p className="text-sm mt-1">Take control of your finances</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 mb-4 md:mb-0">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex space-x-4">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="sr-only">{item.name}</span>
                {item.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Expense Tracker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}