import { useState } from 'react';
import { ArrowUpRight, Mail, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({name:'',email:'',message:''});
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:zahraarshadrahimi@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <section className="section section-muted" id="contact"><div className="section-wrap contact-layout">
    <Reveal className="contact-copy"><span className="eyebrow">GET IN TOUCH</span><h2>Have an idea?<br/><em>Let's make it real.</em></h2><p>Have a project, website idea or tutoring question? Send me a message. I'd love to hear what you're working on.</p><a className="email-link" href="mailto:zahraarshadrahimi@gmail.com"><Mail size={18}/> zahraarshadrahimi@gmail.com <ArrowUpRight size={16}/></a><div className="contact-availability"><span className="status-dot"/> Currently open to opportunities</div></Reveal>
    <Reveal delay={.12}><form className="contact-form" onSubmit={submit}><div className="form-heading"><span>01 — YOUR MESSAGE</span><strong>Tell me about it.</strong></div><label htmlFor="name">Your name</label><input id="name" name="name" value={form.name} onChange={update} placeholder="Jane Smith" required/><label htmlFor="email">Email address</label><input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="jane@example.com" required/><label htmlFor="message">How can I help?</label><textarea id="message" name="message" value={form.message} onChange={update} placeholder="Tell me a little about your project..." rows="5" required/><button className="button button-primary submit-button" type="submit">Send message <Send size={16}/></button>{sent&&<p className="form-feedback"><CheckCircle2 size={16}/> Your email app should open with your message ready to send.</p>}</form></Reveal>
  </div></section>;
}
