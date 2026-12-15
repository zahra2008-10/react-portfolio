import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-glow" />
      <motion.div className="hero-copy" initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, ease: 'easeOut' }}>
        <div className="availability"><span className="status-dot"/> AVAILABLE FOR PROJECTS & TUTORING</div>
        <p className="hero-kicker">HELLO, I'M ZAHRA</p>
        <h1>I build digital<br/>experiences that<br/><em>make an impact.</em></h1>
        <p className="hero-description">I'm a Front-End Developer creating clean, responsive and user-friendly websites. I also enjoy helping students learn web development and languages.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={17}/></a>
          <a className="button button-ghost" href="#projects">Explore my work</a>
        </div>
        <div className="hero-socials"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><span>Scroll to explore <ArrowDown size={14}/></span></div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1, delay: .15 }}>
        <div className="portrait-frame">
          <img src="/images/girl.jpg" alt="Zahra working at her laptop" onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement.classList.add('portrait-fallback'); }} />
          <div className="portrait-fallback-content"><span>ZA</span><small>CREATIVE MIND · DEVELOPER</small></div>
          <div className="portrait-caption"><span>FRONT-END DEVELOPER</span><strong>Turning ideas<br/>into interfaces.</strong><small>HTML · CSS · JS · REACT</small></div>
        </div>
        <div className="floating-note"><span className="note-star">✳</span><div><strong>Curious by nature</strong><small>Always learning, always building.</small></div></div>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
      </motion.div>
    </section>
  );
}
