import { FC } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';

const Footer: FC = () => {
  const links = {
    explore: [
      { href: '/builder', label: 'Build Ramen' },
      { href: '/gallery', label: 'Browse Gallery' },
      { href: '/leaderboard', label: 'Leaderboard' },
      { href: '/learn', label: 'Learn About Ramen' }
    ],
    info: [
      { href: '/about', label: 'About' },
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/contact', label: 'Contact' }
    ]
  };
  
  return (
    <footer className="bg-[#2D2A27] text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#E63946] to-[#F4A261] rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🍜</span>
              </div>
              <h3 className="text-xl font-bold">Ramen Builder Game</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Where ancient ramen tradition meets unbridled creativity. Learn, build, share, and compete!
            </p>
            <p className="text-[#F4A261] font-semibold">Slurp Responsibly</p>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-[#F4A261]">Explore</h4>
            <ul className="space-y-2">
              {links.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-[#F4A261]">Info</h4>
            <ul className="space-y-2">
              {links.info.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2025 Ramen Builder Game. Built with love and MSG.
            </p>
            <p className="text-xs text-gray-500 text-center">
              We're not responsible for any actual attempts to put ice cream in real ramen. But if you do, send pics.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;