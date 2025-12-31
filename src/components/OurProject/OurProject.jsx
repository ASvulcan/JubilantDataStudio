import { motion, useInView } from 'framer-motion';
import { useRef, useMemo, memo, useState, useEffect } from 'react';
import { FaPlay } from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import { colors } from '../../theme/colors';
import { useScrollContext } from '../../context/ScrollContext';
import './OurProject.css';

const twitterPosts = [
  `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/idnpdncO3J">pic.twitter.com/idnpdncO3J</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003007958209511657?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
  `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/cS7guh0Diz">pic.twitter.com/cS7guh0Diz</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003008959633035633?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
  `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/lspU4RL2JW">pic.twitter.com/lspU4RL2JW</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003009623624921482?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
  `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/iM1kM0Lage">pic.twitter.com/iM1kM0Lage</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003010477904080909?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
  `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025 246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/WgE6GC3tZ9">pic.twitter.com/WgE6GC3tZ9</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003011177392275602?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`,
  `<blockquote class="twitter-tweet"><p lang="mr" dir="ltr">महाराष्ट्र नगर परिषद- नगर पंचायत निवडणुक 2025<br><br>246 नगर परिषद आणि 42 नगर पंचायत निवडणुक JDS Exit Poll VS Result <a href="https://t.co/WJ0NrFz969">pic.twitter.com/WJ0NrFz969</a></p>&mdash; Jubilant Data Studio (@jubilant_studio) <a href="https://twitter.com/jubilant_studio/status/2003012129172164911?ref_src=twsrc%5Etfw">December 22, 2025</a></blockquote>`
];

const newsArticles = [
  {
    id: 1,
    title: "Revolutionary Data Analytics Transforms Rural Development Strategies",
    date: "December 15, 2024",
    excerpt: "Jubilant Data Studio's innovative approach to socio-economic data analysis has led to breakthrough insights in rural electrification and agricultural productivity improvements.",
    readMore: "#",
  },
  {
    id: 2,
    title: "Big Data Solutions Bridge the Gap in Healthcare Access Analysis",
    date: "November 28, 2024",
    excerpt: "Advanced analytics from Jubilant Data Studio reveal critical disparities in healthcare access across urban and rural India, informing targeted policy interventions.",
    readMore: "#",
  },
  {
    id: 3,
    title: "From Data to Decisions: How Analytics is Shaping Public Policy",
    date: "November 10, 2024",
    excerpt: "Jubilant Data Studio's comprehensive political and governance analytics help governments make data-driven decisions for better public service delivery.",
    readMore: "#",
  },
  {
    id: 4,
    title: "Entertainment Industry Embraces Data-Driven Content Strategy",
    date: "October 22, 2024",
    excerpt: "OTT platforms and content creators leverage Jubilant Data Studio's audience analytics to optimize content strategies and maximize viewer engagement.",
    readMore: "#",
  },
  {
    id: 5,
    title: "Financial Inclusion Analytics Drive Economic Empowerment",
    date: "October 5, 2024",
    excerpt: "Innovative credit risk modeling and financial inclusion analysis from Jubilant Data Studio help underserved markets access better financial services.",
    readMore: "#",
  },
  {
    id: 6,
    title: "Sports Analytics Revolution: Fan Engagement and Sponsorship ROI",
    date: "September 18, 2024",
    excerpt: "Jubilant Data Studio's sports market research provides actionable insights for leagues, teams, and sponsors to optimize fan experiences and maximize returns.",
    readMore: "#",
  },
  {
    id: 7,
    title: "Zee 24 Taas and Jubilant Data Studio Unveil Maharashtra Governance Survey Results",
    date: "December 5, 2024",
    excerpt: "Zee 24 Taas partnered with Jubilant Data Studio to conduct Maharashtra's most extensive statewide survey marking the first anniversary of the Devendra Fadnavis-led government, reaching 89,812 respondents across urban and rural areas.",
    fullContent: "Zee 24 Taas, in partnership with Jubilant Data Studio, has completed one of Maharashtra's most extensive statewide surveys to mark the first anniversary of the Devendra Fadnavis-led government. The survey reached 89,812 respondents, covering major cities including Mumbai, Pune, Nagpur and Chhatrapati Sambhajinagar, as well as semi-urban and rural areas across Konkan, Western Maharashtra, Marathwada, Vidarbha and North Maharashtra. It also captured sentiment from fast-growing nagar parishads with populations between 15,000 and 40,000, alongside talukas chosen for a balanced mix of urban-adjacent and agricultural regions.\n\nThe study combined 67,158 mobile-based AI voice responses with 22,654 face-to-face interviews conducted by trained field teams across four metropolitan cities, eighteen districts, thirty-seven nagar parishads and forty-eight talukas. This approach ensured both breadth and depth, creating a representative and comprehensive assessment of citizen sentiment on government performance at the end of its first year, delivery on key priorities, regional variations in expectations, coordination between administrative and political stakeholders, and the challenges shaping public perception.\n\nTogether, these insights offer a balanced, data-driven understanding of Maharashtra's political mood, the government's key achievements, and the priorities voters view as most pressing going forward.\n\nThe complete findings will be presented on Zee 24 Taas on 5 December from 7 PM onwards. The broadcast will feature an in-studio discussion with representatives from all three ruling parties, opposition leaders, and well-known experts and analysts, providing an in-depth, balanced, and high-energy conversation that interprets the survey results and explores their implications for governance in Maharashtra.\n\nKamlesh Sutar, Editor, Zee 24 Taas, said, \"This survey represents a landmark effort to capture the voice of Maharashtra's citizens across cities, semi-urban areas, and rural regions. With nearly ninety thousand respondents and a rigorous methodology, it provides an authoritative and nuanced view of the state's governance landscape. Viewers will gain insights into public sentiment, regional priorities, and the challenges facing the government, making this broadcast an essential moment to understand Maharashtra today.\"",
  },
];

