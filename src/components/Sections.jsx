import { ArrowUpRight, Code2, GraduationCap, Heart, Figma, Github, Monitor, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { projects, skills, services } from '../data';
import Reveal from './Reveal';

export function About() {
  const cards = [{icon: Code2, title:'Front-End', sub:'Developer'}, {icon: GraduationCap, title:'Online', sub:'Tutor'}, {icon:Heart, title:'Lifelong', sub:'Learner'}];
  return <section className="section section-muted" id="about"><div className="section-wrap">
    <Reveal className="section-heading centered"><span className="eyebrow">A LITTLE ABOUT ME</span><h2>Design-minded developer.<br/><em>Curious problem solver.</em></h2><p>I enjoy turning ideas into clean, responsive and user-friendly websites. I'm continuously learning new technologies and improving my craft.</p></Reveal>
    <div className="about-cards">{cards.map(({icon:Icon,title,sub},i)=><Reveal delay={i*.1} className="about-card" key={title}><span className="icon-tile"><Icon/></span><div><strong>{title}</strong><small>{sub}</small></div></Reveal>)}</div>
  </div></section>;
}

export function Skills() {
  const tools = [{icon:Github,name:'GitHub',desc:'Version control'}, {icon:Figma,name:'Figma',desc:'UI design & prototyping'}, {icon:Monitor,name:'VS Code',desc:'Development environment'}];
  return <section className="section" id="skills"><div className="section-wrap">
    <Reveal className="section-heading"><span className="eyebrow">MY TOOLKIT</span><h2>Skills that bring<br/><em>ideas to life.</em></h2><p>Technologies and tools I use to create useful digital experiences.</p></Reveal>
    <div className="skills-grid">{skills.map((skill,i)=><Reveal className="skill-card" delay={i*.08} key={skill.name}><div className="skill-top"><span className="skill-symbol">{skill.symbol}</span><span className="skill-level">{skill.level}</span></div><h3>{skill.name}</h3><p>{skill.detail}</p><div className="progress"><span style={{'--progress':skill.level}}/></div></Reveal>)}</div>
    <div className="tools-row"><h3>Tools I work with</h3><div className="tools-grid">{tools.map(({icon:Icon,name,desc})=><div className="tool-item" key={name}><Icon/><div><strong>{name}</strong><small>{desc}</small></div><ArrowUpRight size={15}/></div>)}</div></div>
  </div></section>;
}

export function Projects() {
  return <section className="section section-muted" id="projects"><div className="section-wrap">
    <Reveal className="section-heading centered"><span className="eyebrow">SELECTED WORK</span><h2>Some things I've <em>built.</em></h2><p>A selection of projects exploring responsive layouts, front-end functionality and modern user interfaces.</p></Reveal>
    <div className="projects-grid">{projects.map((project,i)=><Reveal className="project-card" delay={(i%2)*.08} key={project.title}>
      <a className="project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><img src={project.image} alt={`${project.title} preview`} onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-placeholder');}}/><span className="image-placeholder-label">{project.type}</span><span className="image-open"><ExternalLink size={18}/></span></a>
      <div className="project-info"><div className="project-title-row"><div><span className="project-index">0{i+1} / PROJECT</span><h3>{project.title}</h3></div><a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}><ArrowUpRight/></a></div><p>{project.description}</p><div className="tag-row">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
    </Reveal>)}</div>
  </div></section>;
}

export function Services() {
  return <section className="section" id="services"><div className="section-wrap"><Reveal className="section-heading"><span className="eyebrow">HOW I CAN HELP</span><h2>Thoughtful work.<br/><em>Meaningful results.</em></h2><p>From the first idea to the final detail, I focus on building experiences people enjoy using.</p></Reveal>
    <div className="services-grid">{services.map((service,i)=><Reveal className="service-card" delay={(i%2)*.08} key={service.number}><span className="service-number">{service.number}</span><span className="service-icon">{service.icon}</span><h3>{service.title}</h3><p>{service.description}</p><span className="service-line"/></Reveal>)}</div>
    <div className="tutor-note"><Sparkles size={18}/><span>Interested in learning? <a href="https://www.teacheron.com/tutor/e2if?source=home_link" target="_blank" rel="noreferrer">Visit my tutoring profile <ArrowUpRight size={14}/></a></span></div>
  </div></section>;
}
