import React, { useState } from 'react'
import ReactPic from './images/React.png';
import VitePic from './images/Vite.png';
import "./skills.css"

function Frontend({showAll}) {
    console.log(showAll);

    const fcards = [
        { img: ReactPic, alt: "React" },
        { img: VitePic, alt: "Vite" },
    ];

    const fnames =[
       { namee: "React" },
       { namee: "Vite" },
    ];

  return (
    <div>
        <div className="gridPanel">
            <div className="panel">
                <h3>Frontend Technologies</h3>
                <div className="FContainer">
                    {fcards
                    .slice(0, showAll ? fcards.length : 2)
                    .map((card, index) => (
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
        </div>
    </div>
  )
}

export default Frontend;