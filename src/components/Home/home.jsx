import React, { useState } from 'react'
import Email from './images/Email.png';
import Github from './images/GitHub.png';
import Linkedin from './images/LinkedIn.png';
import Insta from './images/Insta.png';
import Pic from './images/Winner2.jpeg';
import FullPic from './images/Ndhuma6.jpeg';
import ReAct from './images/React.png';
import Node from './images/Nodejs.png';
import HtmL from './images/Html.png';
import Css from './images/CSS.png';
import Js from './images/JS.png';
import Csharp from './images/C-Sharp.png';
import cv from '../../Docs/Zaba Vutshila Wayne CV.pdf';
import './home.css'

function Home() {
  const [showImage, setShowImage] = useState(false);

  const data = {
    great: "HELLO, MY NAME IS",
    name: "WAYNE ZABA",
    profession: "Software Engineer",
    content:
      "From Johannesburg, South Africa. I have rich experience in development cylce for dynamic web projects, app development, and I am also proficient in UX/UI design",
    email: Email,
    github: Github,
    linkedIn: Linkedin,
    insta: Insta,
    pic: Pic,
    fullPic: FullPic,

    JS: Js,
    HTML: HtmL,
    REACT: ReAct,
    CSS: Css,
    NODE: Node,
    CSHARP: Csharp,
  };

  return (
    <div className="home">

      <section className="homeInfo">
        <div className='Info'>
          <h3>
            {data.great}
            <br />
            <div className="owner">
              {data.name}
              <br />
            </div>
            {data.profession}
          </h3>

          <p>{data.content}</p>

          <div className="buttons">
            <a href="#Contact">
              <button className="buttonHome" id='contact'>
                CONTACT ME
              </button>
            </a>

            <a
              href={cv}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="buttonHome" id='hire'>
                HIRE ME
              </button>
            </a>
          </div>

          <div className="socials">
            <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox">
              <img
                src={data.email}
                alt="emailIcon"
                style={{ width: "30px", height: "30px" }}
              />
            </a>

            <a href="https://github.com/">
              <img
                src={data.github}
                alt="githubIcon"
                style={{ width: "30px", height: "30px" }}
              />
            </a>

            <a href="https://www.linkedin.com/mynetwork/grow/">
              <img
                src={data.linkedIn}
                alt="linkedInIcon"
                style={{ width: "30px", height: "30px" }}
              />
            </a>

            <a href="https://www.instagram.com/wayne.zaba">
              <img
                src={data.insta}
                alt="instaIcon"
                style={{ width: "30px", height: "30px" }}
              />
            </a>
          </div>
        </div>

        <div className="Pic">

          <img
            src={data.pic}
            alt="Pic1"
            className="img"
            onClick={() => setShowImage(true)}
            style={{ cursor: "pointer" }}
          />

          <div className="orbit1">
            <div className="icon-wrapper pos1">
              <img src={data.CSHARP} alt="c#" className="icon" />
            </div>
          </div>

          <div className="orbit2">
            <div className="icon-wrapper pos2">
              <img src={data.HTML} alt="html" className="icon" />
            </div>
          </div>

          <div className="orbit3">
            <div className="icon-wrapper pos3">
              <img src={data.REACT} alt="react" className="icon" />
            </div>
          </div>

          <div className="orbit4">
            <div className="icon-wrapper pos4">
              <img src={data.NODE} alt="node" className="icon" />
            </div>
          </div>

          <div className="orbit5">
            <div className="icon-wrapper pos5">
              <img src={data.CSS} alt="css" className="icon" />
            </div>
          </div>

          <div className="orbit6">
            <div className="icon-wrapper pos6">
              <img src={data.JS} alt="js" className="icon" />
            </div>
          </div>

        </div>

        <br />

      </section>

      <br />
      <div className="devider"></div>

      {showImage && (
        <div
          className="image-overlay"
          onClick={() => setShowImage(false)}
        >
          <img
            src={data.fullPic}
            alt="Full Size"
            className="fullscreen-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
}

export default Home;