import React, { useState } from 'react';
import BCCoureFinder from './images/BCCourseFinder.png';
import MrIkraam from './images/IS.jpeg';
import Gadgets from './images/GadgetCatalog.jpeg';
import './project.css';

function Projects() {
    const [showAllProjects, setShowAllProjects] = useState(false);

    const allProjects = [
        {
            img: BCCoureFinder,
            header: "BC Course Finder",
            content1:
                "BC CourseFinder is an AI-powered career guidance and admissions assistant designed to help South African Matric students find the right IT qualification at Belgium Campus iTversity based on their APS score, subject results, and career goals. The platform includes an APS calculator that evaluates student marks and uses a built-in knowledge base of"+ 
                "Belgium Campus programmes to recommend suitable study paths such as the Higher Certificate in IT, Diploma in IT, BSc Information Technology, short learning programmes, and postgraduate qualifications.",
            content2:    
                "It also provides detailed information about entry requirements, programme duration, career opportunities, and industry relevance, while using a hybrid" +
                "AI system that combines a rule-based engine for fast structured answers with a Claude API integration for more advanced and conversational queries. Overall, the project functions like a virtual academic advisor that guides users from understanding their APS results to choosing the right qualification and long-term IT career path in a simple, "+
                "interactive, and personalised way.",
            link: "https://vutshila11.github.io/BC-Course-Finder-ChatBot/"
        },
        {
            img: MrIkraam,
            header: "IS Portfolio",
            content1:
                "This project is basically a personal lecturer portfolio website for Ikraam Sadek at Belgium Campus ITversity. It’s designed as a modern, interactive single-page site that presents his professional profile in a structured and visually engaging way. The site is divided into sections like About, Modules, Teaching Philosophy, Student Interaction, "+
                "Personal Life, Schedule, and Contact, all meant to give students and visitors a clear understanding of who he is, what he teaches, and how he supports students.",
            content2: 
                " On top of that, it’s not just static content — it includes interactive UI features like scroll animations, a custom cursor, a progress bar, a mobile menu, and form handling. The JavaScript adds motion and responsiveness so the experience feels more like a modern web app than a basic webpage. Overall, the goal is to showcase the lecturer’s identity, "+
                "teaching style, and availability in a polished, tech-forward way that matches an IT campus environment while also demonstrating frontend development skills.",
            link: "https://vutshila11.github.io/IS-for-My-Portfolio/"
        },
        {
            img: Gadgets,
            header: "Gadget Catalog",
            content1:
                "Gadget Catalog project is a dynamic web application designed to help users explore, search, and interact with a curated list of electronic devices. It provides a clean interface where users can search for gadgets by name or category, view summarized results, and click on any item to access detailed specifications such as RAM, storage, "+
                "battery life, and price. The application uses JavaScript to dynamically render content, making the experience responsive without needing page reloads. It also includes helpful UI feedback like “no results found” messages to improve usability.",
            content2:    
                " Beyond simple browsing, the project introduces more advanced user-focused features like bookmarking favorites and comparing devices side by side. Users can save gadgets to a favorites list for quick access later, and select up to two devices to generate a comparison table that highlights key differences. This makes the application not just informative, "+
                "but also practical for decision-making. Overall, the project demonstrates front-end development skills such as DOM manipulation, event handling, state management, and interactive UI design, with the goal of simulating a real-world product comparison tool.",
            link: "https://vutshila11.github.io/Gadgets-Catalog/"
        },
    ];

    const displayedProjects = showAllProjects
        ? allProjects
        : allProjects.slice(0, 1);

    return (
        <div className="projects" id="projects">
            <div className="ProjectTitle">
                <h1 className='PHeader'>My Projects</h1>
            </div>

            {displayedProjects.map((project, index) => (
                <div key={index} className="flowBackground">
                    <div className="flow">
                        
                        {/* EVEN = Image Left, Content Right */}
                        {index % 2 === 0 ? (
                            <>
                                <div className="imageWrapper">
                                    <img src={project.img} alt={project.header} />
                                </div>

                                <div className="project-Details">
                                    <h3>{project.header}</h3>
                                    <p>{project.content1}</p>
                                    <p>{project.content2}</p>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* ODD = Content Left, Image Right */}
                                <div className="project-Details">
                                    <h3>{project.header}</h3>
                                    <p>{project.content1}</p>
                                    <p>{project.content2}</p>
                                </div>

                                <div className="imageWrapper">
                                    <img src={project.img} alt={project.header} />
                                </div>
                            </>
                        )}

                    </div>

                   <div className="viewButton">
                        <button
                            className="ViewWeb"
                            onClick={() => window.open(project.link, "_blank")}
                        >
                        See Website
                        </button>
                    </div>

                    <div className="projectsDevider"></div>
                </div>
            ))}

            <div className="allProjectsButton">
                <button
                    className="ViewProjects"
                    onClick={() => setShowAllProjects(!showAllProjects)}
                >
                    {showAllProjects ? "Show Less" : "View All Projects"}
                </button>
            </div>

            <br />
            <div className="devider"></div>
            
            <div className="devider1"></div>
        </div>
    );
}

export default Projects;
