import React from 'react'
import JavaScript from './images/JS.png';
import CSharp from "./images/C#.png";
import Css from "./images/CSS.png";
import Html from "./images/Html.png";
import "./skills.css"

function PL() {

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
  return (
    <div>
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
    </div>
  )
}

export default PL