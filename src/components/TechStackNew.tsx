import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

const techStack: TechItem[][] = [
  [
    {
      "name": "Python",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-0.svg",
      "url": "https://python.org"
    },
    {
      "name": "SQL",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-1.svg",
      "url": "https://www.mysql.com/"
    },
    {
      "name": "Pandas",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-2.svg",
      "url": "https://pandas.pydata.org/"
    },
    {
      "name": "NumPy",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-3.svg",
      "url": "https://numpy.org/"
    },
    {
      "name": "scikit-learn",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-4.svg",
      "url": "https://scikit-learn.org/"
    }
  ],
  [
    {
      "name": "Tableau",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-5.svg",
      "url": "https://tableau.com"
    },
    {
      "name": "Power BI",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-6.svg",
      "url": "https://powerbi.microsoft.com/"
    },
    {
      "name": "Excel",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-7.svg",
      "url": "https://www.microsoft.com/microsoft-365/excel"
    },
    {
      "name": "Matplotlib",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-8.svg",
      "url": "https://matplotlib.org/"
    },
    {
      "name": "Seaborn",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-9.svg",
      "url": "https://seaborn.pydata.org/"
    }
  ],
  [
    {
      "name": "Git",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-10.svg",
      "url": "https://git-scm.com/"
    },
    {
      "name": "GitHub",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-11.svg",
      "url": "https://github.com/yogesh-codess"
    },
    {
      "name": "Jupyter",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-12.svg",
      "url": "https://jupyter.org/"
    },
    {
      "name": "Streamlit",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-13.svg",
      "url": "https://streamlit.io/"
    },
    {
      "name": "VS Code",
      "icon": import.meta.env.BASE_URL + "images/tech/tech-14.svg",
      "url": "https://code.visualstudio.com/"
    }
  ]
];

const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new">
      <div className="techstack-video-container">
        <video ref={videoRef} preload="none" loop muted playsInline className="techstack-video">
          <source src={import.meta.env.BASE_URL + "video/video.webm"} type="video/webm" />
        </video>
        <div className="techstack-overlay"></div>
      </div>
      <div className="techstack-content">
        <h2>Tools &amp; Technologies</h2>
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech) => (
                <a
                  key={tech.name}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  <img src={tech.icon} alt={tech.name} loading="lazy" decoding="async" />
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
