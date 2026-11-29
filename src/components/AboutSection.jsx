import React from 'react';
import olivia2 from "../images/Olivia-2-Square.png";
import Github from '../images/icons/github.svg?react';
import Instagram from "../images/icons/instagram.svg?react";
import LinkedIn from  "../images/icons/linkedin.svg?react";
import AboutFlower from "../images/backgrounds/revised-about-flower.png";


function AboutSection() {

    return <section id="section-about" className="about-section">


        <div className="about-outer-container">
            <h2 id="about-small-screen" className="section-title">About...</h2>
                    <img src={AboutFlower} className="about-flower"/>

            <div className="about-inner-container-imgs">
                <img id="olivia-img-2" src={olivia2}></img>

                <div id="about-icon-container">
                    <a href="https://www.instagram.com/okaye______?igsh=dzYwY2oxbGwwM2Z5&utm_source=qr" target="_blank">
                    <button className="social-media-btn"><Instagram className="about-icons"/></button>
                    </a>
                    
                    <a href="https://www.linkedin.com/in/olivia-franken/" target="_blank">
                    <button className="social-media-btn"><LinkedIn className="about-icons"/></button>
                    </a>
                    
                    <a href="https://github.com/ofranken" target="_blank">
                    <button className="social-media-btn"><Github className="about-icons"/></button>
                    </a>
                </div>
                
            </div>

            <div className="about-inner-container-text">
                <h2 id="about-large-screen" className="section-title">About...</h2>
                <h3 className="section-subtitle">Olivia K. Franken</h3>
                <p className="section-description">I am a senior computer science student at the University of Missouri, and I am passionate about 3D modeling, animation, game development, system usability, and education. Over the past few years I have completely immersed myself in the XR community, attending multiple ICXR events, becoming Co-President of MUVR, acting as Logistics Coordinator of TigerVerse 2026, and I have been happy to serve as an undergraduate TA for a 3D modeling and animation course over the past year and a half.</p>
                <p className="section-description">I have thoroughly enjoyed my experience in academic research, and I am actively looking for PhD assistantships in HCI.
</p>

            </div>
           
            

        </div>
    </section>
    
    
    



}

export default AboutSection;