import React from 'react'
import "./skills.css"

function Major() {

    const skills = [
        "Functional Programming",
        "Frontend Development",
        "Backend Development",
        "UI / UX Fundamentals",
        "Database Fundamentals",
        "Debugging Techniques",
        "Error Handling Strategies",
        "Agile Scrum and Kanban",
        "Restful API"
    ];

  return (
    <div>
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
    </div>
  )
}

export default Major;