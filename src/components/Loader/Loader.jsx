import { motion, AnimatePresence } from 'framer-motion';
import './Loader.css';
import logo2 from '../../assets/img/logo2.png';

const loaderContainerStyles = {
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fc 50%, #f0f2f8 100%)',
  overflow: 'hidden',
};

export default function Loader() {
  return (
    <AnimatePresence>
      <motion.div
        style={loaderContainerStyles}
        initial={{ opacity: 1 }}
        exit={{
          opacity: 0,
          scale: 1.1,
          filter: 'blur(10px)'
        }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <motion.img
          src={logo2}
          alt="Logo"
          style={{
            width: '80px',
            height: '80px',
            marginBottom: '20px',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        <div className="loader-dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
        <motion.span
          style={{
            color: '#1a1a2e',
            fontSize: '1.2rem',
            fontWeight: '300',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginTop: '20px',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Loading
        </motion.span>
      </motion.div>
    </AnimatePresence>
  );
}
