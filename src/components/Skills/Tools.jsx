import React from 'react'
import "./skills.css"

function Tools() {

     const tools = [
        "Visual Studio Code",
        "Visual Studio",
        "SQL Server Management Studio",
        "Figma",
        "Canva",
        "Google AI Studio",
        "Google Cloud",
        "Netlify",
        "GitHub",
    ];
  return (
    <div>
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
    </div>
  )
}

export default Tools;