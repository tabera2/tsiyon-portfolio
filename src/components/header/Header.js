import React, {useContext, useState} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  openSource,
  bigProjects,
  blogSection,
  talkSection,
  achievementSection,
  resumeSection
} from "../../portfolio";

function Header() {
  const {isDark} = useContext(StyleContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewTalks = talkSection.display;
  const viewResume = resumeSection.display;

  return (
    <Headroom>
      <header>
        <nav
          aria-label="Main navigation"
          className={isDark ? "dark-menu header" : "header"}
        >
          <a href={(process.env.PUBLIC_URL || "") + "/"} className="logo">
            <span className="grey-color"> &lt;</span>
            <span className="logo-name">{greeting.username}</span>
            <span className="grey-color">/&gt;</span>
          </a>
          <button
            type="button"
            className="menu-icon"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="portfolio-menu"
            onClick={() => setMenuOpen(open => !open)}
          >
            <span
              aria-hidden="true"
              className={isDark ? "navicon navicon-dark" : "navicon"}
            />
          </button>
          <ul id="portfolio-menu" className="menu">
            {viewSkills && (
              <li>
                <a href="#skills">Skills</a>
              </li>
            )}
            {viewExperience && (
              <li>
                <a href="#experience">Work Experiences</a>
              </li>
            )}
            {(viewOpenSource || bigProjects.display) && (
              <li>
                <a href={viewOpenSource ? "#opensource" : "#projects"}>
                  {viewOpenSource ? "Open Source" : "Projects"}
                </a>
              </li>
            )}
            {viewAchievement && (
              <li>
                <a href="#achievements">Achievements</a>
              </li>
            )}
            {viewBlog && (
              <li>
                <a href="#blogs">Blogs</a>
              </li>
            )}
            {viewTalks && (
              <li>
                <a href="#talks">Talks</a>
              </li>
            )}
            {viewResume && (
              <li>
                <a href="#resume">Resume</a>
              </li>
            )}
            <li>
              <a href="#contact">Contact Me</a>
            </li>
            <li>
              <div className="theme-control">
                <ToggleSwitch />
              </div>
            </li>
          </ul>
        </nav>
      </header>
    </Headroom>
  );
}
export default Header;
