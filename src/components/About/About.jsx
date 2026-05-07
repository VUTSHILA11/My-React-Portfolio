import React from 'react'
import Pic2 from './images/AI-pic2.png';
import './about.css'

function About() {

    const data= {
        pic: Pic2,
        title: "Driven, Innovative Software Engineer",
        content: "I am a Full Stack Software Engineer with over 2 years of experience building reliable, user-focused web applications and digital solutions that solve complex challenges and create real business value. With strong expertise in web development and UI/UX, I design and develop modern, high-performance applications that balance technical excellence with intuitive user experiences. I specialize in transforming ideas into scalable solutions, streamlining processes, and integrating modern technologies such as cloud platforms, APIs, and third-party services. Adaptable, detail-oriented, and driven by continuous growth, I focus on delivering innovative software that improves efficiency, scalability, and long-term success.",
        
        unlisted:[
            "Full Stack Web Development (Frontend + Backend) ",
            "UI/UX Design with a user-centered approach ",
            "Problem-solving and scalable solution architecture ",
            "Integration of cloud, API, and third-party services ",
            "Fast adaptation to modern tools and technologies",
            "Process optimization and business-focused development",
        ]
    };

  return (
    
    <div className="aboutSection">
        <div className="aboutHeader">
            <h2>About Me</h2>
        </div>

        <div className="about">
            <div className="aboutData">
                <div className="title"><h3>{data.title}</h3></div>
                    <p>{data.content}</p>
            </div>
            <div className="lists">
                <h3>Core Strengths:</h3>
                <ul>
                    {data.unlisted.map ((item, index) =>(
                    <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>

        <br /><div className="devider"></div>
    </div>
  )
}

export default About