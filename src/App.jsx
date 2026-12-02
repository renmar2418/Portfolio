import { useState, useEffect } from 'react'
import './App.css'
import AIBuddy from './components/AIBuddy'

function App() {
  const [theme, setTheme] = useState('dark');
  const [isHovered, setIsHovered] = useState(false);

  
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(1); // 3D Project Deck index (0, 1, or 2)

  const getDeckCardClass = (idx) => {
    const diff = (idx - activeCardIndex + 3) % 3;
    if (diff === 0) return 'is-center';
    if (diff === 1) return 'is-right';
    return 'is-left';
  };

  // --- DATA NG PROJECTS ---
  const projectsList = [
    {
      title: "AI-Powered Bento Portfolio",
      desc: "Interactive full-stack portfolio featuring circular View Transitions, a 3D spotlight deck, and a live streaming LLM assistant.",
      link: "https://gombio-renmar.vercel.app/",
      pill: "Live • React + AI"
    },
    {
      title: "Local Business + AI FAQ Demo",
      desc: "Dual-niche client showcase (Café/Study Hub & Dental Clinic) with a 24/7 Taglish/English AI FAQ receptionist and instant booking.",
      link: "/demo/",
      pill: "Live Demo • Try AI"
    },
    {
      title: "Streaming LLM API Backend",
      desc: "Production Python/Flask microservice streaming real-time LLM completions chunk-by-chunk with custom persona grounding.",
      link: "https://github.com/renmar2418/Portfolio",
      pill: "Python + Flask + LLM"
    },
    {
      title: "Peak-Cut Content Clipper",
      desc: "Multi-platform short-form clipping workflow built for Facebook, YouTube Shorts, TikTok, Threads, and Instagram Reels.",
      link: "https://github.com/renmar2418",
      pill: "Video Workflow + Automation"
    },
    {
      title: "Dynamic Quiz Application",
      desc: "Interactive student quiz system displaying timed questions dynamically with instant scoring and responsive UI.",
      link: "https://socratesmark.xyz/present/itelect/dynamic-quiz-app/",
      pill: "Live Demo • jQuery"
    },
    {
      title: "JavaScript Memory Game",
      desc: "Interactive browser game focusing on state tracking, move efficiency, and crisp vanilla JS card animations.",
      link: "https://simplememorygame4evry1.netlify.app/",
      pill: "Live Demo • JS"
    }
  ];

  // --- FREELANCE SERVICES ---
  const servicesList = [
    {
      title: "Landing Pages & Business Websites",
      desc: "Fast, mobile-first sites built with React/Vite designed to turn visitors into inquiries.",
      tag: "Web Dev"
    },
    {
      title: "AI Chat & Automation Widgets",
      desc: "Custom 24/7 AI FAQ & lead-capture assistants connected to your business data.",
      tag: "AI Integration"
    },
    {
      title: "Creator Site + Short-Form Clips",
      desc: "Clean link-in-bio/portfolio pages paired with vertical clips via Peak-Cut.",
      tag: "Creators"
    }
  ];

  // --- DATA NG CERTIFICATIONS ---
  const certsList = [
    { title: "Hour of Code Campaign", org: "AI ASEAN Ready / ASEAN Foundation", link: "https://drive.google.com/file/d/1TI64w2X7g7KQmxO4RJ4KDIfz7TC2w_Yz/view?usp=sharing" },
    { title: "The Hour of A.I", org: "Studio Code.org", link: "https://studio.code.org/print_certificates/eyJuYW1lIjoiUmVubWFyIEdvbWJpbyIsImNvdXJzZSI6ImRhbmNlLWFpLTIwMjMiLCJkb25vciI6bnVsbH0" },
    { title: "Javascript For Beginners", org: "SimpliLearn", link: "https://certificates.simplicdn.net/share/9578402_92779661765614011854.pdf" },
    { title: "Introduction in CSS", org: "SimpliLearn", link: "https://certificates.simplicdn.net/share/9296171_92779661761996689273.pdf"},
    { title: "Introduction to HTML", org: "SimpliLearn", link: "https://certificates.simplicdn.net/share/9287550_92779661761902137280.pdf" }
  ];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = (ev) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const transitionSupported = document.startViewTransition !== undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!transitionSupported || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const x = ev.clientX ?? window.innerWidth / 2;
    const y = ev.clientY ?? window.innerHeight / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  // Helper para isara ang modals
  const closeModals = () => {
    setShowAllProjects(false);
    setShowAllCerts(false);
  }

  return (
    <div className="container">
      {/* --- Page-wide halftone backdrop --- */}
      <div aria-hidden="true" className="halftone-bg">
        <div className="halftone-wide"></div>
      </div>
      
      {/* --- SWITCH BUTTON --- */}
      <div className="theme-toggle-wrapper" style={{ position: 'absolute', top: '55px', right: '20px', zIndex: 9999, cursor: 'pointer' }}>
        <div className="toggle-switch" onClick={toggleTheme}>
          <div className="toggle-thumb" style={{ transform: theme === 'dark' ? 'translateX(32px)' : 'translateX(0)', transition: 'transform 0.3s ease' }}>
            {theme === 'light' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </div>
        </div>
      </div>

      {/* --- HEADER SECTION --- */}
      <div className="header-section">
        <div className="profile-pic-container">
          <img 
            src={isHovered ? "/pic-hover.jpg" : "/pic-normal.jpg"} 
            alt="Renmar Profile" 
            className="profile-pic" 
            draggable="false"
            onMouseEnter={() => setIsHovered(true)} 
            onMouseLeave={() => setIsHovered(false)} 
            style={{ transition: 'all 0.1s ease', transform: isHovered ? 'scale(1.05)' : 'scale(1)' }} 
          />
          <div aria-hidden="true" className="halftone-white mask-up pointer-events-none absolute inset-x-0 bottom-0 h-full"></div>
        </div>
        <div className="profile-info">
          {/* Hanapin ang Line 106 sa App.jsx at ganito dapat ang maging itsura: */}

          <h1>
            Renmar Gombio
            <svg 
              style={{ marginLeft: '8px', verticalAlign: 'middle' }} 
              width="29" 
              height="29" 
              viewBox="0 0 24 24" 
              fill="#4a97fcff" 
              xmlns="http://www.w3.org/2000/svg"
            >
             <path d="M22.5 12.5C22.5 12.9806 22.3622 13.4425 22.0964 13.8447C22.0742 13.8784 22.0506 13.911 22.0256 13.9423L20.2798 16.1246C20.0163 16.454 19.9576 16.9036 20.1251 17.2917L20.9169 19.1259C21.1466 19.6581 20.9856 20.2778 20.5282 20.6211C20.1557 20.9006 19.6732 21.0125 19.2152 20.9256L16.4851 20.4079C16.0759 20.3303 15.6521 20.4883 15.3856 20.8174L13.8569 22.7056C13.5186 23.1234 13.0139 23.3642 12.4771 23.3642C11.9403 23.3642 11.4356 23.1234 11.0973 22.7056L9.56863 20.8174C9.30206 20.4883 8.87829 20.3303 8.46911 20.4079L5.73898 20.9256C5.281 21.0125 4.79853 20.9006 4.42598 20.6211C3.96863 20.2778 3.8076 19.6581 4.03732 19.1259L4.82909 17.2917C4.99661 16.9036 4.93792 16.454 4.67444 16.1246L2.9286 13.9423C2.90356 13.911 2.88001 13.8784 2.85782 13.8447C2.59201 13.4425 2.45421 12.9806 2.45421 12.5C2.45421 12.0194 2.59201 11.5575 2.85782 11.1553C2.88001 11.1216 2.90356 11.089 2.9286 11.0577L4.67444 8.87539C4.93792 8.54602 4.99661 8.09639 4.82909 7.70834L4.03732 5.87413C3.8076 5.34192 3.96863 4.72225 4.42598 4.37889C4.79853 4.09942 5.281 3.98747 5.73898 4.07436L8.46911 4.59207C8.87829 4.66967 9.30206 4.5117 9.56863 4.18256L11.0973 2.29443C11.4356 1.87661 11.9403 1.63583 12.4771 1.63583C13.0139 1.63583 13.5186 1.87661 13.8569 2.29443L15.3856 4.18256C15.6521 4.5117 16.0759 4.66967 16.4851 4.59207L19.2152 4.07436C19.6732 3.98747 20.1557 4.09942 20.5282 4.37889C20.9856 4.72225 21.1466 5.34192 20.9169 5.87413L20.1251 7.70834C19.9576 8.09639 20.0163 8.54602 20.2798 8.87539L22.0256 11.0577C22.0506 11.089 22.0742 11.1216 22.0964 11.1553C22.3622 11.5575 22.5 12.0194 22.5 12.5ZM10.5607 17.5607L17.5607 10.5607C18.1464 9.97487 18.1464 9.02513 17.5607 8.43934C16.9749 7.85355 16.0251 7.85355 15.4393 8.43934L10.5607 13.318L9.56066 12.318C8.97487 11.7322 8.02513 11.7322 7.43934 12.318C6.85355 12.9038 6.85355 13.8536 7.43934 14.4393L9.5 16.5C9.79289 16.7929 10.1768 16.9393 10.5607 17.5607Z" />
            </svg>
          </h1>
          <p className="role-text">Web Developer &amp; AI Builder | BSIT Student (Aspiring Cloud Engineer)</p>
          <div className="presence-widget" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--subtext-color)' }}>
            <span className="pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block', boxShadow: '0 0 8px #22c55e' }}></span>
            <span>Available for Freelance Projects • Rizal, PH</span>
          </div>
          <div className="action-buttons">
            <a href="mailto:gombiorenmar998@gmail.com?subject=Project%20Inquiry" className="btn" style={{ textDecoration: 'none' }}>✉ Send Email</a>
            <a href="https://calendly.com/gombiorenmar998/15-minute-meeting" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ textDecoration: 'none' }}>Schedule a Call</a>
          </div>
        </div>
      </div>

      <div className="bento-grid">
        {/* LEFT COLUMN (Wide) */}
        <div className="left-column">
          <div className="card" style={{marginBottom: '2px'}}>
            <h2> 
              <svg width="26" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              &nbsp; About Me</h2>
            <p style={{
              lineHeight: '1.8',   
               fontSize: '1rem',     
               color: 'var(--text-color)', 
           }}>
              Hello everyone! I’m Renmar, a dedicated BSIT student passionate about solving problems through code. While my current focus is on specializing in Web System Technologies to build innovative applications, my ultimate goal is to evolve into a Cloud Engineer.
              <br/><br/>
              I find real excitement in understanding the entire technology stack—from data storage and security to networking. Moving forward, I aim to master cloud infrastructure and DevOps practices to design scalable, secure, and high-performance environments. I am eager to learn and fully ready to face the challenges of building a future in the cloud.
            </p>
          </div>

          <div className="card">
            <h2>
              <svg width="24" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
              </svg>&nbsp;Services &amp; Freelance</h2>
            <div className="services-grid">
              {servicesList.map((service, idx) => (
                <div className="service-item" key={idx}>
                  <span className="service-tag">{service.tag}</span>
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2> 
              <svg width="24" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
             </svg>&nbsp;Skills</h2>
            <strong className="year" style={{float:'none', display:'inline-block', marginBottom:'2px'}}>Tech Stack</strong>
            <div className="tags">
              <span className="tag">React &amp; Vite</span>
              <span className="tag">JavaScript</span>
              <span className="tag">HTML/CSS</span>
              <span className="tag">Python &amp; Flask</span>
              <span className="tag">AI / LLM APIs</span>
              <span className="tag">PHP</span>
              <span className="tag">Cloud Foundations</span>
            </div>
            <br />
            <strong className="year" style={{float:'none', display:'inline-block', marginBottom:'2px'}}>Soft Skills</strong>
            <div className="tags">
              <span className="tag">Problem Solving</span>
              <span className="tag">Fast Turnaround</span>
              <span className="tag">Communication</span>
              <span className="tag">Leadership</span>
            </div>
          </div>

          
          {/* --- PROJECTS CARD (Main View - Shows only 2) --- */}
          <div className="card">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px'}}>
               <h3> 
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.13 22.19l-1.63-3.83c-.76-.19-1.52-.51-2.22-.94l-3.34 2.22c-.62.41-1.44.25-1.85-.37l-1.85-3.2c-.41-.71-.16-1.61.52-2.02l2.92-1.74c-.06-.44-.09-.89-.09-1.34s.03-.9.09-1.34L2.73 7.97c-.68-.41-.93-1.31-.52-2.02l1.85-3.2c.41-.71 1.23-.87 1.85-.37l3.34 2.22c.7-.43 1.46-.75 2.22-.94l1.63-3.83c.27-.77.99-1.28 1.81-1.28h3.7c.82 0 1.54.51 1.81 1.28l1.63 3.83c.76.19 1.52.51 2.22.94l3.34-2.22c.62-.41 1.44-.25 1.85.37l1.85 3.2c.41.71.16 1.61-.52 2.02l-2.92 1.74c.06.44.09.89.09 1.34s-.03.9-.09 1.34l2.92 1.74c.68.41.93 1.31.52 2.02l-1.85 3.2c-.41.71-1.23.87-1.85.37l-3.34-2.22c-.7.43-1.46.75-2.22.94l-1.63 3.83c-.27.77-.99 1.28-1.81 1.28h-3.7c-.82 0-1.54-.51-1.81-1.28zM15 12c0-1.66-1.34-3-3-3s-3 1.34-3 3 1.34 3 3 3 3-1.34 3-3z"/>
               </svg>
                &nbsp;Projects & Works</h3>
               {/* Clickable View All -> Opens Modal */}
               <span 
                 onClick={() => setShowAllProjects(true)} 
                 style={{fontSize: '0.8rem', color: 'var(--subtext-color)', cursor: 'pointer', fontWeight: '500'}}
               >
                 View All &gt;
               </span>
            </div>

            <div className="deck">
              {projectsList.slice(0, 3).map((project, index) => {
                const cardClass = getDeckCardClass(index);
                return (
                  <div
                    key={index}
                    className={`deck-card ${cardClass}`}
                    onClick={() => {
                      if (cardClass !== 'is-center') {
                        setActiveCardIndex(index);
                      }
                    }}
                  >
                    <div>
                      <div className="project-title" style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{project.title}</div>
                      <div className="project-desc" style={{ marginTop: '5px', fontSize: '0.85rem' }}>{project.desc}</div>
                    </div>
                    {cardClass === 'is-center' ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-pill"
                        style={{ display: 'inline-block', marginTop: '15px', textDecoration: 'none' }}
                      >
                        {project.pill}
                      </a>
                    ) : (
                      <div className="project-pill" style={{ display: 'inline-block', marginTop: '15px', opacity: 0.5 }}>
                        {project.pill}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>


          {/* --- CERTIFICATIONS CARD (Main View - Shows only 2) --- */}
          <div className="card" style={{marginTop: '2px'}}>
             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px'}}>
                <h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                 </svg> 
                  &nbsp;Certifications</h3>
                {/* Clickable View All -> Opens Modal */}
                <span 
                   onClick={() => setShowAllCerts(true)} 
                   style={{fontSize: '0.8rem', color: 'var(--subtext-color)', cursor: 'pointer', fontWeight: '500'}}
                >
                  View All &gt;
                </span>
             </div>
            <p style={{fontSize:'0.9rem', color: 'var(--subtext-color)', marginBottom: '15px'}}>Credentials & Badges</p>

            {/* Always show ONLY 2 items here */}
            {certsList.slice(0, 2).map((cert, index) => (
                <a href={cert.link} target="_blank" className="simple-cert-card" key={index}>
                   <h4>{cert.title}</h4>
                   <p>{cert.org}</p>
                </a>
            ))}
            
            {/* --- NEW BENTO GRID: EMAIL (Full Width Row) --- */}
            <div className="unified-grid" style={{marginTop:'2px', gridTemplateColumns: '1fr'}}>
              
              {/* BOX 1: EMAIL (Clickable) */}
              <a href="mailto:gombiorenmar998@gmail.com?subject=Project%20Inquiry" className="unified-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px', justifyContent: 'center'}}>
                  <h3 style={{margin:0, fontSize:'1.2rem'}}>
                    <svg width="30" height="19" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                    &nbsp;Email Me</h3>
                </div>
                <p style={{margin:'0 0 15px 0', fontSize:'0.85rem', color:'var(--text-color)', lineHeight:'1.4'}}>
                  Open for freelance web builds, AI widgets, and collaborations.
                </p>
                <div style={{fontWeight:'700', fontSize:'0.95rem', wordBreak:'break-all'}}>
                  gombiorenmar998@gmail.com
                </div>
              </a>
            </div>
          </div>
          
        </div>

        {/* RIGHT COLUMN */}
        <div className="right-column">
          <div className="card" style={{marginBottom: '2px'}}>
            <h3>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
             </svg>
              &nbsp;Education</h3>
            <br />
            <div className="education-timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div> 
                <div className="timeline-content"><h4>BS Information Technology</h4><p>Colegio de Montalban, Montalban</p></div><span className="year-badge">Present</span>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content"><h4>TVL - ICT Strand</h4><p>Kasiglahan Senior High School, Montalban</p></div><span className="year-badge">2024</span>
              </div>
              
            </div>
            
          </div>
          <div className="card">
            <h3>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/>
              </svg>
              &nbsp;Reflections</h3>
            <b style={{fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--subtext-color)'}}>
              "Through this course, I learned that technology is a tool for solving human problems. My journey in coding has taught me resilience—debugging errors teaches patience, and deploying projects builds confidence."
              <br/><br/>
              <strong>Future Plan:</strong> Build high-impact web &amp; AI systems while evolving into a Cloud Engineer.
            </b>
          </div>
          {/* --- SOCIAL LINKS CARD --- */}
          <div className="card" style={{marginTop: '2px'}}>
            <h3> 
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
            </svg>
              &nbsp; Social Links</h3>
            
            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/renmar-gombio-b179a8381/" target="_blank" className="social-link">
              <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              <span>LinkedIn</span>
            </a>

            {/* GitHub */}
            <a href="https://github.com/renmar2418" target="_blank" className="social-link">
              <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.419-1.305.763-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              <span>GitHub</span>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/ims_renxyz/" target="_blank" className="social-link">
              <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              <span>Instagram</span>
            </a>

            <a href="https://www.facebook.com/renmar.piedadgombio" target="_blank" className="social-link">
              <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </a>

          </div>
        </div>
      </div>

     

      {/* 1. PROJECTS MODAL */}
      {showAllProjects && (
        <div className="modal-overlay" onClick={closeModals}>
          {/* stopPropagation para hindi magsara pag kinlick ang loob ng box */}
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal-btn" onClick={closeModals}>&times;</span>
            <div className="modal-header">
              <h2> 
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.13 22.19l-1.63-3.83c-.76-.19-1.52-.51-2.22-.94l-3.34 2.22c-.62.41-1.44.25-1.85-.37l-1.85-3.2c-.41-.71-.16-1.61.52-2.02l2.92-1.74c-.06-.44-.09-.89-.09-1.34s.03-.9.09-1.34L2.73 7.97c-.68-.41-.93-1.31-.52-2.02l1.85-3.2c.41-.71 1.23-.87 1.85-.37l3.34 2.22c.7-.43 1.46-.75 2.22-.94l1.63-3.83c.27-.77.99-1.28 1.81-1.28h3.7c.82 0 1.54.51 1.81 1.28l1.63 3.83c.76.19 1.52.51 2.22.94l3.34-2.22c.62-.41 1.44-.25 1.85.37l1.85 3.2c.41.71.16 1.61-.52 2.02l-2.92 1.74c.06.44.09.89.09 1.34s-.03.9-.09 1.34l2.92 1.74c.68.41.93 1.31.52 2.02l-1.85 3.2c-.41.71-1.23.87-1.85.37l-3.34-2.22c-.7.43-1.46.75-2.22.94l-1.63 3.83c-.27.77-.99 1.28-1.81 1.28h-3.7c-.82 0-1.54-.51-1.81-1.28zM15 12c0-1.66-1.34-3-3-3s-3 1.34-3 3 1.34 3 3 3 3-1.34 3-3z"/>
               </svg>
                &nbsp;All Projects & Works</h2>
            </div>
            <br/>
            <div className="projects-grid">
              {/* Show ALL projects here */}
              {projectsList.map((project, index) => (
                  <a href={project.link} className="project-card" key={index} target="_blank">
                    <div>
                      <div className="project-title">{project.title}</div>
                      <div className="project-desc">{project.desc}</div>
                    </div>
                    <div className="project-pill">{project.pill}</div>
                  </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. CERTIFICATIONS MODAL */}
      {showAllCerts && (
        <div className="modal-overlay" onClick={closeModals}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal-btn" onClick={closeModals}>&times;</span>
            <div className="modal-header">
              <h2> 
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
               </svg>
                &nbsp;All Certifications</h2>
            </div>
            <br/>
             {/* Show ALL certifications here */}
            {certsList.map((cert, index) => (
                <a href={cert.link} target="_blank" className="simple-cert-card" key={index}>
                   <h4>{cert.title}</h4>
                   <p>{cert.org}</p>
                </a>
            ))}
          </div>
        </div>
      )}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Renmar Gombio. All Rights Reserved.</p>
        
      </footer>
      <AIBuddy />
    </div>
  )
}

export default App