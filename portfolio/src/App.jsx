import './App.css'

function App(){
  return(
    <div className="portfolio">
      <nav  className="navbar">
        <h2 className="logo">Shibam</h2>
        <div className="nav-links">
          <a href="#about">About</a>
           <a href="#projects">Projects</a>
           <a href="#contact">Contact</a>
           </div>
           <a href="#contact" className="nav-button">Let's talk</a>
           </nav>
           <main className="hero">
            <div className="herocontent">
              <p className="availability">
                <span className="dot"></span>
                OPEN TO INTERNSHIP OPPORTUNITIES
                </p>
                <h1>
                  Hi,I'm Shibam.
                  <br/>
                    I build things for
                    <br/>
                    <span>the web</span>
                    </h1>
                    <p className="intro">
                      I'm an Aspiring Full Stack Developer exploring the world of web development.I enjoy
                      turning ideas into functional and meaningful digital experiences.
                      </p>
                      <div className="hero-buttons">
                        <a href="#projects" className="primary-buttons">
                          Explore My Work 
                          </a>
                          <a href="#contact" className="secondary-buttons">
                            Get in touch
                            </a>
                            </div>
                          </div>  
                           <div className="hero-image">
                            <img src="/profile.jpeg" alt="Shibam"/>
                            <p> Aspiring Full Stack Developer</p>
                            </div>
                            </main>
                            {/* ABOUT SECTION */}

<section className="about" id="about">

  <p className="section-label">01 — ABOUT ME</p>

  <h2>
    A little about <span>me.</span>
  </h2>

  <p className="about-text">
    I'm Shibam, an aspiring Full-Stack Developer
    passionate about creating websites and web
    applications.

    I'm currently learning frontend and backend
    development, working with technologies like
    HTML, CSS, JavaScript, React, Node.js,
    Express.js and MongoDB.

    I enjoy learning new things, solving problems
    and turning ideas into real projects.
  </p>

</section>
{/* SKILLS SECTION */}

<section className="skills" id="skills">

  <p className="section-label">02 — MY TOOLKIT</p>

  <h2>
    Technologies I <span>work with.</span>
  </h2>

  <div className="skills-grid">

    <div className="skill-card">
      <h3>Frontend</h3>
      <p>HTML · CSS · JavaScript · React</p>
    </div>

    <div className="skill-card">
      <h3>Backend</h3>
      <p>Node.js · Express.js</p>
    </div>

    <div className="skill-card">
      <h3>Database</h3>
      <p>MongoDB</p>
    </div>

  </div>

</section>
{/* PROJECTS SECTION */}

<section className="projects" id="projects">

  <p className="section-label">03 — SELECTED WORK</p>

  <h2>
    Things I've <span>built.</span>
  </h2>

  <p className="projects-intro">
    A few projects I've worked on while learning
    and exploring web development.
  </p>

  <div className="projects-grid">

    <div className="project-card">
      <div className="project-image">
        <img src="/calculator.png" alt="Calculator project" />
      </div>

      <div className="project-info">
        <p className="project-number">01 / FRONTEND</p>
        <h3>Calculator</h3>
        <p>
          A functional calculator built with React,
          featuring essential arithmetic operations
          and a clean user interface.
        </p>

        <div className="project-tech">
          <span>React</span>
          <span>CSS</span>
          <span>JavaScript</span>
        </div>

        <div className="project-links">
          <a href="https://calculator-app-portfolio.vercel.app"
             target="_blank" rel="noopener noreferrer">
            Live Demo ↗
          </a>
          <a href="https://github.com/shibam-builds/calculator-app"
             target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </div>

    <div className="project-card">
      <div className="project-image">
        <img src="/the-last-room.png" alt="THE LAST ROOM storefront" />
      </div>

      <div className="project-info">
        <p className="project-number">02 / FRONTEND</p>
        <h3>THE LAST ROOM</h3>
        <p>
          A boutique-inspired footwear storefront
          featuring product browsing, search,
          category filters, wishlist and shopping cart.
        </p>

        <div className="project-tech">
          <span>React</span>
          <span>CSS</span>
          <span>JavaScript</span>
        </div>

        <div className="project-links">
          <a href="https://shoe-shop-card.vercel.app"
             target="_blank" rel="noopener noreferrer">
            Live Demo ↗
          </a>
          <a href="https://github.com/shibam-builds/shoe-shop"
             target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </div>

  </div>
  <div className="project-card">
  <div className="project-image">
    <img src="/portfolio.png" alt="Personal portfolio" />
  </div>

  <div className="project-info">
    <p className="project-number">03 / PERSONAL PROJECT</p>
    <h3>Personal Portfolio</h3>
    <p>
      My personal portfolio showcasing my skills,
      projects and journey as an aspiring Full Stack Developer.
    </p>

    <div className="project-tech">
      <span>React</span>
      <span>CSS</span>
      <span>JavaScript</span>
    </div>

    <div className="project-links">
      <a href="/" target="_blank" rel="noopener noreferrer">
        Live Demo ↗
      </a>
      <a href="https://github.com/shibam-builds" target="_blank" rel="noopener noreferrer">
        GitHub ↗
      </a>
    </div>
  </div>
</div>

</section>


{/* CONTACT SECTION */}

<section className="contact" id="contact">

  <p className="section-label">04 — GET IN TOUCH</p>

  <h2>
    Let's work <span>together.</span>
  </h2>

  <p className="contact-text">
    I'm always open to new opportunities,
    collaborations and meaningful conversations.
    Feel free to connect with me.
  </p>
<div className="contact-links">

  <a
    href="https://www.linkedin.com/in/shibam-ghosh-471335430/"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-link"
  >
    LinkedIn ↗
  </a>

  <a
    href="mailto:ghoshshibam87@gmail.com"
    className="contact-link"
  >
    Email Me ↗
  </a>
<a href="https://github.com/shibam-builds" target="_blank"rel='noopener noreferrer'className='contact-link'>Github ↗ </a>
</div>
</section>
{/* FOOTER */}

<footer className="footer">

  <h3>Shibam.</h3>

  <p>Aspiring Full-Stack Developer</p>

  <div className="footer-bottom">
    © 2026 Shibam Ghosh. Built with curiosity.
  </div>

</footer>
                            </div>

                        
  


           
           
            )
}
export default App