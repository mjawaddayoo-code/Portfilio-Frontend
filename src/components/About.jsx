import RichText from './RichText.jsx';
import { IconZap, IconShield, IconCheck } from './Icons.jsx';

export default function About({ settings }) {
  return (
    <>
      <section id="about" className="section about">
            <div className="section__inner">
              <div className="block-head">
                <div className="block-head__side">
                  <span className="block-head__label">BIOGRAPHY // 01</span>
                  <div className="block-head__line"></div>
                </div>
                <h2 className="block-head__title">About Muhammad Jawad &amp; <em>The Vision</em></h2>
              </div>
              <div className="about__grid">
                <div className="about__copy">
        {(settings.about || []).map((para, i) => (
          <p key={i} className={i === 0 ? 'about__lead' : undefined}><RichText text={para} /></p>
        ))}
                  <div className="about__highlights-row">
                    <div className="about__highlight-item">
                      <span className="hl-icon"><IconZap size={22} /></span>
                      <div>
                        <strong>End-to-End MERN</strong>
                        <p>From schema modeling to responsive user interfaces.</p>
                      </div>
                    </div>
                    <div className="about__highlight-item">
                      <span className="hl-icon"><IconShield size={22} /></span>
                      <div>
                        <strong>Secure &amp; Resilient</strong>
                        <p>Token-based JWT auth, sanitized queries, rate-limiting.</p>
                      </div>
                    </div>
                  </div>
                  <div className="about__signature">
                    <div className="about__sign">Muhammad Jawad</div>
                    <div className="about__sig-meta">
                      <span className="about__sig-title">MERN Stack Developer</span>
                      <span className="about__sig-stamp"><IconCheck size={14} /> Verified Developer</span>
                    </div>
                  </div>
                </div>
                <div className="about__card-panel">
                  <div className="about__stat-box">
                    <div className="stat-circle">
                      <span className="stat-circle-num">100%</span>
                    </div>
                    <div className="stat-circle-text">
                      <h4>Commitment to Quality</h4>
                      <p>Clean code, modular folder structures, and high responsiveness across all devices.</p>
                    </div>
                  </div>
                  <div className="about__info-list">
                    <div className="info-row">
                      <span className="info-lbl">Location:</span>
                      <span className="info-val">{settings.location}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">Education:</span>
                      <span className="info-val">Islamia College Sukkur (Eng.)</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">Certifications:</span>
                      <span className="info-val">Saylani (S.M.I.T) &bull; IBA Sukkur</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">Core Stack:</span>
                      <span className="info-val">React, Node, Express, MongoDB</span>
                    </div>
                    <div className="info-row">
                      <span className="info-lbl">Availability:</span>
                      <span className="info-val live-green">● {settings.availability}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}
