import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/img/logo2.png';
import { colors } from '../../theme/colors';
import { useScrollContext } from '../../context/ScrollContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollToSection, scrollToIndex, currentSection } = useScrollContext();

  const navLinks = useMemo(() => [
    { name: 'Home', id: 'home', index: 0 },
    { name: 'About Us', id: 'about', index: 1 },
    { name: 'Our Expertise', id: 'expertise', index: 2 },
    { name: 'Our Project', id: 'project', index: 3 },
    { name: 'Contact Us', id: 'contact', index: 4 },
  ], []);

  useEffect(() => {
    setScrolled(currentSection > 0);
  }, [currentSection]);


  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const handleNavClick = useCallback((index) => {
    scrollToIndex(index);
    closeMobileMenu();
  }, [scrollToIndex, closeMobileMenu]);

  const handleLogoClick = useCallback(() => {
    scrollToIndex(0);
  }, [scrollToIndex]);

  const isHome = currentSection === 0 && !scrolled;
  const navbarClasses = `navbar ${scrolled ? 'scrolled' : ''}`;
  const brandTextClasses = `navbar-brand-text ${scrolled || currentSection !== 0 ? 'scrolled not-home' : ''}`;

  return (
    <>
      <motion.nav
        className={navbarClasses}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="navbar-container">
          <div className="navbar-logo-container" onClick={handleLogoClick}>
            <motion.img
              src={logo}
              alt="Logo"
              className="navbar-logo"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <motion.span 
              className={brandTextClasses}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Jubilant Data Studio
            </motion.span>
          </div>

          <div className="navbar-desktop-nav">
            {navLinks.map((link, idx) => {
              const linkClasses = `navbar-link ${scrolled || currentSection !== 0 ? 'scrolled not-home' : ''} ${currentSection === link.index ? 'active' : ''}`;
              return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx + 0.3 }}
              >
                <button
                  onClick={() => handleNavClick(link.index)}
                    className={linkClasses}
                >
                  <motion.span
                    whileHover={{ color: colors.primary }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.span>
                  {currentSection === link.index && (
                    <motion.div
                      layoutId="activeIndicator"
                        className="navbar-link-indicator"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              </motion.div>
              );
            })}
          </div>

          <motion.button
            className="navbar-hamburger"
            onClick={toggleMobileMenu}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              className={`navbar-hamburger-line ${scrolled || currentSection !== 0 ? 'scrolled not-home' : ''}`}
              animate={{
                rotate: mobileMenuOpen ? 45 : 0,
                y: mobileMenuOpen ? 7 : 0,
                background: mobileMenuOpen ? '#1a1a2e' : undefined,
              }}
            />
            <motion.span
              className={`navbar-hamburger-line ${scrolled || currentSection !== 0 ? 'scrolled not-home' : ''}`}
              animate={{ 
                opacity: mobileMenuOpen ? 0 : 1,
                background: mobileMenuOpen ? '#1a1a2e' : undefined,
              }}
            />
            <motion.span
              className={`navbar-hamburger-line ${scrolled || currentSection !== 0 ? 'scrolled not-home' : ''}`}
              animate={{
                rotate: mobileMenuOpen ? -45 : 0,
                y: mobileMenuOpen ? -7 : 0,
                background: mobileMenuOpen ? '#1a1a2e' : undefined,
              }}
            />
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="navbar-mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  className="navbar-mobile-link"
                  onClick={() => handleNavClick(link.index)}
                >
                  <motion.span
                    whileHover={{ 
                      color: colors.primary,
                      x: 10 
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.name}
                  </motion.span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
