import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import { useScrollContext } from '../../context/ScrollContext';
import './Footer.css';

const socialIcons = [
  { Icon: FaFacebook, label: 'Facebook', href: '#', color: '#1877F2' },
  { Icon: SiX, label: 'X', href: 'https://x.com/jubilant_studio', color: '#000000' },
  { Icon: FaInstagram, label: 'Instagram', href: '#', color: '#E4405F' },
  { Icon: FaLinkedin, label: 'LinkedIn', href: '#', color: '#0077B5' },
  { Icon: FaWhatsapp, label: 'WhatsApp', href: '#', color: '#25D366' },
];

const quickLinks = [
  { name: 'Home', sectionId: 'home', index: 0 },
  { name: 'Our Expertise', sectionId: 'expertise', index: 2 },
  { name: 'Contact', sectionId: 'contact', index: 3 },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { scrollToSection, scrollToIndex } = useScrollContext();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const handleLinkClick = (index) => {
    scrollToIndex(index);
  };

  return (
    <footer ref={ref} className="footer">
      <div className="footer-glow-orb" />
      
      <motion.div
        className="footer-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="footer-grid">
          <motion.div className="footer-column" variants={itemVariants}>
            <h5 className="footer-heading">Connect With Us</h5>
            <p className="footer-text">
              Follow us on social media for the latest updates and insights.
            </p>
            <div className="footer-social-container">
              {socialIcons.map(({ Icon, label, href, color }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target={href && href.startsWith('http') ? '_blank' : undefined}
                  rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="footer-social-icon"
                  style={{ color: color }}
                  whileHover={{
                    backgroundColor: color,
                    color: '#ffffff',
                    borderColor: color,
                    scale: 1.1,
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Icon size={24} aria-hidden={true} focusable={false} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div className="footer-column" variants={itemVariants}>
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-link-list">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.sectionId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <button
                    onClick={() => handleLinkClick(link.index)}
                    className="footer-link"
                  >
                    <motion.span
                      className="footer-link-content"
                      whileHover={{ color: '#F97316', x: 8 }}
                      transition={{ duration: 0.2 }}
                      style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                      <span className="footer-link-dot" />
                      {link.name}
                    </motion.span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="footer-column" variants={itemVariants}>
            <h5 className="footer-heading">Contact</h5>
            <ul className="footer-link-list">
              <li className="footer-contact-email">
                <motion.span
                  whileHover={{ color: '#F97316' }}
                  style={{ cursor: 'pointer' }}
                >
                  info@jubilantds.co.in
                </motion.span>
              </li>
              <li className="footer-contact-email">
                <motion.span
                  whileHover={{ color: '#F97316' }}
                  style={{ cursor: 'pointer' }}
                >
                  jubilantdatastudio@gmail.com
                </motion.span>
              </li>
            </ul>
            <motion.div
              className="footer-cta-box"
              whileHover={{
                border: '1px solid rgba(249, 115, 22, 0.3)',
                boxShadow: '0 8px 30px rgba(249, 115, 22, 0.12)',
              }}
            >
              <p className="footer-cta-text">
                Ready to transform your data into impact?
              </p>
              <motion.a
                href="mailto:Jubilantdatastudio@gmail.com"
                className="footer-cta-button"
                whileHover={{ x: 5 }}
                style={{ textDecoration: 'none' }}
              >
                Let's talk →
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p>© {new Date().getFullYear()} Jubilant Data Studio. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
