import React from "react";
import FAIMPaper from  "../images/profdevmedia/FAIM2025_Final.pdf";
import FAIMCert from "../images/profdevmedia/FAIMBestPaper.jpg";
import SMDCPhoto from "../images/profdevmedia/ASME SMDC.jpeg"
import SpringResearch2025 from "../images/profdevmedia/Spring Research Day 2025.jpg"
import TigerVerse2025 from "../images/profdevmedia/TigerVerse 2025.png";
import TigerHacks2024 from "../images/profdevmedia/TigerHacks 2024.png"
import ProfessionalSpacer from "../images/backgrounds/professional-spacer.png";
import PaycomTechDay from "../images/profdevmedia/tech-day.jpg";
import ITB25 from "../images/profdevmedia/ITB-25.jpg";
import RH26 from "../images/profdevmedia/ICXR-MIT-RH-26.jpg";
import CapitolResearchDay from "../images/profdevmedia/Capitol-Research-Day.jpg";
import ShowMeResearch from "../images/profdevmedia/ShowMeResearch.jpeg";
import OutstandingJunior from "../images/profdevmedia/OutstandingJunior.png";
import TV26 from "../images/profdevmedia/TV26.jpg";
import AWE26 from "../images/profdevmedia/AWE26.png";
import REU26 from "../images/profdevmedia/UMN-NSF-REU-26.jpg";
import ITB26 from "../images/profdevmedia/itb26.jpeg";

function TimelineCard({ date, title, description, image, link }) {
  const handleCardClick = () => {
    if (link) {
      // Check if it's a PDF file or local file
      if (link.toLowerCase().endsWith('.pdf') || link.startsWith('./') || link.startsWith('../') || link.startsWith('/')) {
        // For PDFs and local files, open in same tab
        window.open(link, '_blank');
      } else {
        // For external websites, open in new tab
        window.open(link, '_blank');
      }
    }
  };

  return (
    <div className="dev-timeline-card" onClick={handleCardClick}>
      <div className="dev-timeline-card-content">
        <div className="dev-timeline-image-container">
          <img src={image} alt={title} className="dev-timeline-image" />
        </div>
        <div className="dev-timeline-spacer"></div>
        <div className="dev-timeline-text-container">
          <div className="dev-timeline-date">{date}</div>
          <h3 className="dev-timeline-title">{title}</h3>
          <p className="dev-timeline-description">{description}</p>
        </div>
        <div className="dev-timeline-arrow-container">
          <div className="dev-timeline-arrow">→</div>
        </div>
      </div>
    </div>
  );
}

