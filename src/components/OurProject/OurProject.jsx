import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, memo, useState, useEffect, useCallback } from 'react';
import { GiVote, GiChart } from 'react-icons/gi';
import { colors, gradients } from '../../theme/colors';
import { useScrollContext } from '../../context/ScrollContext';
import './OurProject.css';

// ============================================================
// PROJECT DATA
// ============================================================
const projectsData = [
  {
    id: 'nagar-parishad-2025',
    icon: <GiVote />,
    label: 'Nagar Parishad & Panchayat',
    year: '2025',
    title: 'Maharashtra Municipal Council- Nagar Panchayat Election 2025',
    subtitle: 'JDS Exit Poll Analysis & Results',
    description:
      'The Maharashtra Municipal Council (Nagar Parishad) and Town Council (Nagar Panchayat) elections 2025 covered a total of 246 Nagar Parishads and 42 Nagar Panchayats (288 local bodies overall). Polling occurred in two phases on December 2 and December 20, 2025, with results declared on December 21, 2025. JDS conducted what was described as the largest exit poll for these local body elections, focusing on predicting outcomes in rural and semi-urban areas across the state.',
    stats: [
      { number: '246', label: 'Nagar Parishads' },
      { number: '42', label: 'Nagar Panchayats' },
      { number: '288', label: 'Total Local Bodies' },
    ],
    timeline: [
      { label: 'Polling', value: 'Two phases — Dec 2 & Dec 20, 2025' },
      { label: 'Results', value: 'Declared on December 21, 2025' },
      { label: 'Coverage', value: 'JDS Largest Exit Poll' },
    ],
    accentColor: '#F97316',
    posts: [
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/idnpdncO3J">pic.twitter.com/idnpdncO3J</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003007958209511657?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/cS7guh0Diz">pic.twitter.com/cS7guh0Diz</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003008959633035633?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/lspU4RL2JW">pic.twitter.com/lspU4RL2JW</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003009623624921482?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/iM1kM0Lage">pic.twitter.com/iM1kM0Lage</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003010477904080909?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025 246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/WgE6GC3tZ9">pic.twitter.com/WgE6GC3tZ9</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003011177392275602?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/WJ0NrFz969">pic.twitter.com/WJ0NrFz969</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003012129172164911?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">राज्यातील २९ महानगरपालिकांचे पक्षनिहाय निकाल <a href="https://t.co/bkLy9FwMUr">pic.twitter.com/bkLy9FwMUr</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2013244583103418839?ref_src=twsrc%5Etfw">January 19, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
    ],
  },
  {
    id: 'district-council-2026',
    icon: <GiChart />,
    label: 'District Council / Zilla Parishad',
    year: '2026',
    title: 'District Council / Zilla Parishad 2026',
    subtitle: 'Comprehensive Election Analysis & Prediction Accuracy',
    description:
      'Jubilant Data Studio delivered exceptional prediction accuracy in the 2026 Zilla Parishad (District Council) and Municipal Corporation elections across Maharashtra and Goa. From BMC achieving 90% prediction accuracy to detailed constituency-wise results for Panvel, Sangli-Miraj-Kupwad, Kolhapur, and Latur, JDS reaffirmed its position as a benchmark in political forecasting. Our analysis also covered Goa Zilla Parishad elections with ward-wise breakdowns for North and South Goa.',
    stats: [
      { number: '90%', label: 'BMC Prediction Accuracy' },
      { number: '6+', label: 'Cities Analyzed' },
      { number: '50', label: 'Goa ZP Seats' },
    ],
    timeline: [
      { label: 'Zilla Parishad 2026', value: 'Detailed constituency-wise results' },
      { label: 'Goa ZP 2025', value: '50 seats across North & South Goa' },
      { label: 'BMC', value: '90% prediction accuracy — a new benchmark' },
    ],
    accentColor: '#F97316',
    posts: [
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">जिल्हा परिषद २०२६ निवडणुकीचा विस्तृत निकाल <a href="https://t.co/M7TEIv2c72">pic.twitter.com/M7TEIv2c72</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2021168152298610880?ref_src=twsrc%5Etfw">February 10, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="en" dir="ltr">Breaking all records, JDS delivered 90% prediction accuracy in the Brihanmumbai Municipal Corporation (BMC) elections. Reaffirming its position as a benchmark in political forecasting.<br>See the comparison: Predictions vs Actual Verdict →<a href="https://twitter.com/hashtag/MuncipalCorporationElection?src=hash&ref_src=twsrc%5Etfw">#MuncipalCorporationElection</a> <a href="https://twitter.com/hashtag/Maharashtra?src=hash&ref_src=twsrc%5Etfw">#Maharashtra</a> <a href="https://t.co/X8P2QTNgEV">pic.twitter.com/X8P2QTNgEV</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2012449999742005571?ref_src=twsrc%5Etfw">January 17, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">पनवेल महानगरपालिका निवडणूक २०२६ - अनुमान vs निकाल <a href="https://t.co/glykqY3mr0">pic.twitter.com/glykqY3mr0</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2012200731567386831?ref_src=twsrc%5Etfw">January 16, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">सांगली-मिरज-कुपवड महानगरपालिका निवडणूक २०२६ - अनुमान vs निकाल <a href="https://t.co/DaNGH0qB2V">pic.twitter.com/DaNGH0qB2V</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2012200203713962203?ref_src=twsrc%5Etfw">January 16, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">कोल्हापूर महानगरपालिका निवडणूक २०२६ - अनुमान vs निकाल <a href="https://t.co/Ux7859VCeg">pic.twitter.com/Ux7859VCeg</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2012199306875580641?ref_src=twsrc%5Etfw">January 16, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">लातूर महानगरपालिका निवडणूक २०२६ - अनुमान vs निकाल<br>JDS च्या अनुमानानुसार काँग्रेस ची मुसंडी ....!!!! <a href="https://t.co/ioOSqNkUpM">pic.twitter.com/ioOSqNkUpM</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2012145331484647847?ref_src=twsrc%5Etfw">January 16, 2026</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">गोवा जिल्हा पंचायत निवडणूक<br>गोवा जिल्हा पंचायत मतदारसंघनिहाय निकाल - २०२५ - ५० जागा <a href="https://t.co/yW88MZgF7K">pic.twitter.com/yW88MZgF7K</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2004113033325695176?ref_src=twsrc%5Etfw">December 25, 2025</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
      `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">दक्षिण गोवा : जिल्हा पंचायत मतदारसंघनिहाय निकाल <a href="https://t.co/VxFDUIVkTh">pic.twitter.com/VxFDUIVkTh</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2004113037893292169?ref_src=twsrc%5Etfw">December 25, 2025</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>`,
    ],
  },
];

