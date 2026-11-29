import React from "react";
import { Link } from "react-router-dom";
import { FaLink } from "react-icons/fa";
import UFOs from "../images/backgrounds/publications-ufos.png";
import Galaxy from "../images/backgrounds/publications-milkyway.png";
import FAIMPaper from "../images/profdevmedia/FAIM2025_Final.pdf";
import VIEPaper from "../images/projectmedia/VIE-CHI-Paper.pdf";
import ASEEPaper from "../images/profdevmedia/ASEE2026_Paper.pdf";
import ICALTPaper from "../images/profdevmedia/IEEE-ICALT2026_Paper.pdf";
import AERAPaper from "../images/profdevmedia/AERA2027_Paper.pdf";

// Allowed status values
const STATUSES = ["Work In Progress", "Submitted", "Accepted", "Revising", "Presented", "Published"];

/*
 * To add a publication, add an object here. Order does not matter:
 * cards are sorted automatically by date (most recent first).
 *   month / year  -> shown as MM-YYYY
 *   abstract      -> first sentence of the abstract (optional, leave "" to hide the line)
 *   venue, status -> shown as "venue · status" (status must be one of STATUSES)
 *   link          -> optional (DOI or paper page), adds a link icon after the title
 *   pdf / url     -> "Read" button target (pdf preferred, url as fallback, hidden if neither)
 *   projectId     -> id of the project page for "View Project" (see ProjectDetailPage.jsx)
 */
const publications = [
  {
    id: "asee-2026",
    month: 6,
    year: 2026,
    title: "Virtualizing the Cleanroom: An Investigation into Learner Outcomes, Usability, and Technology Acceptance in Immersive Semiconductor Training",
    authors: "Yuanyuan Gu, Xinhao Xu, Fang Wang, Shangman Li, Yupei Duan, Olivia Franken, Donghan Fu, Mohammed Almalaysha, Mahmoud Almasri",
    abstract: "Semiconductor manufacturing training is often constrained by high equipment costs, hazardous materials, and limited access to cleanroom facilities",
    venue: "American Society for Engineering Education (ASEE) Conferences",
    status: "Presented",
    link: "https://nemo.asee.org/public/conferences/374/papers/53546/view",
    pdf: ASEEPaper,
    projectId: "xr-cleanroom",
  },
  {
    id: "faim-2025",
    month: 10,
    year: 2025,
    title: "Intelligent Mixed Reality Platform for CNC Machine and 3D Printer Operation and Management",
    authors: "Gianni Ioannou, Zach Snyder, Dion Burns, Olivia Franken, Fang Wang, Jung Hyup Kim, Yi Wang",
    abstract: "The advancement of mixed reality (MR) technology presents significant potential for transforming advanced human-machine interactions in the manufacturing regime",
    venue: "Flexible Automation and Intelligent Manufacturing (FAIM)",
    status: "Published",
    link: "https://doi.org/10.1007/978-3-032-05610-8_40",
    pdf: FAIMPaper,
    projectId: "mr-machining",
  },
  {
    id: "aera-2027",
    month: 4,
    year: 2027,
    title: "From Virtual Practice Toward Cleanroom Readiness: Productive Effort and Usability Friction in VR Training",
    authors: "Yupei Duan, Xinhao Xu, Fang Wang, Olivia Franken, Yuanyuan Gu, Shangman Li, Mahmoud Almasri",
    abstract: "Preparing engineering students from semiconductor cleanroom practice requires repeated rehearsal with costly, access-limited equipment",
    venue: "American Educational Research Association (AERA)",
    status: "Accepted",
    pdf: AERAPaper,
    projectId: "xr-cleanroom",
  },
  {
    id: "icalt-2026",
    month: 7,
    year: 2026,
    title: "Designing an immersive standalone virtual reality cleanroom fabrication training with interactive learning hub",
    authors: "F. Wang, A. Nalmas, S. Li, O. Franken, X. Xu, S. Murrell, M. Almalaysha, M. Almasri",
    abstract: "We present the design, development, and evaluation of an integrated virtual reality (VR) system for cleanroom fabrication training, implemented on a standalone VR headset",
    venue: "26th IEEE International Conference on Advanced Learning Technologies (ICALT)",
    status: "Published",
    link: "https://doi.org/10.1109/ICALT68022.2026.00111",
    pdf: ICALTPaper,
    projectId: "xr-cleanroom",
  },
  {
    id: "vie-2026",
    month: 9,
    year: 2026,
    title: "VIE for Attention: A VR Immersive Eye Tracking Framework for Behavioral Analysis in Training Simulations",
    authors: "Olivia Franken, Fang Wang, Yupei Duan, Xinhao Xu, Nick Allegretti, Livia Fiebelkorn, Yuanyuan Gu, Mahmoud Almasri",
    abstract: "Eye tracking in virtual reality (VR) offers a powerful window into visual attention during immersive training, but accessible tools rarely support the full path from data collection to hypothesis testing",
    venue: "Work-In-Progress Manuscript",
    status: "Revising",
    pdf: VIEPaper,
    projectId: "vie-pipeline",
  },
];

const formatDate = (month, year) => `${String(month).padStart(2, "0")}-${year}`;
const sortKey = (p) => p.year * 12 + p.month;

// Bold the site owner's name in the author list
function Authors({ text }) {
  return (
    <>
      {text.split(/(Olivia Franken|O\. Franken)/).map((part, i) =>
        /Franken/.test(part) ? <strong key={i}>{part}</strong> : part
      )}
    </>
  );
}

function PublicationCard({ pub }) {
  const readHref = pub.pdf || pub.url;
  if (!STATUSES.includes(pub.status)) {
    console.warn(`Publication "${pub.id}" has an unknown status: ${pub.status}`);
  }

  return (
    <article className="publication-card">
      <div className="publication-date-block">
        <span className="publication-date">{formatDate(pub.month, pub.year)}</span>
      </div>

      <div className="publication-text">
        <h3 className="publication-title">
          {pub.title}
          {pub.link && (
            <a
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="publication-doi"
              aria-label="Open paper page"
              title="Open paper page"
            >
              <FaLink />
            </a>
          )}
        </h3>
        <p className="publication-authors"><Authors text={pub.authors} /></p>
        {pub.abstract && <p className="publication-abstract">{pub.abstract}...</p>}
        <p className="publication-venue">
          {pub.venue} <span className="publication-dot">&middot;</span>{" "}
          <span className="publication-status">{pub.status}</span>
        </p>
      </div>

      <div className="publication-links">
        {readHref && (
          <a href={readHref} target="_blank" rel="noopener noreferrer" className="publication-link">
            Read <span className="publication-arrow">→</span>
          </a>
        )}
        {pub.projectId && (
          <Link to={`/project/${pub.projectId}`} onClick={() => window.scrollTo(0, 0)} className="publication-link">
            View Project <span className="publication-arrow">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}

function PublicationsSection() {
  const sorted = [...publications].sort((a, b) => sortKey(b) - sortKey(a));

  return (
    <section id="section-publications" className="publications-section">
      <div className="publications-header">
        <img src={UFOs} className="publications-art publications-ufos" alt="" />
        <img src={Galaxy} className="publications-art publications-galaxy" alt="" />
        <h2 className="section-title publications-title">Publications...</h2>
      </div>
      <p id="publications-instruction">Click Read to open a paper, or View Project to see the work behind it.</p>
      <div className="publications-list">
        {sorted.map((pub) => (
          <PublicationCard key={pub.id} pub={pub} />
        ))}
      </div>
    </section>
  );
}

export default PublicationsSection;