const NewsArticleCard = memo(function NewsArticleCard({ article, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.article
      ref={ref}
      className="news-article-card"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 15px 40px ${colors.shadowLight}`,
        border: `1px solid ${colors.primary}`,
        transition: { duration: 0.2 }
      }}
      style={{ willChange: 'transform' }}
    >
      <div className="news-article-header">
        <div className="news-article-meta">
          <time className="news-article-date">{article.date}</time>
        </div>
        <h3 className="news-article-title">{article.title}</h3>
      </div>

      {isExpanded ? (
        <div className="news-article-full-content" style={{ whiteSpace: 'pre-line' }}>
          {article.fullContent}
        </div>
      ) : (
        <p className="news-article-excerpt">{article.excerpt}</p>
      )}

      <motion.button
        onClick={handleToggleExpand}
        className="news-article-read-more"
        whileHover={{ x: 5 }}
        transition={{ duration: 0.2 }}
      >
        {isExpanded ? 'Read Less' : 'Read More'}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          style={{
            transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s'
          }}
        >
          <path d={isExpanded ? "m6 9 6 6 6-6" : "m9 18 6-6-6-6"}/>
        </svg>
      </motion.button>

      <motion.div
        className="news-article-indicator"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.article>
  );
});

const YouTubeVideo = memo(function YouTubeVideo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <motion.div
      ref={ref}
      className="youtube-video-container"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="video-wrapper">
        {isMobile ? (
          <a
            href="https://www.youtube.com/watch?v=2Q4UkfYmEEA"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-video-link"
          >
            <img
              src="https://img.youtube.com/vi/2Q4UkfYmEEA/maxresdefault.jpg"
              alt="Watch Our Journey in Data Analytics"
              className="mobile-video-thumbnail"
            />
            <div className="mobile-play-button">
              <FaPlay size={40} color="white" />
            </div>
          </a>
        ) : (
          <iframe
            src="https://www.youtube-nocookie.com/embed/2Q4UkfYmEEA?rel=0&modestbranding=1&showinfo=0&playsinline=1&fs=1&controls=1"
            title="Jubilant Data Studio - Transforming Data into Insights"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="youtube-iframe"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        )}
      </div>
    </motion.div>
  );
});

const TwitterPostCard = memo(function TwitterPostCard({ html, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!ref.current) return;

    // Create the blockquote element
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    const blockquote = tempDiv.firstElementChild;

    // Clear the container and append the blockquote
    ref.current.innerHTML = '';
    ref.current.appendChild(blockquote);

    // Load Twitter widgets when the component mounts and Twitter script is available
    const loadTwitterWidgets = () => {
      if (window.twttr && window.twttr.widgets) {
        window.twttr.widgets.load(ref.current);
      }
    };

    // Small delay to ensure DOM is ready
    setTimeout(() => {
      // Check if Twitter script is already loaded
      if (window.twttr) {
        loadTwitterWidgets();
      } else {
        // Wait for Twitter script to load
        const checkTwitter = setInterval(() => {
          if (window.twttr) {
            clearInterval(checkTwitter);
            loadTwitterWidgets();
          }
        }, 100);

        // Cleanup interval after 10 seconds
        setTimeout(() => clearInterval(checkTwitter), 10000);
      }
    }, 100);
  }, [html]);

  return (
    <motion.div
      ref={ref}
      className="twitter-post-card"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 15px 40px ${colors.shadowLight}`,
        transition: { duration: 0.2 }
      }}
      style={{ willChange: 'transform' }}
    />
  );
});