function ProfessionalSection() {
  const timelineData = [
     {
      id: 1,
      date: "November 2024",
      title: "TigerHacks 2024",
      description: "Participated in my first-ever hackathon, and built a desktop C#/.NET application to aid in garden planning. This event inspired me to begin my self-taught web development journey.",
      image: TigerHacks2024,
      link: "https://tigerhacks.missouri.edu/"
     },
     {
      id: 2,
      date: "April 2025",
      title: "TigerVerse 2025 - VR Hackathon",
      description: "Attended University of Missouri's premier XR-specialized hackathon, and teamed up with students from a variety of majors to build a small cake baking simulator.",
      image: TigerVerse2025,
      link: "https://tigerverse.org/#home"
     },
     {
      id: 3,
      date: "May 2025",
      title: "MU Spring Research Day",
      description: "Presented development progress for the photolithography module of the XR Cleanroom Semiconductor Fabrication project at a student research colloquium.",
      image: SpringResearch2025,
      link: "https://www.linkedin.com/posts/olivia-franken_mu-spring-research-day-im-so-grateful-to-activity-7325663269514280961-F36_?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEZXF3YByhZoZqo3eWRBPRDXKxyEWyn3dkI"
    },
    {
      id: 4,
      date: "June 2025",
      title: "2nd Place ASME Student Manufacturing Design Competition",
      description: "Won 2nd place out of 32 submissions and 8 finalists in a student manufacturing design competition at the ASME MSEC (American Society of Mechanical Engineers, International Manufacturing Science and Engineering Conference) hosted by Clemson University in Greenville, SC.",
      image: SMDCPhoto,
      link: "https://docs.google.com/presentation/d/11QWlJvK3OccWh8t7Y_5uPQSfPyEu4VdJxTGkt9oHzbQ/edit?usp=sharing"
    },
    {
      id: 5,
      date: "June 2025",
      title: "FAIM 2025 Best Paper Award - Click To Read!",
      description: "Coauthored a paper for the MR machining project that won Best Paper at the 2025 FAIM (Flexible Automation and Intelligent Manufacturing) international conference entitled \"Intelligent Mixed Reality Platform for CNC Machine and 3D Printer Operation and Management\".",
      image: FAIMCert,
      link: FAIMPaper
    },
    {
      id: 6,
      date: "November 2025",
      title: "Paycom Tech Night & Tech Day",
      description: "Attended one of Paycom’s invite-only events featuring tech-focused panels and a headquarters tour of their OKC campus, gaining insight into the company's culture, and data infrastructure while connecting with employees and fellow intern candidates.",
      image: PaycomTechDay,
      link: "https://www.linkedin.com/posts/olivia-franken_two-journeys-in-tech-one-weekend-part-1-activity-7397074371179110401-hPYV?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZXF3YByhZoZqo3eWRBPRDXKxyEWyn3dkI"
    },
    {
      id: 7,
      date: "November 2025",
      title: "Immerse the Bay 2025",
      description: "Competed in a 36-hour XR hackathon at Stanford among 67 teams, rapidly prototyping while connecting with the international XR community and leading companies in the space.",
      image: ITB25,
      link: "https://www.linkedin.com/posts/olivia-franken_two-journeys-in-tech-one-weekend-part-2-activity-7397077909024382976-TLVT?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZXF3YByhZoZqo3eWRBPRDXKxyEWyn3dkI"
    },
    {
      id: 8,
      date: "January 2026",
      title: "MIT RealityHack 2026",
      description: "Participated in a student-run XR hackathon co-organized by Reality Hack, Inc. and VR/AR MIT, where our team built an AR lens for Snap Spectacles as an aide for PTSD and anxiety.",
      image: RH26,
      link: "https://www.linkedin.com/posts/olivia-franken_mitrealityhack-mitrealityhack26-ar-activity-7422039827346374656-AhyP?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZXF3YByhZoZqo3eWRBPRDXKxyEWyn3dkI"
    },
    {
      id: 9,
      date: "March 2026",
      title: "UM System Undergraduate Research Day at the Capitol",
      description: "Represented the CREXR Lab at the Missouri State Capitol by presenting research on XR technologies for manufacturing education, including mixed-reality guided manufacturing and VR cleanroom simulations, to Missouri legislators and government officials.",
      image: CapitolResearchDay,
      link: "https://www.linkedin.com/posts/olivia-franken_last-week-i-had-the-opportunity-to-represent-activity-7440434607558406144-cQqK?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZXF3YByhZoZqo3eWRBPRDXKxyEWyn3dkI"
    },
    {
      id: 10,
      date: "April 2026",
      title: "College of Engineering Research Day & Show Me Research Week",
      description: "Presented my research at two University of Missouri poster symposiums on a customizable eye-tracking analysis pipeline for VR training, covering fixation metrics, struggle scores, and TAM/SUS survey analysis from a Quest Pro–based study.",
      image: ShowMeResearch,
      link: "https://www.linkedin.com/posts/olivia-franken_mitrealityhack-mitrealityhack26-ar-activity-7422039827346374656-AhyP?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEZXF3YByhZoZqo3eWRBPRDXKxyEWyn3dkI"
    },
    {
      id: 11,
      date: "April 2026",
      title: "TigerVerse 2026",
      description: "Served as the Logistics Coordinator for TigerVerse 2026, playing an integral role in planning Mizzou's only XR-specialized hackathon in partnership with VR/AR MIT, which drew over 120 registrants and sponsorships from AWE, Snap Inc., and Veterans United.",
      image: TV26,
      link: "https://lnkd.in/p/gtwR9Mhh"
    },
    {
      id: 12,
      date: "May 2026",
      title: "University of Missouri EECS Outstanding Junior Award",
      description: "Received recognition at Mizzou Engineering’s EECS Hall of Fame induction ceremony in May 2026, as well as an Outstanding Poster Award for my presentation at the College of Engineering Research Day.",
      image: OutstandingJunior,
      link: "https://engineering.missouri.edu/2026/keller-and-shahidehpour-inducted-into-eecs-hall-of-fame/"
    },
    {
      id: 13,
      date: "June 2026",
      title: "Augmented World Expo (AWE) 2026",
      description: "Attended the conference as MUVR's Co-President, reconnecting with ICXR members nationwide, exploring new XR technologies, witnessing the Snap SPECS launch, and gaining fresh research ideas through conversations with XR students and industry professionals.",
      image: AWE26,
      link: "https://lnkd.in/p/gVU5Wy67"
    },
    {
      id: 14,
      date: "Summer 2026",
      title: "NSF REU in Human Centered Computing",
      description: "Completed an NSF funded research internship in Human-Centered Computing for Social Good at the University of Minnesota, conducting a multi-study investigation into how users perceive virtual nature features across AR and VR under Dr. Victoria Interrante. Along the way, I gained exposure to the graduate research lifecycle and connected with faculty and graduate students across HCI, XR, and perceptual psychology.",
      image: REU26,
      link: "https://lnkd.in/p/gVU5Wy67"
    },
    {
      id: 15,
      date: "November 2026",
      title: "Immerse the Bay 2026",
      description: "Returned to Stanford’s 36-hour XR hackathon, where I teamed up with three first-time participants to build Scrapp, a digital scrapbooking app for Meta AI glasses, and prototyped with Raven Prisms in a one-hour mini hack (which we won!).",
      image: ITB26,
      link: "https://lnkd.in/p/gcN6GgVF"
    },
    
   
    
    
  ];

  return (
    <section id="section-developments" className="professional-section">
      <img src={ProfessionalSpacer} className="spacer"/>
      <h2 className="section-title skills-title">Professional Development...</h2>
      <p id="professional-instruction">Click on the icon for each timeline section to view related media.</p>
      
      <div className="dev-timeline-container">
      {[...timelineData].sort((a, b) => b.id - a.id).map((item) => (
        <TimelineCard
          key={item.id}
          date={item.date}
          title={item.title}
          description={item.description}
          image={item.image}
          link={item.link}
        />
      ))}
    </div>
    </section>
  );
}

export default ProfessionalSection;