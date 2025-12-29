import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useMemo, useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import jds_4 from '../../assets/img/jds_4.jpg';
import mobile_view from '../../assets/img/mobile_view.jpg';
import { useScrollContext } from '../../context/ScrollContext';
import { shouldReduceAnimations } from '../../utils/performance';
import './Hero.css';

export default function Hero() {
  const ref = useRef(null);
  const { scrollToIndex } = useScrollContext();
  const reduceAnimations = shouldReduceAnimations();
  const [showSwipeAnimation, setShowSwipeAnimation] = useState(true);

  const handleExploreClick = () => {
    scrollToIndex(2);
  };

  // Hide swipe animation after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSwipeAnimation(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const container = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: reduceAnimations ? {} : {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }), [reduceAnimations]);

  return (
    <section ref={ref} className="hero-container">
      <motion.img
        className="hero-background hero-background-desktop"
        src={jds_4}
        alt="Hero Background"
        loading="eager"
        initial={reduceAnimations ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={reduceAnimations ? {} : { duration: 1.5, ease: 'easeOut' }}
        style={{ willChange: 'transform', transform: 'translateZ(0)' }}
      />
      <motion.img
        className="hero-background hero-background-mobile"
        src={mobile_view}
        alt="Hero Background Mobile"
        loading="eager"
        initial={reduceAnimations ? false : { scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={reduceAnimations ? {} : { duration: 1.5, ease: 'easeOut' }}
        style={{ willChange: 'transform', transform: 'translateZ(0)' }}
      />
      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="hero-title"
          initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceAnimations ? {} : { duration: 0.8, delay: 0.3 }}
        >
          A New Future
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceAnimations ? {} : { delay: 0.5, duration: 0.8 }}
        >
          Turning Data into Decisions. Insights into Impact
        </motion.p>

        {/* Swipe Animation - Shows for 5 seconds then disappears */}
        <AnimatePresence>
          {showSwipeAnimation && (
            <motion.div
              className="hero-swipe-indicator"
              initial={reduceAnimations ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={reduceAnimations ? {} : { delay: 1.2, duration: 0.8, exit: { duration: 0.5 } }}
            >
              <DotLottieReact
                src="https://lottie.host/5f9c0177-7ac8-4308-8083-a4695e014689/xhFinLsdHY.lottie"
                loop
                autoplay
                style={{ width: '80px', height: '80px' }}
              />
              <p className="swipe-text">Swipe to explore</p>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </section>
  );
}
