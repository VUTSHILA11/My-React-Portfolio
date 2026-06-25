import React, { useState } from 'react'
import "./skills.css"
import Tools from './Tools.jsx';
import Major from "./Major";
import PL from "./PL";
import Frontend from "./Frontend";
import BackData from "./BackData";

function Skills() {

    const [showAll, setShowAll] = useState(false);

    return (
        <div className="skills">
            <section className="skillsContainer">
                <div className="title">
                    <h1>My Skills</h1>
                </div>

                {/* PANEL 1 */}
                <section id="Major">
                    <Major />
                </section>

                <br /><div className="devider"></div>

                {/* PANEL 2 */}
                <section id="PL">
                    <PL />
                </section>

                <br /><div className="devider"></div>

                <span className="technologies">
                    {/* PANEL 3 */}
                    <section id="Frontend">
                        <Frontend showAll={showAll} />
                    </section>

                    {/* PANEL 4 */}
                    <section id="BackData">
                        <BackData showAll={showAll} />
                    </section>
                </span>

                <button
                    className="see-more-btn"
                    onClick={() => setShowAll(prev => !prev)}
                >
                    {showAll ? "See Less" : "See More"}
                </button>

                <br /><div className="devider"></div>

                {/* PANEL  */}
                <section id="Tools">
                    <Tools />
                </section>

            </section><br />
            {/*<br /><div className="devider"></div>*/}
        </div>
    );
}

export default Skills;