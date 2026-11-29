// Scrolls to a homepage section based on where it actually is in the DOM right now,
// so the position stays correct at any window size (no hard-coded pixel values).
export const SECTION_IDS = {
  about: 'section-about',
  skills: 'section-skills',
  projects: 'section-projects',
  publications: 'section-publications',
  developments: 'section-developments',
};

const EXTRA_GAP = 16; // breathing room under the fixed header

export function scrollToSection(name, behavior = 'smooth') {
  // Contact is the last section: go to the very bottom of the page
  if (name === 'contact') {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
    return true;
  }

  const section = document.getElementById(SECTION_IDS[name]);
  if (!section) return false;

  // Land on the section heading (About has two headings, only one is visible per screen size)
  const title =
    [...section.querySelectorAll('.section-title')].find(t => t.getClientRects().length > 0) || section;

  const header = document.querySelector('header');
  const offset = (header ? header.offsetHeight : 0) + EXTRA_GAP;
  const top = title.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior });
  return true;
}
