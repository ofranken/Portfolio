import React from 'react';
import { Link } from 'react-router-dom';
import witchCover from "../images/Cover Reading Of A Witch.png";
import ringsCover from "../images/Cover Rings of Power.png"
import starshipCover from "../images/Cover Starship Battle.png";
import machiningCover from "../images/Cover Machining MR.png"
import cleanroomCover from "../images/Cover XR Cleanroom.png"
import cafePOSCover from "../images/Cover Cafe POS.png"
import portfolioCover from "../images/Cover Portfolio Website.png"
import blackOpsCover from "../images/Cover Black Ops.png"
import iPermitCover from "../images/Cover iPermit.png"
import TVWebsiteCover from "../images/Cover TVWebsite.png"
import ProcureCover from "../images/Cover Procure.png"
import natureCover from "../images/Cover VRNature.png"
import vieCover from "../images/Cover VIE.png"
import mysightCover from "../images/Cover mysight.png"
import medifyCover from "../images/Cover MedifyRx.png"
import scrappCover from "../images/Cover Scrapp.png"
import ravenCover from "../images/Cover Raven.png"
import perfectPitchCover from "../images/Cover Perfect Pitch.png"

function ProjectCards() {
  const projects = [
    {
      id: 'xr-cleanroom',
      name: "XR Cleanroom Semiconductor Fabrication Simulator",
      description: "Virtual reality application for the Meta Quest headsets designed in collaboration with electrical computer engineering faculty to aid in semiconductor education.",
      image: cleanroomCover
    },
    {
      id: 'xr-nature',
      name: "XR Nature Immersion Studies",
      description: "Collaborative research efforts with University of Minnesota on human perception of virtualized nature.",
      image: natureCover
    },
    {
      id: 'vie-pipeline',
      name: "VIE VR Immersive Eye Tracking",
      description: "VIE (VR Immersive Eye Tracking) is a work-in-progress open-source toolkit whose five modules let researchers prepare, collect, analyze and visualize gaze data from VR studies.",
      image: vieCover
    },
    {
      id: 'perfect-pitch',
      name: "Perfect Pitch Senior Capstone",
      description: "A senior capstone in progress: a karaoke app that recommends songs matching your vocal range and listening history, for solo singers and groups.",
      image: perfectPitchCover
    },
    {
      id: 'scrapp',
      name: "Scrapp - from Immerse the Bay 2026",
      description: "Use Meta AI glasses on the go to turn real-world objects into digital stickers and create 3D collages or scavenger hunts that will challenge your friends.",
      image: scrappCover
    },
    {
      id: 'raven-tamagotchi',
      name: "Raven Tamagotchi - Raven Resonance 1hr MiniHack",
      description: "A tamagotchi raven on Raven Prism glasses that reacts to your phone habits. One of 4 winners out of 55 at the one-hour Raven Prism mini hack.",
      image: ravenCover
    },
    {
      id: 'medifyrx',
      name: "Medify.Rx - from TigerHacks 2026",
      description: "A web and mobile app that turns medical jargon, prescription labels, and drug interactions into plain language. Winner of Most Convoluted Tech Stack at TigerHacks 2026.",
      image: medifyCover
    },
    {
      id: 'mysight',
      name: "mysight - from MIT RealityHack 2026",
      description: "A hackathon project aiming to prototype a long term PTSD/Anxiety recovery tool built on the Snap Spectacles.",
      image: mysightCover
    },
    {
      id: 'mr-machining',
      name: "MR Machine Control for Modern Manufacturing",
      description: "Mixed reality-based controller for realtime 3D printer and CNC management built for the Microsoft HoloLens 2.",
      image: machiningCover
    },
    {
      id: 'tv-website',
      name: "TigerVerse Website",
      description: "Hackathon website I help manage alongside other MUVR exec.",
      image: TVWebsiteCover
    },
    {
      id: 'ipermit',
      name: "iPermit Website",
      description: "Group-developed software engineering project focused on environmental regulation.",
      image: iPermitCover
    },
    {
      id: 'procure',
      name: "Procure Website",
      description: "Duo-developed library management system powered by MySQL.",
      image: ProcureCover
    },
    {
      id: 'black-ops',
      name: "3D Art: Ode To Call of Duty Black Ops 3",
      description: "Short custom render of an abandoned apocalyptic school with a nod to iconic symbols from COD zombies.",
      image: blackOpsCover
    },
     {
      id: 'cafe-pos',
      name: "Café Point of Sale",
      description: "Local desktop cash-based POS system built on the C#/.NET framework in Visual Studio.",
      image: cafePOSCover
    },
     {
      id: 'lotr-rings',
      name: "3D Art: LOTR Rings of Power Reconstruction",
      description: "Final project render for Modeling & Animation II, taking inspiration from Rings of Power.",
      image: ringsCover
    },
    {
      id: 'starship-battle',
      name: "3D Art: Mini Starship Battle",
      description: "Modeling & Animation II animation project with a kitbashing investigation.",
      image: starshipCover
    },
     {
      id: 'witch-reading',
      name: "3D Art: Reading of a Witch",
      description: "Final project render for Modeling & Animation I, taking inspiration from popular fantasy titles and witchy themes.",
      image: witchCover
    },
    {
      id: 'portfolio-website',
      name: "Portfolio Website",
      description: "Modern, responsive portfolio website with smooth animations built with React and CSS3.",
      image: portfolioCover
    }
  ];

  return (
    <div className="project-cards-container">
      {projects.map((project) => (
        <Link 
          key={project.id} 
          to={`/project/${project.id}`}
          onClick={()=> window.scrollTo(0,0)}
          className="project-card-link"
        >
          <div className="project-card">
            <div className="project-card-inner">
              <img 
                src={project.image} 
                alt={project.name}
                className="project-image"
              />
              <div className="project-overlay">
                <div className="project-text-container project-name-container">
                  <h3 className="project-name">{project.name}</h3>
                </div>
                <div className="project-text-container project-description-container">
                  <p className="project-description">{project.description}</p>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default ProjectCards;