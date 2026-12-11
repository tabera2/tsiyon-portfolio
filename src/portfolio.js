import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};
const illustration = {animated: true};

const greeting = {
  username: "Tsiyon Abera",
  title: "Hi, I'm Tsiyon",
  subTitle:
    "A passionate Full Stack Software Developer with experience building Web applications with TypeScript and React, and developing APIs with Python, FastAPI, and PostgreSQL.",
  resumeLink: require("./containers/greeting/resume.pdf"),
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/tabera2",
  linkedin: "https://www.linkedin.com/in/tsiyon-abera",
  gmail: "tsiyon.abera1@gmail.com",
  display: true
};

const skillsSection = {
  title: "What I do",
  subTitle: "FULL-STACK ENGINEERING, WEB ACCESSIBILITY, AND MACHINE LEARNING",
  skills: [
    emoji(
      "⚡ Languages: Python, C++, C, C#, JavaScript, TypeScript, SQL, and R."
    ),
    emoji(
      "⚡ Frameworks and libraries: FastAPI, React, Flask, Django, .NET, PyTorch, and scikit-learn."
    ),
    emoji(
      "⚡ Databases and tools: PostgreSQL, MySQL, Redis, Git, Docker, Alembic, and Postman."
    ),
    emoji(
      "⚡ Machine learning: NLP, TF-IDF, logistic regression, neural networks, and model evaluation."
    )
  ],
  softwareSkills: [
    {skillName: "HTML5", fontAwesomeClassname: "fab fa-html5"},
    {skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt"},
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "React", fontAwesomeClassname: "fab fa-react"},
    {skillName: "Python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "PostgreSQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "Docker", fontAwesomeClassname: "fab fa-docker"}
  ],
  display: true
};

// Initials fill the original image slots without using placeholder employer logos.
function initialsImage(initials, color) {
  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" fill="${color}"/><text x="80" y="94" fill="white" font-family="sans-serif" font-weight="bold" font-size="38" text-anchor="middle">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(image)}`;
}

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Swarthmore College",
      logo: require("./assets/images/swarthmoreCollegeLogo.png"),
      subHeader: "Bachelor of Arts in Computer Science and Economics",
      duration: "May 2026",
      desc: "Swarthmore, Pennsylvania",
      descBullets: [
        "Machine Learning, Data Structures and Algorithms, Computer Systems, and Theory of Computation",
        "Calculus II, Linear Algebra, Discrete Mathematics, Multivariable Calculus, and Econometrics"
      ]
    }
  ]
};

const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full Stack Software Engineer",
      company: "IPMD, Inc.",
      companylogo: require("./assets/images/ipmdLogo.png"),
      date: "October 2026 – Present",
      desc: "Built and launched Naru M’s news and updates page using React and Vite.",
      descBullets: [
        "Used VoiceOver and contrast checks to find and fix issues with form labels, image descriptions, theme announcements, sound controls, and disabled buttons."
      ]
    },
    {
      role: "Economic Software Engineering Intern",
      company: "Moody’s Corporation",
      companylogo: require("./assets/images/moodysLogo.png"),
      date: "June 2024 – August 2024",
      desc: "Helped replace the legacy Okta sign-in across four web apps used by more than 1,000 clients.",
      descBullets: [
        "Updated database functions, stored procedures, and .NET API integrations so the apps could use the new single sign-on system."
      ]
    },
    {
      role: "Web Accessibility Intern",
      company: "Swarthmore College",
      companylogo: require("./assets/images/swarthmoreCollegeLogo.png"),
      bannerColor: "#831618",
      date: "October 2022 – May 2026",
      desc: "Fixed and tested accessibility issues in more than 150 PDFs and web pages for at least seven departments, using WCAG 2.1 AA as the standard.",
      descBullets: [
        "Led more than 10 projects to fix accessibility issues in HTML and CSS, and helped write internal guidelines for a 10-person team.",
        "Automated repetitive fixes with a Python script, saving individual team members more than five hours of manual work per week."
      ]
    }
  ]
};

const openSource = {showGithubProfile: false, display: false};

