import { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';

// Short (under 1 second) loading screen with the MJ logo instead of the old 3D cube.
export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    const start = Date.now();
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      const wait = Math.max(0, 700 - (Date.now() - start));
      setTimeout(() => { setLeaving(true); setTimeout(() => setGone(true), 450); }, wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const safety = setTimeout(finish, 1500); // never wait longer than this
    return () => { clearTimeout(safety); window.removeEventListener('load', finish); };
  }, []);

  if (gone) return null;
  return (
    <div className={`preloader${leaving ? ' preloader--leaving' : ''}`} aria-hidden="true">
      <div className="preloader__logo">
        <span className="preloader__ring"></span>
        <Logo size={84} className="preloader__img" />
      </div>
      <div className="preloader__bar"><span></span></div>
    </div>
  );
}
