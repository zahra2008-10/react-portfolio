import { ArrowUpRight } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home">Z<span>.</span></a><p>Designed & built with care by Zahra. © {new Date().getFullYear()}</p><div><a href="#home">Back to top <ArrowUpRight size={14}/></a></div></div></footer>;
}
