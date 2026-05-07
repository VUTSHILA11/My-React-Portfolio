import React, { useState } from 'react'
import JavaScript from './images/JS.png';
import CSharp from "./images/C#.png";
import Css from "./images/CSS.png";
import Html from "./images/Html.png";
import ReactPic from './images/React.png';
import VitePic from './images/Vite.png';
import SqlServer from './images/SQL.png';
import Nodejs from './images/Nodejs.png';
import "./skills.css"

function Skills() {

    const skills = [
        "Functional Programming",
        "Frontend Development",
        "UI / UX Fundamentals",
        "Database Fundamentals",
        "Agile Scrum and Kanban",
    ];

    const plcards = [
        { img: JavaScript, alt: "JavaScript" },
        { img: Html, alt: "HTML" },
        { img: Css, alt: "CSS" },
        { img: CSharp, alt: "C#" },
    ];

    const plnames=[
        { title: "JavaScript" },
        { title: "HTML" },
        { title: "CSS" },
        { title: "C#" },
    ];

    const fcards = [
        { img: ReactPic, alt: "React" },
        { img: VitePic, alt: "Vite" },
    ];

    const fnames =[
       { namee: "React" },
       { namee: "Vite" },
    ];

    const bdcards = [
        { img: SqlServer, alt: "SQL Server"},
        { img: Nodejs, alt: "NodeJS" },
    ];

    const bdnames=[
        { namee: "SQL" },
        { namee: "Node.js" },
    ];

    const tools = [
        "Visual Studio Code",
        "Visual Studio",
        "Figma",
        "GitHub",
        "SQL Server Management Studio",
        "Google AI Studio",
        "Google Cloud",
        "Netlify",
    ];

    return (
        <div className="skills">
            <section className="skillsContainer">
                <h2>MY SKILLS</h2>

                {/* PANEL 1 */}
                <div className="panel">
                    <h3>Major Skills</h3>
                    <div className="MSContainer">
                        {skills.map((skill, index)=>(
                            <div className="skill" key={index}>
                                <p>{skill}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <br /><div className="devider"></div>

                {/* PANEL 2 = Cards */}
                <div className="panel">
                    <h3>Programming Languages</h3> 
                    <div className="PLContainer">
                        {plcards.map((card, index) => (
                            <div className="item" key={index}>
                                <div className="cards">
                                    <div className="nail"></div>
                                    <img src={card.img} alt={card.alt} />
                                </div>
                                <h4 className="name">{plnames[index].title}</h4>
                            </div>
                        ))}
                    </div>
                </div>

                <br /><div className="devider"></div>
           
                {/* PANEL 3 & 4 */}
                <div className="gridPanel">

                    {/* PANEL 3 = Cards */}
                    <div className="panel">
                    <h3>Frontend Technologies</h3>
                    <div className="FContainer">
                        {fcards.map((card, index) => (
                            <div className="item" key={index}>
                                <div className="cards">
                                    <div className="nail"></div>
                                    <img src={card.img} alt={card.alt} />
                                </div>
                                <h4 className="name">{fnames[index].namee}</h4>
                            </div>
                        ))}
                    </div>
                </div>

                <br /><div className="devider"></div>

                {/* PANEL 4 = Cards */}
                <div className="panel">
                    <h3>Backend & Database</h3>
                    <div className="BDContainer">
                        {bdcards.map((card, index) => (
                            <div className="item" key={index}>
                                <div className="cards">
                                    <div className="nail"></div>
                                    <img src={card.img} alt={card.alt} />
                                </div>

                                <h4 className="name">{bdnames[index].namee}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </div>  

            <br /><div className="devider"></div>         

            {/* PANEL 5 */}
            <div className="panel">
                <h3>Tools</h3>
                <div className="ToolsContainer">
                    {tools.map((tool, index)=>(
                        <div className="tool" key={index}>
                            <p>{tool}</p>
                        </div>
                    ))}
                </div>
            </div>
            </section><br />

             <br /><div className="devider"></div>
        </div>
    );
}

export default Skills;