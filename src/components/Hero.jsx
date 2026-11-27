import { useEffect, useRef, useState } from 'react';
import RichText from './RichText.jsx';
import Socials from './Socials.jsx';
import { IconZap, IconShield, IconCheck, IconPin, IconArrowDown } from './Icons.jsx';

export default function Hero({ settings }) {
  const stackRef = useRef(null);
  const cardRef = useRef(null);
  const [clock, setClock] = useState('PKT 00:00:00');

  // live Sukkur clock (PKT)
  useEffect(() => {
    const tick = () => {
      const t = new Intl.DateTimeFormat([], { timeZone: 'Asia/Karachi', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
      setClock(`PKT ${t}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // 3D tilt on the hero card
  useEffect(() => {
    const stack = stackRef.current, card = cardRef.current;
    if (!stack || !card) return;
    const move = (e) => {
      const r = stack.getBoundingClientRect();
      const cx = r.width / 2, cy = r.height / 2;
      const rotX = (((e.clientY - r.top) - cy) / cy) * -12;
      const rotY = (((e.clientX - r.left) - cx) / cx) * 12;
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
    };
    const leave = () => { card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'; };
    stack.addEventListener('mousemove', move);
    stack.addEventListener('mouseleave', leave);
    return () => { stack.removeEventListener('mousemove', move); stack.removeEventListener('mouseleave', leave); };
  }, []);

  return (
    <>
      <section id="hero" className="hero">
            <div className="hero__inner">
              <div className="hero__copy">
                <div className="hero__badge">
                  <span className="hero__badge-dot"></span>
                  <span className="hero__badge-text">AVAILABLE FOR MERN STACK WORK &bull; 2026</span>
                </div>
                <div className="hero__hello">
                  <span className="hero__hello-text">Hello, I'm</span>
                  <span className="hero__hello-line"></span>
                </div>
                <h1 className="hero__name">
                  <span className="hero__name-line">Muhammad</span>
                  <span className="hero__name-line hero__name-line--accent">
                    <em>Jawad</em>{' '}
                    <span className="hero__name-spark">✦</span>
                  </span>
                </h1>
                <div className="hero__role">
                  <span className="hero__role-icon"><IconZap size={18} /></span>
                  <span className="hero__role-label">MERN Stack Developer &bull; Sukkur, PK</span>
                  <span className="hero__role-rule"></span>
                </div>
                <p className="hero__lead"><RichText text={settings.heroLead} /></p>
                <div className="hero__cta">
                  <a href="#contact" className="btn btn--primary btn--lg">
                    <span className="btn__text">Let's Connect</span>
                    <span className="btn__shine"></span>
                  </a>
                  <a href="#projects" className="btn btn--outline btn--lg">
                    <span className="btn__text">View Projects</span>
                  </a>
                </div>
                <Socials settings={settings} className="hero__socials" size={19} />
                <div className="hero__stats">
                  <div className="hero__stat">
                    <span className="hero__stat-num">100%</span>
                    <span className="hero__stat-lbl">Clean Code</span>
                  </div>
                  <div className="hero__stat hero__stat--rating">
                    <div className="hero__stars">★★★★★</div>
                    <span className="hero__stat-lbl">Dedication &bull; 5.0</span>
                  </div>
                  <div className="hero__stat">
                    <span className="hero__stat-num">MERN</span>
                    <span className="hero__stat-lbl">Specialist</span>
                  </div>
                </div>
              </div>
              <div className="hero__visual">
                <div className="stack" id="heroStack" ref={stackRef}>
                  <div className="stack__card stack__card--1" ref={cardRef}>
                    <div className="stack__photo-wrap">
                      <img src={settings.profileImage} alt="Muhammad Jawad - MERN Stack Developer" className="stack__img" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'; }} />
                      <div className="stack__photo-overlay"></div>
                      <div className="stack__chip">&lt;mern_developer /&gt;</div>
                    </div>
                    <div className="stack__meta">
                      <div className="stack__name-row">
                        <div>
                          <h3 className="stack__name">Muhammad Jawad</h3>
                          <p className="stack__role">MERN Stack Developer</p>
                        </div>
                        <div className="stack__verified" title="Verified MERN Stack Developer"><IconCheck size={16} /></div>
                      </div>
                      <div className="stack__pills">
                        <span className="s-pill react">React.js</span>
                        <span className="s-pill node">Node.js</span>
                        <span className="s-pill mongo">MongoDB</span>
                        <span className="s-pill express">Express.js</span>
                        <span className="s-pill python">Python</span>
                      </div>
                    </div>
                    <div className="stack__badge stack__badge--top">
                      <span><IconZap size={14} /> High Performance</span>
                    </div>
                    <div className="stack__badge stack__badge--bot">
                      <span><IconShield size={14} /> REST &amp; JWT Secure</span>
                    </div>
                  </div>
                  <div className="stack__card stack__card--2">
                    <div className="card-mini-head"><IconPin size={15} /> {settings.location}</div>
                    <div className="card-mini-clock" id="heroClock">{clock}</div>
                    <p className="card-mini-sub">Saylani S.M.I.T &bull; IBA Sukkur</p>
                  </div>
                  <div className="stack__card stack__card--3"></div>
                </div>
              </div>
            </div>
            <a href="#about" className="hero__scroll" aria-label="Scroll down">
              <span className="hero__scroll-mouse">
                <span className="hero__scroll-wheel"></span>
              </span>
              <span className="hero__scroll-arrow"><IconArrowDown size={16} /></span>
            </a>
          </section>
    </>
  );
}
