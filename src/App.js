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
      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About/>
      </section>

      <section id="resume">
        <Resume/>
      </section>

      <section id="skills">
        <Skills/>
      </section>

      <section id="projects">
        <Projects/>
      </section>

      <section id="contact">
        <Contact/>
      </section>
      
    </div>
  )
  
}

export default App;
