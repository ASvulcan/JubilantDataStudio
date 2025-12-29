import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const sectionStyles = {
  padding: '170px 32px 110px 32px',
  background: '#ffffff',
  position: 'relative',
  overflowY: 'auto',
  overflowX: 'hidden',
  minHeight: '100vh',
  height: 'auto',
  boxSizing: 'border-box',
  WebkitOverflowScrolling: 'touch',
};

const containerStyles = {
  maxWidth: '1480px',
  margin: '0 auto',
  position: 'relative',
  zIndex: 1,
  padding: '0 24px',
};

const decorativeStyles = {
  position: 'absolute',
  width: '600px',
  height: '600px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(249, 115, 22, 0.06) 0%, transparent 70%)',
  top: '-200px',
  right: '-200px',
  pointerEvents: 'none',
};

const labelStyles = {
  fontSize: '0.9rem',
  fontWeight: '500',
  color: '#F97316',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  marginBottom: '25px',
  display: 'block',
};

const titleStyles = {
  fontSize: 'var(--font-h2)',
  fontWeight: '700',
  color: '#1a1a2e',
  marginBottom: '40px',
  letterSpacing: '-0.02em',
  lineHeight: '1.2',
};

const textStyles = {
  fontSize: 'var(--font-body)',
  color: 'rgba(26, 26, 46, 0.75)',
  lineHeight: 'var(--line-loose)',
  marginBottom: '25px',
};

const highlightBoxStyles = {
  background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.08) 0%, rgba(255, 107, 53, 0.08) 100%)',
  borderLeft: '4px solid #F97316',
  padding: '25px 30px',
  borderRadius: '0 12px 12px 0',
  marginTop: '40px',
};

const highlightTextStyles = {
  color: 'rgba(26, 26, 46, 0.9)',
  fontSize: 'var(--font-body)',
  fontWeight: '500',
  fontStyle: 'italic',
  margin: 0,
  lineHeight: 'var(--line-loose)',
};

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const paragraphs = [
    "In a world drowning in data but starving for clarity, we turn numbers into power since 2015. Jubilant Data Studio is a leading data research and strategy firm specializing in high-impact, result-oriented outcomes.",
    "We blend rigorous data science, relentless data crunching, advanced analytics, and deep on-ground insights to produce data that doesn't just inform—it decides. We go beyond surface-level reports. Our work is granular, evidence-driven, and built for action.",
    "We empower campaigns and advocacy organizations with insights that are accurate, unbiased, and immediately deployable. Whether it's identifying swing pockets, prioritizing resource allocation, crafting resonant messaging, or designing micro-targeted interventions, our deliverables are engineered to move the needle—realistically and measurably.",
    "Discretion is our foundation. Results are our reputation. Over the years, we have quietly powered some of the most strategic and successful political operations across India, helping clients convert data into results, insights into influence, and analysis into realistic data.",
  ];

  const coreTeam = [
    { name: "Narayan Garud", role: "Director" },
    { name: "Anand Yadav", role: "Advisor" },
    { name: "Sanjeev Singh", role: "Advisor" },
  ];

  return (
    <div ref={ref} style={sectionStyles} className="about-section">
      <div style={decorativeStyles} />

      <motion.div
        style={containerStyles}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.span
          style={labelStyles}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Our Story
        </motion.span>

        <motion.h2
          style={titleStyles}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          About Us
        </motion.h2>

        <motion.div
          style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, #F97316, #FF6B35)',
            marginBottom: '40px',
            borderRadius: '2px',
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: '60px' } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        <div className="core-team-section" style={{ display: "flex", gap: "50px", alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ flex: "1", minWidth: "280px" }}>
            {paragraphs.map((text, index) => (
              <motion.p
                key={index}
                style={textStyles}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                {text}
              </motion.p>
            ))}

            <motion.div
              className="highlight-box"
              style={highlightBoxStyles}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              whileHover={{
                background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.12) 0%, rgba(255, 107, 53, 0.12) 100%)',
                x: 10,
              }}
            >
              <p style={highlightTextStyles}>
                "At Jubilant Data Studio, we don't chase trends. We uncover truths.
                Turning Data into Decisions. Insights into Impact."
              </p>
            </motion.div>
          </div>

          <motion.div
            className="core-team-container"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ flex: "0 0 auto", minWidth: "220px", maxWidth: "280px" }}
          >
            <motion.h3
              className="core-team-title"
              style={{
                fontSize: "var(--font-h3)",
                fontWeight: "700",
                color: "#1a1a2e",
                marginBottom: "30px",
                letterSpacing: "-0.01em",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Core Team
            </motion.h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {coreTeam.map((person, i) => (
                <motion.div
                  key={i}
                  className="core-team-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 + i * 0.15 }}
                  style={{
                    padding: "20px 24px",
                    borderRadius: "12px",
                    background:
                      "linear-gradient(135deg, rgba(249, 115, 22, 0.06), rgba(255, 107, 53, 0.06))",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span className="core-team-name" style={{ fontWeight: 600, fontSize: "1rem", color: "#1a1a2e" }}>
                    {person.name}
                  </span>
                  <span className="core-team-role" style={{ fontSize: "var(--font-body-sm)", color: "rgba(26,26,46,0.65)" }}>
                    {person.role}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        .about-section {
          scrollbar-width: thin;
          scrollbar-color: rgba(249, 115, 22, 0.3) transparent;
        }
        .about-section::-webkit-scrollbar {
          width: 6px;
        }
        .about-section::-webkit-scrollbar-track {
          background: transparent;
        }
        .about-section::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #F97316, #FF6B35);
          border-radius: 3px;
        }
        @media (max-width: 1024px) {
          .about-section {
            padding: 130px 18px 70px 18px !important;
          }
          .core-team-section {
            gap: 40px !important;
          }
        }
        @media (max-width: 900px) {
          .core-team-section {
            flex-direction: column !important;
            gap: 35px !important;
          }
          .core-team-container {
            width: 100% !important;
            max-width: 100% !important;
            min-width: 100% !important;
          }
        }
        @media (max-width: 768px) {
          .about-section {
            padding: 120px 16px 60px 16px !important;
          }
          .core-team-section {
            flex-direction: column !important;
            gap: 30px !important;
          }
          .core-team-container {
            width: 100% !important;
            max-width: 100% !important;
            min-width: 100% !important;
          }
          .core-team-card {
            padding: 16px 18px !important;
          }
          .core-team-name {
            font-size: 0.95rem !important;
          }
          .core-team-role {
            font-size: 0.85rem !important;
          }
          .core-team-title {
            font-size: 1.2rem !important;
            margin-bottom: 20px !important;
          }
          .highlight-box {
            padding: 18px 20px !important;
            margin-top: 25px !important;
          }
        }
        @media (max-width: 480px) {
          .about-section {
            padding: 110px 12px 50px 12px !important;
          }
          .core-team-section {
            gap: 25px !important;
          }
          .core-team-card {
            padding: 14px 16px !important;
          }
          .highlight-box {
            padding: 15px 18px !important;
          }
        }
        @media (min-width: 1440px) {
          .about-section {
            padding: 190px 56px 120px 56px !important;
          }
          .core-team-section {
            gap: 70px !important;
          }
          .core-team-container {
            min-width: 280px !important;
          }
          .highlight-box {
            padding: 32px 40px !important;
          }
          .core-team-card {
            padding: 24px 30px !important;
          }
        }
        @media (min-width: 1680px) {
          .core-team-section {
            gap: 80px !important;
          }
        }
      `}</style>
    </div>
  );
}