// ============================================================
// SUB-COMPONENTS
// ============================================================

const TwitterPostCard = memo(function TwitterPostCard({ html, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!ref.current) return;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    const blockquote = tempDiv.firstElementChild;
    ref.current.innerHTML = '';
    if (blockquote) {
      ref.current.appendChild(blockquote);
    }
    const loadTwitterWidgets = () => {
      if (window.twttr && window.twttr.widgets) {
        window.twttr.widgets.load(ref.current);
      }
    };
    setTimeout(() => {
      if (window.twttr) {
        loadTwitterWidgets();
      } else {
        const checkTwitter = setInterval(() => {
          if (window.twttr) {
            clearInterval(checkTwitter);
            loadTwitterWidgets();
          }
        }, 100);
        setTimeout(() => clearInterval(checkTwitter), 10000);
      }
    }, 100);
  }, [html]);

  return (
    <motion.div
      ref={ref}
      className="project-twitter-card"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -4,
        boxShadow: '0 12px 40px rgba(0,0,0,0.07)',
        transition: { duration: 0.25 },
      }}
    />
  );
});

const ProjectHero = memo(function ProjectHero({ project, isActive }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { reduceAnimations } = useScrollContext() || { reduceAnimations: false };

  return (
    <motion.div
      ref={ref}
      className="project-hero"
      initial={reduceAnimations ? false : { opacity: 0, y: 40, scale: 0.97 }}
      animate={isInView && isActive ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={reduceAnimations ? {} : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={reduceAnimations ? false : { opacity: 0, y: -16 }}
          animate={isInView && isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <span className="hero-badge-icon">{project.icon}</span>
          <span>{project.year} Election Analysis</span>
        </motion.div>

        <motion.h3
          className="hero-title"
          initial={reduceAnimations ? false : { opacity: 0, y: 16 }}
          animate={isInView && isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {project.title}
        </motion.h3>

        <motion.p
          className="hero-subtitle"
          initial={reduceAnimations ? false : { opacity: 0, y: 16 }}
          animate={isInView && isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          {project.subtitle}
        </motion.p>
      </div>

      <motion.div
        className="hero-stats-strip"
        initial={reduceAnimations ? false : { opacity: 0, y: 24 }}
        animate={isInView && isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5 }}
      >
        {project.stats.map((stat, i) => (
          <div className="hero-stat-item" key={i}>
            <span className="hero-stat-number">{stat.number}</span>
            <span className="hero-stat-label">{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
});

const ProjectDescription = memo(function ProjectDescription({ project, isActive }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { reduceAnimations } = useScrollContext() || { reduceAnimations: false };

  return (
    <motion.div
      ref={ref}
      className="project-description-section"
      initial={reduceAnimations ? false : { opacity: 0, y: 32 }}
      animate={isInView && isActive ? { opacity: 1, y: 0 } : {}}
      transition={reduceAnimations ? {} : { duration: 0.6 }}
    >
      <div className="description-card">
        <div className="description-text">
          <p>{project.description}</p>
        </div>
        <div className="description-timeline-box">
          <table className="timeline-table">
            <tbody>
              {project.timeline.map((item, i) => (
                <tr key={i}>
                  <td className="timeline-label">{item.label}</td>
                  <td className="timeline-value">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
});

const TwitterFeed = memo(function TwitterFeed({ posts, isActive }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { reduceAnimations } = useScrollContext() || { reduceAnimations: false };

  return (
    <motion.div
      ref={ref}
      className="project-twitter-feed"
      initial={reduceAnimations ? false : { opacity: 0, y: 32 }}
      animate={isInView && isActive ? { opacity: 1, y: 0 } : {}}
      transition={reduceAnimations ? {} : { duration: 0.6 }}
    >
      <div className="twitter-feed-header">
        <h3>Election Coverage & Results</h3>
        <span className="twitter-feed-count">{posts.length} posts</span>
      </div>
      <div className="twitter-feed-grid">
        {posts.map((html, index) => (
          <TwitterPostCard key={index} html={html} index={index} />
        ))}
      </div>
    </motion.div>
  );
});

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function OurProject() {
  const [activeProject, setActiveProject] = useState(0);
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-50px' });
  const isFooterInView = useInView(footerRef, { once: true, margin: '-50px' });
  const { scrollToIndex, reduceAnimations } = useScrollContext() || {
    scrollToIndex: null,
    reduceAnimations: false,
  };

  const handleContactClick = () => {
    scrollToIndex && scrollToIndex(4);
  };

  const handleProjectSwitch = useCallback((index) => {
    setActiveProject(index);
  }, []);

  const activeProj = projectsData[activeProject];

  return (
    <div className="our-project-section">
      <div className="our-project-container">
        {/* Main Header */}
        <motion.div
          ref={headerRef}
          className="our-project-header"
          initial={reduceAnimations ? false : { opacity: 0, y: 24 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={reduceAnimations ? {} : { duration: 0.6 }}
        >
          <motion.div
            className="our-project-header-line"
            initial={reduceAnimations ? false : { width: 0 }}
            animate={isHeaderInView ? { width: '50px' } : {}}
            transition={reduceAnimations ? {} : { duration: 0.5, delay: 0.2 }}
          />
          <h2 className="our-project-title">Our Projects</h2>
          <p className="our-project-subtitle">
            Explore our transformative election analysis work with data-driven insights.
          </p>
        </motion.div>

        {/* Project Switcher */}
        <div className="project-switcher">
          {projectsData.map((project, index) => (
            <motion.button
              key={project.id}
              className={`switcher-btn ${activeProject === index ? 'active' : ''}`}
              onClick={() => handleProjectSwitch(index)}
              whileHover={reduceAnimations ? {} : { scale: 1.01 }}
              whileTap={reduceAnimations ? {} : { scale: 0.98 }}
            >
              {activeProject === index && (
                <motion.div
                  className="switcher-active-bg"
                  layoutId="switcherBg"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="switcher-icon">{project.icon}</span>
              <span className="switcher-text">
                <span className="switcher-label">{project.label}</span>
                <span className="switcher-year">{project.year}</span>
              </span>
            </motion.button>
          ))}
        </div>

        {/* Active Project Page */}
        <div className="project-page-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProj.id}
              className="project-page"
              initial={reduceAnimations ? false : { opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceAnimations ? false : { opacity: 0, x: -60 }}
              transition={reduceAnimations ? {} : { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <ProjectHero project={activeProj} isActive={true} />
              <ProjectDescription project={activeProj} isActive={true} />
              <TwitterFeed posts={activeProj.posts} isActive={true} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="project-nav-dots">
          {projectsData.map((_, index) => (
            <motion.button
              key={index}
              className={`nav-dot ${activeProject === index ? 'active' : ''}`}
              onClick={() => handleProjectSwitch(index)}
              whileHover={{ scale: 1.4 }}
              whileTap={{ scale: 0.8 }}
              aria-label={`Switch to project ${index + 1}`}
            >
              {activeProject === index && (
                <motion.div
                  className="nav-dot-pulse"
                  layoutId="dotPulse"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          ref={footerRef}
          className="our-project-footer"
          initial={reduceAnimations ? false : { opacity: 0, y: 24 }}
          animate={isFooterInView ? { opacity: 1, y: 0 } : {}}
          transition={reduceAnimations ? {} : { duration: 0.6 }}
        >
          <p className="our-project-footer-text">
            <strong>Impact:</strong> Our data-driven insights have influenced policy decisions, improved
            service delivery, and created measurable positive change across multiple sectors.
          </p>
          <motion.button
            onClick={handleContactClick}
            className="our-project-contact-btn"
            whileHover={reduceAnimations ? {} : { scale: 1.03 }}
            whileTap={reduceAnimations ? {} : { scale: 0.97 }}
          >
            Partner With Us
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}