export default function OurProject() {
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-50px' });
  const isFooterInView = useInView(footerRef, { once: true, margin: '-50px' });
  const { scrollToIndex, reduceAnimations } = useScrollContext() || { scrollToIndex: null, reduceAnimations: false };

  const handleContactClick = () => {
    scrollToIndex && scrollToIndex(4); // Contact is now index 4
  };

  const memoizedNewsArticles = useMemo(() => newsArticles, []);

  return (
    <div className="our-project-section">
      <div className="our-project-container">
        <motion.div
          ref={headerRef}
          className="our-project-header"
          initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={reduceAnimations ? {} : { duration: 0.7 }}
        >
          <motion.div
            className="our-project-header-line"
            initial={reduceAnimations ? false : { width: 0 }}
            animate={isHeaderInView ? { width: '50px' } : {}}
            transition={reduceAnimations ? {} : { duration: 0.5, delay: 0.2 }}
          />
          <h2 className="our-project-title">Our Project</h2>
          <p className="our-project-subtitle">
            Explore our transformative work in data analytics and its impact on society, economy, and decision-making.
          </p>
          <motion.div
            className="content-card"
            initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={reduceAnimations ? {} : { duration: 0.6, delay: 0.4 }}
          >

            <div className="election-text">
              <p>
                The Maharashtra Municipal Council (Nagar Parishad) and Town Council (Nagar Panchayat) elections 2025 covered a total of 246 Nagar Parishads and 42 Nagar Panchayats (288 local bodies overall). Polling occurred in two phases on December 2 and December 20, 2025, with results declared on December 21, 2025.
              </p>
              <p>
                JDS conducted what was described as the largest exit poll for these local body elections, focusing on predicting outcomes in rural and semi-urban areas across the state.
              </p>
            </div>
            <div className="election-description">
              <div className="election-stats">
                <div className="stat-item">
                  <div className="stat-number">246</div>
                  <div className="stat-label">Nagar Parishads</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">42</div>
                  <div className="stat-label">Nagar Panchayats</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">288</div>
                  <div className="stat-label">Total Local Bodies</div>
                </div>
              </div>
              <div className="election-details">
                <p className="election-timeline">
                  <strong>Polling:</strong> Two phases on December 2 & December 20, 2025
                  <br />
                  <strong>Results:</strong> Declared on December 21, 2025
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="project-content">
          <div className="twitter-posts-section">
            <div className="twitter-posts-grid">
              {twitterPosts.map((html, index) => (
                <TwitterPostCard key={index} html={html} index={index} />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          ref={footerRef}
          className="our-project-footer"
          initial={reduceAnimations ? false : { opacity: 0, y: 30 }}
          animate={isFooterInView ? { opacity: 1, y: 0 } : {}}
          transition={reduceAnimations ? {} : { duration: 0.7 }}
        >
          <p className="our-project-footer-text">
            <strong>Impact:</strong> Our data-driven insights have influenced policy decisions,
            improved service delivery, and created measurable positive change across multiple sectors.
          </p>

          <motion.button
            onClick={handleContactClick}
            className="our-project-contact-btn"
            whileHover={reduceAnimations ? {} : {
              scale: 1.05,
              boxShadow: '0 15px 50px rgba(249, 115, 22, 0.5)'
            }}
            whileTap={reduceAnimations ? {} : { scale: 0.98 }}
            style={{ willChange: 'transform' }}
          >
            Partner With Us
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
