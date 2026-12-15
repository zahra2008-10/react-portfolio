import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = ['Home', 'About', 'Skills', 'Projects', 'Services', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={close}>Z<span>.</span></a>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={close}>{link}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
        {open ? <X/> : <Menu/>}
      </button>
    </header>
  );
}
