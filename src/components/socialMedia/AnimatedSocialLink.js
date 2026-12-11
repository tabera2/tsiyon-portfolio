import React, {useState} from "react";
import Lottie from "lottie-react";
import githubIcon from "../../assets/lottie/githubIcon.json";
import "./AnimatedSocialLink.scss";

// Lottie Simple License applies to both assets.
// GitHub by Naimur Rahman: https://lottiefiles.com/free-animation/github-DBszhykLmZ
const icons = {
  GitHub: {animation: githubIcon, icon: "fa-github"}
};

export default function AnimatedSocialLink({platform, href, children}) {
  const [playing, setPlaying] = useState(false);
  const {animation, icon} = icons[platform];

  function play() {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(true);
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        children
          ? "animated-social-link"
          : "animated-social-link social-badge " + platform.toLowerCase()
      }
      aria-label={children ? undefined : platform}
      onMouseEnter={play}
      onFocus={play}
    >
      {children}
      <span className="animated-social-icon" aria-hidden="true">
        {playing ? (
          <Lottie
            animationData={animation}
            loop={false}
            onComplete={() => setPlaying(false)}
          />
        ) : (
          <i className={"fab " + icon} />
        )}
      </span>
    </a>
  );
}
