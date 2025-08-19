'use client';

import { FC, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Badge from '@/components/ui/Badge';
import LevelProgressBar from '@/components/gamification/LevelProgressBar';
import { User } from '@/lib/types';
import { cn } from '@/lib/utils';

interface HeaderProps {
  user?: User | null;
}

const Header: FC<HeaderProps> = ({ user }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { href: '/builder', label: 'Builder', icon: 'ChefHat' },
    { href: '/gallery', label: 'Gallery', icon: 'Grid3x3' },
    { href: '/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
    { href: '/learn', label: 'Learn', icon: 'GraduationCap' }
  ];
  
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#E63946] to-[#F4A261] rounded-full flex items-center justify-center">
              <span className="text-white text-2xl">🍜</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#2D2A27]">Ramen Builder</h1>
              <p className="text-xs text-gray-500">Craft Your Ultimate Bowl</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:text-[#E63946] hover:bg-[#FFF5F5] transition-all"
              >
                <Icon name={item.icon as any} size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
          
          {/* User Stats */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                <LevelProgressBar
                  currentLevel={user.level}
                  currentXP={user.xp % 150}
                  requiredXP={150}
                />
                <div className="flex items-center gap-2">
                  <Badge type="rank" size="sm">
                    Level {user.level}
                  </Badge>
                  <Badge type="points" size="sm">
                    {user.totalPoints} pts
                  </Badge>
                </div>
              </>
            ) : (
              <Button variant="primary" size="sm">
                Get Started
              </Button>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <nav className="container mx-auto px-4 py-4">
              <div className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:text-[#E63946] hover:bg-[#FFF5F5] transition-all"
                  >
                    <Icon name={item.icon as any} size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                ))}
              </div>
              
              {/* Mobile User Stats */}
              {user && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <LevelProgressBar
                    currentLevel={user.level}
                    currentXP={user.xp % 150}
                    requiredXP={150}
                  />
                  <div className="flex items-center gap-2 mt-3">
                    <Badge type="rank" size="sm">
                      Level {user.level}
                    </Badge>
                    <Badge type="points" size="sm">
                      {user.totalPoints} pts
                    </Badge>
                  </div>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;