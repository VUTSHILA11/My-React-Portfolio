import React from 'react'
import SqlServer from './images/SQL.png';
import Nodejs from './images/Nodejs.png';
import mongo from "./images/mongodb-96.png";
import express from "./images/express-js-96.png";
import "./skills.css"

function Database({showAll}) {
    console.log(showAll);

    const bdcards = [
        { img: SqlServer, alt: "SQL Server"},
        { img: Nodejs, alt: "NodeJS" },
        { img: mongo, alt: "MongoDB" },
        { img: express, alt: "Express" },
    ];

    const bdnames=[
        { namee: "SQL" },
        { namee: "Node.js" },
        { namee: "MongoDB" },
        { namee: "Express" },
    ];
    
  return (
    <div>
        <div className="panel">
                <h3>Backend & Database</h3>
            <div className="BDContainer">
                {bdcards
                .slice(0, showAll ? bdcards.length : 2)
                .map((card, index) => (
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
  )
}

export default Database;