const bigProjects = {
  title: "Personal Projects",
  subtitle: "SELECTED WEB APPLICATIONS, APIs, AND MACHINE LEARNING PROJECTS",
  projects: [
    {
      image: require("./assets/images/camp-safety-preview.webp"),
      previewAlt: "Camp Safety emergency preparedness assessment",
      projectName: "Camp Safety",
      projectDesc:
        "I built Camp Safety to help summer camp staff check their emergency plans. The app scores a questionnaire, saves the results in Supabase, and uses Gemini to suggest what to address.",
      footerLink: [
        {name: "GitHub", url: "https://github.com/tabera2/Camp-Safety"},
        {name: "Live Demo", url: "https://camp-safety-assessment.vercel.app/"}
      ]
    },
    {
      image: require("./assets/images/windy-preview.webp"),
      previewAlt: "Windy weather search and date range controls",
      projectName: "Windy Weather App",
      projectDesc:
        "I built Windy to look up forecasts and compare weather across dates. You can search for a location, see it on a map, and save or export your searches.",
      footerLink: [
        {name: "GitHub", url: "https://github.com/tabera2/Weather-App"},
        {name: "Live Demo", url: "https://windy-bice.vercel.app/"}
      ]
    },
    {
      image: require("./assets/images/social-api-preview.webp"),
      previewAlt:
        "Swagger UI showing posts, users, sign-in, and voting endpoints",
      projectName: "Social API",
      projectDesc:
        "A REST API I built with FastAPI and PostgreSQL. Its nine endpoints cover accounts, login, posts, and voting. I used JWTs for sign-in and added ownership checks so only the author can edit or delete a post. I covered those flows with 12 integration tests.",
      footerLink: [
        {
          name: "Interactive API Docs",
          url: "https://fastapi-ova.onrender.com/docs"
        },
        {name: "GitHub", url: "https://github.com/tabera2/fastapi"}
      ]
    },
    {
      image: require("./assets/images/classifier-preview.webp"),
      previewAlt: "AI Outreach Classifier model selection and message form",
      projectName: "AI Outreach Classifier",
      projectDesc:
        "I wanted to see if a model could sort incoming messages by who sent them. I built a Streamlit app to try it out, and the model got 97.5% accuracy on 80 synthetic messages.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/tabera2/AI-outreach-classifier"
        },
        {
          name: "Live Demo",
          url: "https://ai-outreach-classifier.streamlit.app/"
        }
      ]
    },
    {
      image: initialsImage("GPU", "#35455b"),
      projectName: "GPU Simulator and Instrumentation",
      projectDesc:
        "I built a small GPU simulator to see how threads branch and access memory. In one comparison, two kernels doing work in the simulator took 2 and 32 memory transactions.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/tabera2/gpu-simulator-instrumentation"
        }
      ]
    }
  ],
  display: true
};

const achievementSection = {
  title: emoji("Leadership and Fellowships 🏆"),
  subtitle: "CAMPUS LEADERSHIP, MENTORING, AND TECH COMMUNITIES",
  achievementsCards: [
    {
      title: "Student Association President",
      subtitle:
        "Led Swarthmore’s Ethiopian and Eritrean Student Association for three years.",
      image: require("./assets/images/eesa.jpeg"),
      imageAlt: "EESA group at Swarthmore’s Black Cultural Center",
      badgeImage: require("./assets/images/swarthmoreCollegeLogo.png"),
      badgeAlt: "Swarthmore College logo",
      footerLink: []
    },
    {
      title: "EducationUSA Mentor",
      subtitle: "Mentored 40 students across two summers.",
      image: require("./assets/images/educationusaLogo.png"),
      imageAlt: "EducationUSA logo",
      footerLink: []
    },
    {
      title: "Harvard WECode Tech Fellow",
      subtitle:
        "Planned and executed publicity strategies for Harvard WECode Conference 2024, 2025",
      image: require("./assets/images/wecode.jpeg"),
      imageAlt: "Harvard WECode attendees posing in front of pink balloons",
      badgeImage: require("./assets/images/harvardWecodeLogo.png"),
      badgeAlt: "Harvard WECode conference logo",
      footerLink: []
    }
  ],
  display: true
};

const blogSection = {display: false, displayMediumBlogs: false, blogs: []};
const talkSection = {display: false, talks: []};
const podcastSection = {display: false, podcast: []};
const resumeSection = {display: false};
const contactInfo = {
  title: "Contact Form",
  subtitle: "Get in touch by email or connect with me on LinkedIn.",
  number: "",
  email_address: "tsiyon.abera1@gmail.com"
};
const twitterDetails = {display: false};
const isHireable = false;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
