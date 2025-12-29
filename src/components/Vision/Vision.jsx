import { motion, useInView } from 'framer-motion';
import { useRef, useMemo, memo } from 'react';
import { colors } from '../../theme/colors';
import { useScrollContext } from '../../context/ScrollContext';
import './Vision.css';

const visionContent = [
  {
    title: "Socio-Economic & Demographic Intelligence",
    description:
      "We decode income patterns, consumption behavior, poverty dynamics, migration trends, and social mobility across urban and rural divides.",
  },
  {
    title: "Political & Governance Analytics",
    description:
      "We measure public sentiment, voting behavior, policy acceptance, and governance effectiveness using survey data and social media signals.",
  },
  {
    title: "Rural & Urban Development Analytics",
    description:
      "From agricultural productivity and rural electrification to urban housing affordability and smart-city readiness, we bridge the data gap.",
  },
  {
    title: "Finance & Economic Forecasting",
    description:
      "We deliver financial inclusion analysis, credit risk modeling in underserved markets, remittances impact assessments, and scenario planning.",
  },
  {
    title: "Health Insights",
    description:
      "Using national surveys and real-time outbreak data, we analyze disease burden, access disparities, maternal & child health, and nutrition.",
  },
  {
    title: "Entertainment & Sports Market Research",
    description:
      "We analyze audience preferences, content consumption trends, OTT dynamics, sports viewership, fan engagement, and sponsorship ROI.",
  },
];


const Card = memo(function Card({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const isEven = useMemo(() => index % 2 === 0, [index]);

  return (
    <motion.div
      ref={ref}
      className="expertise-card"
      initial={{ opacity: 0, x: isEven ? -40 : 40, y: 20 }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ 
        scale: 1.02,
        y: -3,
        boxShadow: `0 10px 40px ${colors.shadowLight}`,
        border: `1px solid ${colors.primary}`,
        transition: { duration: 0.2 }
      }}
      style={{ willChange: 'transform' }}
    >
      <motion.h3 
        className="expertise-card-title"
        initial={{ opacity: 0, y: 15 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        {item.title}
      </motion.h3>
      
      <motion.p 
        className="expertise-card-desc"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.4 }}
      >
        {item.description}
      </motion.p>

      <motion.div
        className="expertise-card-indicator"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
});

export default function Vision() {
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-50px' });
  const isFooterInView = useInView(footerRef, { once: true, margin: '-50px' });
  const { scrollToIndex, reduceAnimations } = useScrollContext() || { scrollToIndex: null, reduceAnimations: false };

  const handleContactClick = () => {
    scrollToIndex(4);
  };

  const memoizedVisionContent = useMemo(() => visionContent, []);

  return (
    <div className="vision-section">
      <div className="vision-container">
        <motion.div 
          ref={headerRef}
          className="vision-header"
          initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={reduceAnimations ? {} : { duration: 0.7 }}
        >
          <motion.div
            className="vision-header-line"
            initial={reduceAnimations ? false : { width: 0 }}
            animate={isHeaderInView ? { width: '50px' } : {}}
            transition={reduceAnimations ? {} : { duration: 0.5, delay: 0.2 }}
          />
          <h2 className="vision-title">What We Do</h2>
          <p className="vision-subtitle">
            We transform complex multi-dimensional data into actionable, high-impact strategies 
            for governments, corporations, NGOs, and development organizations.
          </p>
        </motion.div>

        <div className="expertise-grid">
          {memoizedVisionContent.map((item, index) => (
            <Card key={`${item.title}-${index}`} item={item} index={index} reduceAnimations={reduceAnimations} />
          ))}
        </div>

        <motion.div
          ref={footerRef}
          className="vision-footer"
          initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
          animate={isFooterInView ? { opacity: 1, y: 0 } : {}}
          transition={reduceAnimations ? {} : { duration: 0.7 }}
        >
          <p className="vision-footer-text">
            <strong>Our approach:</strong> Multi-source data integration • 
            Advanced econometrics & ML • Storytelling that converts insights into decisions
          </p>
          
          <motion.button
            onClick={handleContactClick}
            className="vision-contact-btn"
            whileHover={reduceAnimations ? {} : { 
              scale: 1.05, 
              boxShadow: '0 15px 50px rgba(249, 115, 22, 0.5)' 
            }}
            whileTap={reduceAnimations ? {} : { scale: 0.98 }}
            style={{ willChange: 'transform' }}
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </div>

    </div>
  );
}
