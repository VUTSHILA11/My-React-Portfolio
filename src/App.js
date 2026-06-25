import './App.css';
import Home from './components/Home/home.jsx'
import Header from './components/Header/Header.jsx'; 
import About from './components/About/About.jsx';
import Resume from './components/Resume/Resume.jsx';
import Skills from './components/Skills/Skills.jsx';
import Projects from './components/Projects/Projects.jsx';
import Contact from './components/Contact/Contact.jsx';

function App() {
  return (
    <div>
      <Header/>
      <section id="Home">
        <Home />
      </section>

      <section id="About">
        <About/>
      </section>

      <section id="Resume">
        <Resume/>
      </section>

      <section id="Skills">
        <Skills/>
      </section>

      <section id="Projects">
        <Projects/>
      </section>

      <section id="Contact">
        <Contact/>
      </section>
      
    </div>
  )
}

export default App;
