import Header from './components/Header';
import Hero from './components/Hero';
import { About, Skills, Projects, Services } from './components/Sections';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return <><Header/><main><Hero/><About/><Skills/><Projects/><Services/><Contact/></main><Footer/></>;
}
