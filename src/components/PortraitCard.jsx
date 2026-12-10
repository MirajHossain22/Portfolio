import { useEffect, useRef } from 'react';
import portrait from '../assets/cv-photo-cutout.webp';
import objectsSheet from '../assets/portrait-objects.webp';
import './portrait.css';

const objects = [
  ['globe', 'Wireframe globe with orbit'],
  ['gear', 'Mechanical gear'],
  ['chat', 'Speech bubble'],
  ['shield', 'Security shield'],
  ['code', 'Code brackets'],
  ['robot', 'AI robot'],
  ['server', 'Server rack'],
  ['database-cpu', 'Database and microchip'],
  ['cloud', 'Cloud upload'],
];

export default function PortraitCard() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const icons = [...stage.querySelectorAll('.portrait-object')];
    const badges = [...stage.querySelectorAll('.portrait-badge')];
    const portraitElement = stage.querySelector('.portrait-person');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let last = performance.now();
    let angle = 0;
    let scroll = window.scrollY;
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    // Cached layout values: reading clientWidth/getBoundingClientRect every frame forces layout.
    let rx = 0;
    let ry = 0;
    let stageRect = stage.getBoundingClientRect();
    const measure = () => {
      rx = Math.min(stage.clientWidth * .45, 225);
      ry = Math.min(stage.clientHeight * .48, 275);
      stageRect = stage.getBoundingClientRect();
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stage);

    // Hover state tracked by events instead of element.matches(':hover') every frame.
    const hovered = new WeakSet();
    const hoverTargets = [...icons, ...badges];
    const onEnter = (e) => hovered.add(e.currentTarget);
    const onLeave = (e) => hovered.delete(e.currentTarget);
    hoverTargets.forEach((el) => {
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointerleave', onLeave);
    });

    const onPointerMove = (event) => {
      stageRect = stage.getBoundingClientRect();
      const rect = stageRect;
      targetX = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
      targetY = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
    };
    const onPointerLeave = () => { targetX = 0; targetY = 0; };

    icons.forEach((icon) => { icon.style.zIndex = '5'; });

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      if (!reduceMotion.matches) angle -= dt * .055;
      scroll += (window.scrollY - scroll) * .1;
      mouseX += (targetX - mouseX) * .1;
      mouseY += (targetY - mouseY) * .1;
      const total = reduceMotion.matches ? 0 : angle - scroll * .0012;

      icons.forEach((icon, index) => {
        const theta = total + index * Math.PI * 2 / icons.length - 2.2;
        const front = (Math.sin(theta) + 1) / 2;
        const x = Math.cos(theta) * rx - mouseX * 12;
        const y = Math.sin(theta) * ry - mouseY * 10;
        const scale = (hovered.has(icon) ? 1.2 : 1) * (.88 + front * .18);
        icon.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      });

      if (!reduceMotion.matches) {
        portraitElement.style.transform = `translateX(-50%) translate3d(${mouseX * 7}px, ${mouseY * 5 - Math.min(scroll * .025, 35)}px, 0)`;
        badges.forEach((badge, index) => {
          const bob = Math.sin(now * .002 + index * 1.4) * 4;
          badge.style.translate = `${mouseX * (16 + index * 3)}px ${mouseY * (12 + index * 2) + bob - (hovered.has(badge) ? 8 : 0)}px`;
        });
      }
      frame = requestAnimationFrame(tick);
    };

    // Run the loop (and CSS animations) only while the portrait is on screen and the tab is visible.
    let onScreen = true;
    const start = () => {
      if (frame || !onScreen || document.hidden) return;
      last = performance.now();
      stage.classList.remove('is-paused');
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      stage.classList.add('is-paused');
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start(); else stop();
    }, { rootMargin: '100px' });
    io.observe(stage);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave);
    start();
    return () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      hoverTargets.forEach((el) => {
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
      });
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div ref={stageRef} className="portrait-scene" aria-label="Portrait of Miraj Hossain with orbiting AI and software objects">
      <div className="portrait-slide-card" aria-hidden="true">
        <div className="portrait-slide-content">
          <span className="portrait-slide-word">AI</span>
          <span className="portrait-slide-word">Engineer</span>
          <span className="portrait-slide-word">AI</span>
        </div>
      </div>
      <div className="portrait-glass-cube" aria-hidden="true">
        <div className="portrait-cube-shadow" />
        <div className="portrait-cube-blur"><div className="portrait-cube-inner">
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((side) => <i key={side} className={`portrait-cube-face portrait-cube-${side}`} />)}
        </div></div>
        <div className="portrait-cube-outer">
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((side) => <i key={side} className={`portrait-cube-face portrait-cube-${side}`} />)}
        </div>
        <div className="portrait-cube-light" />
      </div>
      {objects.map(([name, label]) => (
        <div key={name} className={`portrait-object object-${name}`} title={label} aria-hidden="true">
          <span className="portrait-object-face" style={{ backgroundImage: `url(${objectsSheet})` }} />
        </div>
      ))}
      <img className="portrait-person" src={portrait} alt="Miraj Hossain wearing a dark blazer and AIUB lanyard" />
      <div className="portrait-badge badge-code">agent.run(<span>"build-ideas"</span>)</div>
      <div className="portrait-badge badge-request"><span className="badge-check">✓</span> Building with AI</div>
      <div className="portrait-badge badge-host"><strong>Full-stack</strong><small>web · AI · systems</small></div>
      <div className="portrait-badge badge-model"><strong>React · Python · AI</strong><small>from idea to product</small></div>
      <div className="portrait-nameplate"><span><strong>Miraj Hossain</strong><small>AI Engineer &amp; Full-Stack Developer · Dhaka, BD</small></span></div>
    </div>
  );
}
