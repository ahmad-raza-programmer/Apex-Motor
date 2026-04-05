import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Instagram, Twitter, Youtube, Menu, X } from 'lucide-react';

// ── 1. & 2. Global Styles & Keyframes
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@300;400;500;700;800;900&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', sans-serif; cursor: none; }
    h1, h2, h3, h4, h5, h6, .brand-text { font-family: 'Outfit', sans-serif; }
    body { background-color: #050508; color: #F5F5F0; overflow-x: hidden; }
    a { text-decoration: none; color: inherit; }
    ul { list-style: none; }
    button { cursor: none; border: none; background: none; font-family: inherit; }
    input, textarea, select { font-family: inherit; }
    *:focus-visible { outline: 2px solid #E8B84B; outline-offset: 4px; border-radius: 2px; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes fadeInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes noise { 0%, 100% { background-position: 0 0; } 50% { background-position: 100% 100%; } }
    .reveal { opacity: 0; will-change: transform, opacity; animation-fill-mode: both; }
    .reveal.visible.up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .reveal.visible.left { animation: fadeInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .reveal.visible.right { animation: fadeInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .cursor-dot { position: fixed; top: 0; left: 0; width: 10px; height: 10px; background: #E8B84B; border-radius: 50%; pointer-events: none; z-index: 9999; transform: translate(-50%, -50%); transition: width 0.2s, height 0.2s, background 0.2s; will-change: transform; mix-blend-mode: difference; }
    .cursor-ring { position: fixed; top: 0; left: 0; width: 40px; height: 40px; border: 1px solid rgba(232, 184, 75, 0.5); border-radius: 50%; pointer-events: none; z-index: 9998; transform: translate(-50%, -50%); transition: width 0.2s, height 0.2s, opacity 0.2s; will-change: transform; opacity: 0; }
    body:hover .cursor-ring { opacity: 1; }
    .hovering .cursor-dot { width: 60px; height: 60px; background: rgba(232, 184, 75, 0.1); border: 1px solid rgba(232, 184, 75, 0.3); mix-blend-mode: normal; backdrop-filter: blur(2px); }
    .hovering .cursor-ring { opacity: 0; }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
    
    /* Tablet Breakpoint */
    @media (max-width: 1024px) {
      .hero-content { padding-top: 120px; }
      .hero-text h1 div { font-size: clamp(4rem, 8vw, 6rem) !important; }
      .models-grid { grid-template-columns: repeat(2, 1fr) !important; }
      .perf-layout { flex-direction: column !important; gap: 60px !important; }
      .contact-layout { gap: 60px !important; }
      section { padding: 100px 0 !important; }
    }

    /* Mobile Breakpoint */
    @media (max-width: 768px) {
      #home { height: auto !important; min-height: 100vh; padding-bottom: 60px; }
      .hero-content { flex-direction: column; text-align: center; padding-top: 120px; }
      .hero-text { width: 100% !important; display: flex; flex-direction: column; align-items: center; }
      .hero-text .reveal { justify-content: center; text-align: center !important; }
      .hero-text p { text-align: center !important; }
      .hero-visual { width: 100% !important; height: auto !important; min-height: 350px; margin-top: 60px; align-items: center !important; }
      .hero-visual > div:first-child { width: 100% !important; height: 280px !important; }
      .hero-visual > div:nth-child(2) { width: 90% !important; height: 200px !important; align-self: center !important; margin-top: -80px !important; }
      .stats-grid { grid-template-columns: 1fr 1fr !important; gap: 40px 20px !important; }
      .stats-grid > div { border-right: none !important; }
      .models-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
      .timeline-item { flex-direction: column !important; text-align: left !important; padding-left: 32px !important; }
      .timeline-item::before { left: 0 !important; }
      .timeline-line { left: 0 !important; }
      .timeline-dot { left: 0 !important; }
      .timeline-item > div { width: 100% !important; }
      .contact-layout { flex-direction: column !important; }
      .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; text-align: center; }
      .footer-grid > div { display: flex; flex-direction: column; align-items: center; }
      .nav-links { display: none !important; }
      .mobile-menu-btn { display: block !important; }
      .hero-buttons { flex-direction: column; width: 100%; gap: 16px !important; }
      .hero-buttons button { width: 100%; }
      .hero-stats { flex-wrap: wrap; justify-content: center; gap: 24px !important; }
      .perf-layout p, .contact-layout p { text-align: left !important; }
      .testimonials-container { min-height: 350px !important; }
    }
    
    /* Small Mobile Breakpoint */
    @media (max-width: 480px) {
      .hero-text h1 div { font-size: clamp(3rem, 12vw, 4rem) !important; }
      .footer-bottom { flex-direction: column; text-align: center; gap: 16px; }
      section { padding: 80px 0 !important; }
    }

    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    @media (max-width: 768px) {
      .form-grid { grid-template-columns: 1fr; }
    }
    
    .nav-link { position: relative; padding: 8px 0; font-weight: 500; font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase; transition: color 0.3s; font-family: 'Outfit', sans-serif; }
    .nav-link:hover { color: #E8B84B; }
    .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 1px; background: #E8B84B; transform: scaleX(0); transform-origin: right; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
    .nav-link:hover::after { transform: scaleX(1); transform-origin: left; }
    .btn-primary { background: #E8B84B; color: #050508; padding: 16px 32px; font-weight: 700; font-family: 'Outfit', sans-serif; letter-spacing: 1px; text-transform: uppercase; border-radius: 0; position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
    .btn-primary::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: #FFF; transform: scaleX(0); transform-origin: right; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); z-index: 0; }
    .btn-primary:hover::before { transform: scaleX(1); transform-origin: left; }
    .btn-primary span { position: relative; z-index: 1; transition: color 0.4s; }
    .btn-primary:hover span { color: #050508; }
    .btn-outline { border: 1px solid rgba(255,255,255,0.2); color: #F5F5F0; padding: 14px 28px; font-weight: 600; font-family: 'Outfit', sans-serif; letter-spacing: 1px; text-transform: uppercase; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; }
    .btn-outline::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: #F5F5F0; z-index: -1; transform: scaleX(0); transform-origin: right; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
    .btn-outline:hover { color: #050508; border-color: #F5F5F0; }
    .btn-outline:hover::before { transform: scaleX(1); transform-origin: left; }
    .noise-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0.04; pointer-events: none; background-image: url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E'); z-index: 1; }
    .marquee-container { overflow: hidden; white-space: nowrap; background: #050508; padding: 24px 0; border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05); position: absolute; bottom: 0; width: 100%; }
    .marquee-content { display: inline-block; animation: marquee 25s linear infinite; color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.2); font-family: 'Outfit', sans-serif; font-weight: 800; letter-spacing: 4px; font-size: 1.5rem; text-transform: uppercase; }
    .card { background: linear-gradient(145deg, #0A0A0F, #050508); border: 1px solid rgba(255,255,255,0.05); padding: 32px; transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); position: relative; overflow: hidden; }
    .card::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: radial-gradient(circle at 50% 0%, rgba(232, 184, 75, 0.1), transparent 70%); opacity: 0; transition: opacity 0.5s; pointer-events: none; }
    .card:hover { transform: translateY(-12px); border-color: rgba(232, 184, 75, 0.3); box-shadow: 0 20px 40px rgba(0,0,0,0.8); }
    .card:hover::after { opacity: 1; }
    .card:hover .model-image { transform: scale(1.08); }
    .input-field { width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(255,255,255,0.2); color: #F5F5F0; padding: 16px 0; font-size: 1rem; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); outline: none; }
    .input-field:focus { border-bottom-color: #E8B84B; background: rgba(255,255,255,0.02); padding-left: 16px; }
  `}</style>
);

// ── 3. Custom Hooks
const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, isVisible] as const;
};

const useCountUp = (end: number, duration: number = 2000, isVisible: boolean) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);
  return count;
};

const useCursor = () => {
  useEffect(() => {
    const dot = document.querySelector('.cursor-dot') as HTMLElement;
    const ring = document.querySelector('.cursor-ring') as HTMLElement;
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    const handleMouseMove = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; dot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`; };
    const render = () => { ringX += (mouseX - ringX) * 0.15; ringY += (mouseY - ringY) * 0.15; if(ring) ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`; requestAnimationFrame(render); };
    window.addEventListener('mousemove', handleMouseMove);
    requestAnimationFrame(render);
    
    const interactables = document.querySelectorAll('a, button, input, textarea, select');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
    return () => { window.removeEventListener('mousemove', handleMouseMove); };
  }, []);
};

// ── 4. Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <nav style={{ position: 'fixed', top: 0, width: '100%', zIndex: 1000, background: scrolled ? 'rgba(10,10,15,1)' : 'rgba(10,10,15,0.85)', backdropFilter: 'blur(20px)', borderBottom: scrolled ? '1px solid #1E1E2E' : 'none', transition: 'all 0.3s' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '2px', fontFamily: 'Outfit' }}>
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0L0 24H5.5L12 11L18.5 24H24L12 0Z" fill="#E8B84B"/>
            <path d="M12 14L8 22H16L12 14Z" fill="#E8B84B" opacity="0.5"/>
          </svg>
          <div><span style={{ color: '#F5F5F0' }}>APEX</span><span style={{ color: '#E8B84B', fontWeight: 300, marginLeft: '6px' }}>MOTORS</span></div>
        </div>
        <ul className="nav-links" style={{ display: 'flex', gap: '32px' }}>
          {['Home', 'Models', 'Performance', 'Heritage', 'Contact'].map(item => (
            <li key={item}><a href={`#${item.toLowerCase()}`} className="nav-link">{item}</a></li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn-outline nav-links"><span>Book a Test Drive</span></button>
          <button className="mobile-menu-btn" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" style={{ display: 'none', color: '#E8B84B', zIndex: 1001, position: 'relative' }} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div id="mobile-menu" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', background: '#0A0A0F', zIndex: 1000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none', transition: 'opacity 0.4s ease-in-out' }}>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '32px', textAlign: 'center' }}>
          {['Home', 'Models', 'Performance', 'Heritage', 'Contact'].map((item, i) => (
            <li key={item} style={{ transform: menuOpen ? 'translateY(0)' : 'translateY(20px)', opacity: menuOpen ? 1 : 0, transition: `all 0.4s ease-in-out ${i * 0.1}s` }}>
              <a href={`#${item.toLowerCase()}`} className="nav-link" style={{ fontSize: '2rem', fontWeight: 700 }} onClick={() => setMenuOpen(false)}>{item}</a>
            </li>
          ))}
          <li style={{ transform: menuOpen ? 'translateY(0)' : 'translateY(20px)', opacity: menuOpen ? 1 : 0, transition: `all 0.4s ease-in-out 0.5s`, marginTop: '24px' }}>
            <button className="btn-primary" onClick={() => setMenuOpen(false)}><span>Book a Test Drive</span></button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#050508' }}>
      <div className="noise-overlay" aria-hidden="true"></div>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 70% 50%, rgba(232, 184, 75, 0.08) 0%, rgba(5, 5, 8, 0) 60%)', zIndex: 0 }} aria-hidden="true"></div>
      <div className="container hero-content" style={{ display: 'flex', width: '100%', zIndex: 2, position: 'relative' }}>
        <div className="hero-text" style={{ width: '60%' }} ref={ref}>
          <div className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
            <span style={{ color: '#E8B84B', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>The New Standard</span>
          </div>
          <h1 style={{ lineHeight: 1.1, marginBottom: '24px' }}>
            <div className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ fontSize: '106.96px', fontWeight: 900, color: '#F5F5F0', animationDelay: '0.2s', letterSpacing: '-2px' }}>PERFECTION</div>
            <div className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300, animationDelay: '0.3s', color: '#E8B84B', letterSpacing: '2px' }}>ENGINEERED FOR LEGENDS</div>
          </h1>
          <p className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ color: '#A3A3B3', fontSize: '1.1rem', maxWidth: '500px', marginBottom: '48px', lineHeight: 1.8, animationDelay: '0.4s', textAlign: 'justify' }}>
            At Apex Motors, every vehicle is a masterpiece of aerodynamic engineering and luxurious refinement. Built for those who demand nothing less than extraordinary.
          </p>
          <div className={`hero-buttons reveal up ${isVisible ? 'visible' : ''}`} style={{ display: 'flex', gap: '24px', alignItems: 'center', marginBottom: '60px', animationDelay: '0.5s' }}>
            <button className="btn-primary"><span>Explore Models</span></button>
            <button className="btn-outline"><span>Configure Yours</span></button>
          </div>
          <div className={`hero-stats reveal up ${isVisible ? 'visible' : ''}`} style={{ display: 'flex', gap: '40px', animationDelay: '0.6s' }}>
            <div><div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#F5F5F0' }}>340+</div><div style={{ color: '#A3A3B3', fontSize: '0.8rem' }}>Vehicles Delivered</div></div>
            <div><div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#F5F5F0' }}>98%</div><div style={{ color: '#A3A3B3', fontSize: '0.8rem' }}>Client Satisfaction</div></div>
            <div><div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#F5F5F0' }}>12+</div><div style={{ color: '#A3A3B3', fontSize: '0.8rem' }}>Championship Wins</div></div>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true" style={{ width: '40%', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div style={{ width: '110%', height: '320px', position: 'relative', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', zIndex: 1 }}>
            <img src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80" alt="Luxury car exterior" referrerPolicy="no-referrer" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #050508, transparent 50%, transparent)' }}></div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #050508, transparent 30%, transparent)' }}></div>
          </div>
          <div style={{ width: '85%', height: '240px', position: 'relative', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.8)', alignSelf: 'flex-start', marginTop: '-100px', border: '4px solid #050508', zIndex: 2 }}>
            <img src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80" alt="Apex Supercar Detail" referrerPolicy="no-referrer" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, filter: 'grayscale(20%)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #050508, transparent 30%, transparent)' }}></div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #050508, transparent 30%, transparent)' }}></div>
          </div>
          <div style={{ position: 'absolute', bottom: '-20px', width: '80%', height: '20px', background: 'rgba(232, 184, 75, 0.3)', filter: 'blur(15px)', borderRadius: '50%', alignSelf: 'center', zIndex: 0 }}></div>
        </div>
      </div>
    </section>
  );
};

const StatsTicker = () => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <section style={{ background: '#111118', padding: '60px 0', borderBottom: '1px solid #1E1E2E' }} ref={ref}>
      <div className="container stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', textAlign: 'center' }}>
        {[
          { num: 2.8, suffix: 's', label: '0-60mph' },
          { num: 650, suffix: ' BHP', label: 'Engine' },
          { num: 220, suffix: 'mph', label: 'Top Speed' },
          { num: 100, suffix: '%', label: 'Carbon Fiber' }
        ].map((stat, i) => (
          <div key={i} className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ animationDelay: `${i * 0.1}s`, borderRight: i < 3 ? '1px solid #1E1E2E' : 'none' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#E8B84B', marginBottom: '8px' }}>
              {stat.num === 2.8 ? '2.8' : useCountUp(stat.num, 2000, isVisible)}{stat.suffix}
            </div>
            <div style={{ color: '#A3A3B3', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Models = React.memo(() => {
  const [ref, isVisible] = useScrollReveal();
  const [activeColors, setActiveColors] = useState<number[]>([0, 0, 0]);

  const models = [
    { 
      name: 'Apex Phantom GT', 
      tag: 'GRAND TOURER',
      stats: '650 BHP · 0-60 in 2.8s · £185,000',
      description: 'The ultimate grand tourer blending blistering track performance with uncompromising cross-continental comfort.',
      featured: false, 
      variants: [
        { color: '#C0C0C0', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
        { color: '#8B0000', image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80' },
        { color: '#111111', image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80' }
      ]
    },
    { 
      name: 'Apex Vortex RS', 
      tag: 'TRACK EDITION',
      stats: '820 BHP · 0-60 in 2.1s · £295,000',
      description: 'A track-focused weapon engineered for pure aerodynamic efficiency and visceral driving dynamics.',
      featured: true, 
      variants: [
        { color: '#1E3A8A', image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=800&q=80' },
        { color: '#EAB308', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80' },
        { color: '#F8FAFC', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' }
      ]
    },
    { 
      name: 'Apex Solstice', 
      tag: 'LUXURY CRUISER',
      stats: '480 BHP · 0-60 in 3.4s · £142,000',
      description: 'Redefining luxury electric mobility with whisper-quiet operation and devastating instant torque.',
      featured: false, 
      variants: [
        { color: '#4B5563', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
        { color: '#166534', image: 'https://images.unsplash.com/photo-1503376713246-7562d38a11b2?auto=format&fit=crop&w=800&q=80' },
        { color: '#EA580C', image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=800&q=80' }
      ]
    }
  ];

  const handleColorSelect = (modelIndex: number, colorIndex: number) => {
    const newColors = [...activeColors];
    newColors[modelIndex] = colorIndex;
    setActiveColors(newColors);
  };

  return (
    <section id="models" style={{ padding: '140px 0', background: '#0A0A0F' }} ref={ref}>
      <div className="container">
        <div className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '100px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
            <span style={{ color: '#E8B84B', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>The Collection</span>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-1px' }}>OUR FLEET</h2>
        </div>
        <div className="models-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
          {models.map((model, i) => (
            <div key={i} className={`card reveal up ${isVisible ? 'visible' : ''}`} style={{ animationDelay: `${i * 0.15}s`, borderColor: model.featured ? 'rgba(232,184,75,0.5)' : 'rgba(255,255,255,0.05)', transform: model.featured ? 'scale(1.05)' : 'none', padding: 0, display: 'flex', flexDirection: 'column', borderRadius: '2px' }}>
              <div style={{ height: '300px', position: 'relative', overflow: 'hidden', backgroundColor: '#050508' }}>
                <img src={model.variants[activeColors[i]].image} alt={model.name} referrerPolicy="no-referrer" className="model-image" style={{ width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }} />
                <div style={{ position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px', background: 'rgba(5, 5, 8, 0.8)', padding: '8px 16px', borderRadius: '30px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {model.variants.map((variant, j) => (
                    <button 
                      key={j} 
                      onClick={() => handleColorSelect(i, j)}
                      style={{ 
                        width: '18px', 
                        height: '18px', 
                        borderRadius: '50%', 
                        background: variant.color, 
                        border: activeColors[i] === j ? '2px solid #FFF' : '2px solid transparent',
                        outline: 'none',
                        cursor: 'none',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        padding: 0,
                        transform: activeColors[i] === j ? 'scale(1.2)' : 'scale(1)'
                      }}
                      aria-label={`Select color ${j}`}
                    />
                  ))}
                </div>
              </div>
              <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '0.8rem', color: '#E8B84B', letterSpacing: '3px', marginBottom: '12px', textTransform: 'uppercase', fontWeight: 600 }}>{model.tag}</div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '16px', fontFamily: 'Outfit' }}>{model.name}</h3>
                <p style={{ color: '#F5F5F0', fontSize: '0.95rem', marginBottom: '20px', fontWeight: 500, letterSpacing: '1px' }}>{model.stats}</p>
                <p style={{ color: '#A3A3B3', fontSize: '1rem', lineHeight: 1.7, marginBottom: '32px', flex: 1 }}>{model.description}</p>
                <a href="#" className="nav-link" style={{ color: '#E8B84B', fontWeight: 600, alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>Discover More <span style={{ transition: 'transform 0.3s', display: 'inline-block' }}>→</span></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const RadialChart = ({ f, i, isVisible }: { f: any, i: number, isVisible: boolean }) => {
  const pctCount = useCountUp(f.pct, 1500, isVisible);
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = isVisible ? circumference - (f.pct / 100) * circumference : circumference;

  return (
    <div className={`reveal right ${isVisible ? 'visible' : ''}`} style={{ animationDelay: `${i * 0.15}s`, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: '#0A0A0F', padding: '24px 16px', borderRadius: '8px', border: '1px solid #1E1E2E' }}>
      <div style={{ position: 'relative', width: '80px', height: '80px', marginBottom: '16px' }}>
        <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="40" cy="40" r={radius} stroke="#1E1E2E" strokeWidth="6" fill="none" />
          <circle cx="40" cy="40" r={radius} stroke="#E8B84B" strokeWidth="6" fill="none" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)', transitionDelay: `${i * 0.15}s` }} strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, color: '#F5F5F0' }}>
          {pctCount}%
        </div>
      </div>
      <div style={{ fontWeight: 700, marginBottom: '8px', color: '#E8B84B' }}>{f.name}</div>
      <div style={{ color: '#A3A3B3', fontSize: '0.85rem', lineHeight: 1.5 }}>{f.desc}</div>
    </div>
  );
};

const Performance = React.memo(() => {
  const [ref, isVisible] = useScrollReveal();
  const features = [
    { name: 'Aerodynamics', desc: 'Active aero elements adapting in real-time.', pct: 94 },
    { name: 'Powertrain', desc: 'Hybrid V8 delivering instant torque.', pct: 98 },
    { name: 'Chassis', desc: 'Ultra-light carbon fiber monocoque.', pct: 92 },
    { name: 'Braking', desc: 'Carbon ceramic discs for ultimate stopping power.', pct: 96 }
  ];
  return (
    <section id="performance" style={{ padding: '140px 0', background: '#050508', position: 'relative' }} ref={ref}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1px', height: '100px', background: 'linear-gradient(to bottom, rgba(232,184,75,0), rgba(232,184,75,0.5))' }}></div>
      <div className="container perf-layout" style={{ display: 'flex', gap: '80px', alignItems: 'center' }}>
        <div style={{ flex: 1 }} className={`reveal left ${isVisible ? 'visible' : ''}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
            <span style={{ color: '#E8B84B', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Innovation</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '32px', lineHeight: 1.1, letterSpacing: '-1px' }}>ENGINEERED WITHOUT COMPROMISE</h2>
          <p style={{ color: '#A3A3B3', fontSize: '1.1rem', lineHeight: 1.8, textAlign: 'justify' }}>
            Every component is scrutinized, optimized, and perfected. We blend cutting-edge technology with artisanal craftsmanship to deliver a driving experience that defies physics.
          </p>
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
          {features.map((f, i) => (
            <RadialChart key={i} f={f} i={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
});

const Heritage = React.memo(() => {
  const [ref, isVisible] = useScrollReveal();
  const milestones = [
    { year: '2009', text: 'Founded in Stuttgart with a vision for track-bred supercars' },
    { year: '2013', text: 'First Apex GT wins Le Mans 24-hour endurance championship' },
    { year: '2018', text: 'Apex Phantom becomes the fastest road car under £200k' },
    { year: '2024', text: 'Launch of the all-electric Apex Solstice EV platform' }
  ];
  return (
    <section id="heritage" style={{ padding: '140px 0', position: 'relative', background: '#0A0A0F' }} ref={ref}>
      <div className="container">
        <div className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '100px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
            <span style={{ color: '#E8B84B', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Legacy</span>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-1px' }}>OUR HERITAGE</h2>
        </div>
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          <div className="timeline-line" style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'rgba(255,255,255,0.1)', transform: 'translateX(-50%)' }}>
            <div style={{ width: '100%', background: '#E8B84B', height: isVisible ? '100%' : '0%', transition: 'height 2.5s cubic-bezier(0.16, 1, 0.3, 1)' }}></div>
          </div>
          {milestones.map((m, i) => (
            <div key={i} className={`timeline-item reveal ${i % 2 === 0 ? 'left' : 'right'} ${isVisible ? 'visible' : ''}`} style={{ display: 'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', padding: '40px 0', position: 'relative', animationDelay: `${i * 0.2}s` }}>
              <div style={{ width: '45%', position: 'relative', padding: '32px', background: 'linear-gradient(145deg, #111118, #0A0A0F)', border: '1px solid rgba(255,255,255,0.05)', zIndex: 1, borderRadius: '2px' }}>
                <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '8rem', fontWeight: 900, color: '#E8B84B', opacity: 0.03, zIndex: -1, fontFamily: 'Outfit' }}>{m.year}</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#E8B84B', marginBottom: '16px', fontFamily: 'Outfit' }}>{m.year}</div>
                <p style={{ color: '#F5F5F0', lineHeight: 1.8, fontSize: '1.05rem' }}>{m.text}</p>
              </div>
              <div className="timeline-dot" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: '12px', height: '12px', background: '#0A0A0F', borderRadius: '50%', zIndex: 2, border: '2px solid #E8B84B', boxShadow: '0 0 15px rgba(232,184,75,0.5)' }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

const Testimonials = React.memo(() => {
  const [ref, isVisible] = useScrollReveal();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tests = [
    { q: "The Apex Phantom GT redefines what a grand tourer should be. It's brutally fast yet remarkably refined.", n: "James C.", t: "Automotive Journalist" },
    { q: "Owning the Vortex RS is like having a Le Mans prototype in your garage. Absolute perfection.", n: "Sarah W.", t: "Professional Driver" },
    { q: "The craftsmanship is unparalleled. Every detail feels bespoke and engineered with passion.", n: "Michael R.", t: "Collector" }
  ];
  useEffect(() => {
    if (paused) return;
    const int = setInterval(() => setActive(a => (a + 1) % tests.length), 4000);
    return () => clearInterval(int);
  }, [paused, tests.length]);
  return (
    <section style={{ padding: '140px 0', background: '#0A0A0F' }} ref={ref}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
          <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
          <span style={{ color: '#E8B84B', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Testimonials</span>
          <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
        </div>
        <h2 className={`reveal up ${isVisible ? 'visible' : ''}`} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '80px', letterSpacing: '-1px' }}>WHAT OUR CLIENTS SAY</h2>
        <div className={`testimonials-container reveal up ${isVisible ? 'visible' : ''}`} aria-live="polite" style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', minHeight: '250px' }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div aria-hidden="true" style={{ fontSize: '6rem', color: '#E8B84B', opacity: 0.1, position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', fontFamily: 'Outfit' }}>"</div>
          {tests.map((t, i) => (
            <div key={i} aria-hidden={active !== i} style={{ position: 'absolute', top: 0, left: 0, width: '100%', opacity: active === i ? 1 : 0, transform: `translateX(${active === i ? 0 : 40}px)`, transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)', pointerEvents: active === i ? 'auto' : 'none' }}>
              <p style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '32px', fontWeight: 300 }}>"{t.q}"</p>
              <div aria-label="5 out of 5 stars" style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
                {[1,2,3,4,5].map(s => <span aria-hidden="true" key={s} style={{ color: '#E8B84B', fontSize: '1.2rem' }}>★</span>)}
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.2rem', fontFamily: 'Outfit', letterSpacing: '1px' }}>{t.n}</div>
              <div style={{ color: '#A3A3B3', fontSize: '0.95rem', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '2px' }}>{t.t}</div>
            </div>
          ))}
        </div>
        <div role="tablist" aria-label="Testimonials" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '60px' }}>
          {tests.map((_, i) => (
            <button key={i} role="tab" aria-selected={active === i} aria-label={`View testimonial ${i + 1}`} onClick={() => setActive(i)} style={{ width: active === i ? '32px' : '12px', height: '12px', borderRadius: '6px', background: active === i ? '#E8B84B' : 'rgba(255,255,255,0.2)', transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}></button>
          ))}
        </div>
      </div>
    </section>
  );
});

const Contact = () => {
  const [ref, isVisible] = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" style={{ padding: '140px 0', background: '#050508', position: 'relative' }} ref={ref}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1px', height: '100px', background: 'linear-gradient(to bottom, rgba(232,184,75,0), rgba(232,184,75,0.5))' }}></div>
      <div className="container contact-layout" style={{ display: 'flex', gap: '80px' }}>
        <div style={{ flex: 1 }} className={`reveal left ${isVisible ? 'visible' : ''}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '40px', height: '1px', background: '#E8B84B' }}></div>
            <span style={{ color: '#E8B84B', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Experience</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '24px', letterSpacing: '-1px' }}>BOOK YOUR TEST DRIVE</h2>
          <p style={{ color: '#A3A3B3', marginBottom: '40px', lineHeight: 1.8, textAlign: 'justify', fontSize: '1.1rem' }}>Experience the pinnacle of automotive engineering. Schedule a private viewing and test drive at our Stuttgart headquarters.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '48px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '1.05rem' }}><span aria-hidden="true" style={{ color: '#E8B84B' }}>📍</span> Apex Motors HQ, Stuttgart, Germany</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '1.05rem' }}><span aria-hidden="true" style={{ color: '#E8B84B' }}>📞</span> +49 711 APEX 000</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '1.05rem' }}><span aria-hidden="true" style={{ color: '#E8B84B' }}>✉️</span> concierge@apexmotors.com</div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {[
              { name: 'Instagram', icon: <Instagram size={18} /> },
              { name: 'X', icon: <Twitter size={18} /> },
              { name: 'YouTube', icon: <Youtube size={18} /> }
            ].map(s => (
              <a href="#" aria-label={`Visit our ${s.name} page`} key={s.name} style={{ width: '48px', height: '48px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#F5F5F0', cursor: 'none', transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }} onMouseEnter={(e) => { e.currentTarget.style.background = '#E8B84B'; e.currentTarget.style.color = '#050508'; e.currentTarget.style.borderColor = '#E8B84B'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#F5F5F0'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div style={{ flex: 1 }} className={`reveal right ${isVisible ? 'visible' : ''}`}>
          {submitted ? (
            <div style={{ background: 'linear-gradient(145deg, #0A0A0F, #050508)', padding: '60px 40px', border: '1px solid rgba(232,184,75,0.3)', textAlign: 'center', borderRadius: '2px' }} role="alert">
              <div aria-hidden="true" style={{ fontSize: '4rem', color: '#E8B84B', marginBottom: '24px' }}>✓</div>
              <h3 style={{ fontSize: '2rem', marginBottom: '16px', fontFamily: 'Outfit' }}>Request Received</h3>
              <p style={{ color: '#A3A3B3', fontSize: '1.1rem', lineHeight: 1.6 }}>Our concierge will contact you shortly to confirm your appointment.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ background: 'linear-gradient(145deg, #0A0A0F, #050508)', padding: '48px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '32px', borderRadius: '2px' }}>
              <div className="form-grid">
                <input type="text" aria-label="Full Name" placeholder="Full Name" required className="input-field" />
                <input type="email" aria-label="Email Address" placeholder="Email Address" required className="input-field" />
                <input type="tel" aria-label="Phone Number" placeholder="Phone Number" className="input-field" />
                <select aria-label="Preferred Model" className="input-field" required style={{ color: '#A3A3B3' }}>
                  <option value="">Preferred Model</option>
                  <option value="gt">Apex Phantom GT</option>
                  <option value="rs">Apex Vortex RS</option>
                  <option value="ev">Apex Solstice</option>
                </select>
              </div>
              <input type="date" aria-label="Preferred Date" required className="input-field" style={{ color: '#A3A3B3' }} />
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}><span>Submit Request</span></button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = React.memo(() => (
  <footer style={{ background: '#050508', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '100px 0 40px', position: 'relative', overflow: 'hidden' }}>
    <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '15vw', fontWeight: 900, color: '#F5F5F0', opacity: 0.02, whiteSpace: 'nowrap', pointerEvents: 'none', fontFamily: 'Outfit' }}>APEX MOTORS</div>
    <div className="container">
      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px', marginBottom: '80px', position: 'relative', zIndex: 1 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '2px', marginBottom: '24px', fontFamily: 'Outfit' }}>
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0L0 24H5.5L12 11L18.5 24H24L12 0Z" fill="#E8B84B"/>
              <path d="M12 14L8 22H16L12 14Z" fill="#E8B84B" opacity="0.5"/>
            </svg>
            <div><span style={{ color: '#F5F5F0' }}>APEX</span><span style={{ color: '#E8B84B', fontWeight: 300, marginLeft: '6px' }}>MOTORS</span></div>
          </div>
          <p style={{ color: '#A3A3B3', fontSize: '0.95rem', lineHeight: 1.8 }}>Precision engineering for those who demand the extraordinary.</p>
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: '24px', fontFamily: 'Outfit', letterSpacing: '1px', textTransform: 'uppercase' }}>Models</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#A3A3B3', fontSize: '0.95rem' }}>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Phantom GT</a></li>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Vortex RS</a></li>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Solstice EV</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: '24px', fontFamily: 'Outfit', letterSpacing: '1px', textTransform: 'uppercase' }}>Company</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#A3A3B3', fontSize: '0.95rem' }}>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>About Us</a></li>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Careers</a></li>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Press</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: '24px', fontFamily: 'Outfit', letterSpacing: '1px', textTransform: 'uppercase' }}>Legal</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#A3A3B3', fontSize: '0.95rem' }}>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Privacy Policy</a></li>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Terms of Service</a></li>
            <li><a href="#" className="nav-link" style={{ display: 'inline-block' }}>Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '32px', display: 'flex', justifyContent: 'center', color: '#A3A3B3', fontSize: '0.85rem', position: 'relative', zIndex: 1 }}>
        <div>© 2024 Apex Motors. All rights reserved.</div>
      </div>
    </div>
  </footer>
));

const ScrollProgress = () => {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPct(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    // Call once to set initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '4px',
      width: `${scrollPct}%`,
      background: 'linear-gradient(90deg, #E8B84B, #FF4D00)',
      zIndex: 9999,
      transition: 'width 0.1s ease-out',
      boxShadow: '0 0 10px rgba(232, 184, 75, 0.5)'
    }} />
  );
};

// ── 5. Main App Component
export default function App() {
  useCursor();
  return (
    <>
      <GlobalStyles />
      <ScrollProgress />
      <div className="cursor-dot" aria-hidden="true"></div>
      <div className="cursor-ring" aria-hidden="true"></div>
      <Navbar />
      <Hero />
      <StatsTicker />
      <Models />
      <Performance />
      <Heritage />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
