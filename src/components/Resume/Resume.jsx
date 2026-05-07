import React, { useState } from 'react';
import './resume.css';

function Resume() {
  /* ALL CARDS START CLOSED */
  const [eduOpen, setEduOpen] = useState(false);
  const [dosmaOpen, setDosmaOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [emptyOpen, setEmptyOpen] = useState(false);

  return (
    <div className="resume">
      <div className="title">
        <h1>My Resume My Experience</h1>
      </div>

      <div className="resume-grid">

        {/* EDUCATION COLUMN */}
        <div className="column">
          <h3>Education</h3>

          {/* Belgium Campus */}
          <div className="card">
            <div className="card-header">
              <span>Belgium Campus ITversity</span>
              <button onClick={() => setEduOpen(!eduOpen)}>
                {eduOpen ? "-" : "+"}
              </button>
            </div>

            {eduOpen && (
              <div className="card-body">
                <div className="row">
                  <p className="row">
                    <span>Technical Foundation</span>
                    <span>2024–2027</span>
                  </p>
                </div>
                <p>
                  Diploma in Information Technology (Software Development) with a solid foundation in software 
                  engineering principles, including object-oriented programming, system analysis and design, and database 
                  management. Knowledge of algorithms, application architecture, and full-stack development across web and 
                  desktop environments. Proficient in technologies such as HTML &CSS, JavaScript, React, C#, and SQL Server, with an 
                  understanding of building scalable and maintainable software solutions. Strong analytical and problem-solving 
                  skills applied to designing efficient systems based on user and business requirements.
                </p>
              </div>
            )}
          </div>

          {/* Dosma Consulting */}
          <div className="card small">
            <div className="card-header">
              <span>Dosma Communications</span>
              <button onClick={() => setDosmaOpen(!dosmaOpen)}>
                {dosmaOpen ? "-" : "+"}
              </button>
            </div>

            {dosmaOpen && (
              <div className="card-body">
                <p className="row">
                  <span>IT Technical Support Learner</span>
                  <span>May 2023–October 2024</span></p>
                <p>Developed a strong foundation in IT technical support principles, including computer hardware, operating 
                  systems, software installation, network maintenance, and system administration. Gained knowledge of 
                  troubleshooting methodologies, cybersecurity practices, and maintaining reliable IT environments through 
                  system updates, backups, and antivirus management. Built analytical and problem-solving skills through 
                  understanding how technical support processes contribute to efficient system performance and user support 
                  within organizational environments.</p>
              </div>
            )}
          </div>
        </div>

        {/* EXPERIENCE COLUMN */}
        <div className="column">
          <h3>Experience</h3>

          {/* Belgium Campus ITversity */}
          <div className="card small">
            <div className="card-header">
              <span>Belgium Campus ITversity</span>
              <button onClick={() => setEmptyOpen(!emptyOpen)}>
                {emptyOpen ? "-" : "+"}
              </button>
            </div>

            {emptyOpen && (
              <div className="card-body">
                <div className="row">
                  <p className="row">
                    <span>Practical Experience</span>
                    <span>2024–2027</span>
                  </p>
                </div>

                <p>Hands-on experience developing software applications through academic and personal projects using 
                  HTML & CSS, JavaScript, React, C#, and SQL Server. Designed and built responsive web applications and software 
                  systems, implementing front-end interfaces and back-end functionality. Experienced in debugging, testing,
                  and deploying applications, both independently and within team environments. Familiar with version control, 
                  collaborative workflows, and applying best practices in software development to deliver functional, 
                  user-focused solutions.
                </p>
              </div>
            )}
          </div>

          {/* Dosma Communications */}
          <div className="card">
            <div className="card-header">
              <span>Dosma Consulting </span>
              <button onClick={() => setExpOpen(!expOpen)}>
                {expOpen ? "-" : "+"}
              </button>
            </div>

            {expOpen && (
              <div className="card-body">
                <p className="row">
                  <span>IT Technical Support Learner</span>
                  <span>September 2023–May 2024</span>
                </p>

                <p>Hands-on Experience

                  Applied IT technical support knowledge in a practical working environment by diagnosing and resolving common 
                  hardware and software issues, installing operating systems and software applications, and assisting with network 
                  maintenance and monitoring. Performed routine maintenance tasks such as updates, backups, and antivirus scans 
                  to ensure stable and secure system performance. Worked collaboratively with team members and supported users while 
                  escalating more complex technical issues to senior IT staff and network administrators when required.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

      <br />
      <div className="devider"></div>
    </div>
  );
}

export default Resume;

