import React from 'react'
import Number from './images/number3.png';
import Number6 from './images/number6.png';
import './about.css'

function About() {

    const data= {
        title: "Driven, Innovative Software Engineer",
        content: "I am a Full Stack Software Engineer with experience of building reliable, user-focused web applications and digital solutions that solve complex challenges and create real business value. "+
        "With strong expertise in web development and UI/UX, I design and develop modern, high-performance applications that balance technical excellence with intuitive user experiences. "+
        "I specialize in transforming ideas into scalable solutions, streamlining processes, and integrating modern technologies such as cloud platforms, APIs, and third-party services. Adaptable, detail-oriented, "+
        "and driven by continuous growth, I focus on delivering innovative software that improves efficiency, scalability, and long-term success.",
        
        unlisted:[
            "Full Stack Web Development (Frontend + Backend) ",
            "UI/UX Design with a user-centered approach ",
            "Problem-solving and scalable solution architecture ",
            "Integration of cloud, API, and third-party services ",
            "Fast adaptation to modern tools and technologies",
            "Process optimization and business-focused development",
        ]
    };

    const cards = [
        { img: Number, alt: "Num" },
        { img: Number6, alt: "Num6" },
    ];

    const names = [
        { title: "Projects Done" },
        { title: "Months Experience" },
    ];

  return (
    
    <div className="aboutSection">
        <div className="aboutHeader">
            <h2>About Me</h2>
        </div>

        <div>
            <div className="about">
                <div className='aboutDetails'>
                    <div className="aboutData">
                        <div className="DATAtitle">
                            <h3>{data.title}</h3>
                        </div>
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

                <div className="Container">
                {cards.map((card, index) => (
                    <div className="item" key={index}>
                        <div className="cards">
                            <div className="nail"></div>
                            <img src={card.img} alt={card.alt} />
                        </div>
                        <h4 className="name">{names[index].title}</h4>
                    </div>
                ))}
            </div>
            </div>

            
        </div>

        <br /><div className="devider"></div>
    </div>
  )
}

export default About;