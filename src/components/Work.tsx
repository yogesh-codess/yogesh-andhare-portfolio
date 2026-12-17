import "./styles/Work.css";
import { useEffect, useRef } from "react";
import WorkImage from "./WorkImage";
import { config } from "../config";
import { cases } from "../projectCases";
import { Link } from "react-router-dom";


const Work = () => {
  const actions = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!actions.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("project-actions-visible", entry.isIntersecting);
    });
    observer.observe(actions.current);
    return () => {
      observer.disconnect();
      document.body.classList.remove("project-actions-visible");
    };
  }, []);


  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-heading">
          <div className="tag">SELECTED PROJECTS</div><h2>Data, turned into <span>impact.</span></h2>
          <p>Data analytics, predictive modeling and recommendation systems.</p>
        </div>

        <div className="work-flex">
          {config.projects.map((project, index) => (
            <div className={index === 0 ? "work-box featured-project" : "work-box"} key={project.id}>
              <div className="work-card-top">
                {index === 0 && <span className="featured-label">Featured project</span>}
                <div className="work-card-category">{project.category}</div>
              </div>

              <WorkImage image={project.image} alt={`${project.imageLabel || "Illustration"} — ${project.title}`} link={project.link} />
              <span className="project-image-label">{project.imageLabel || "Project illustration"}</span>

              <div className="work-info">
                <div className="work-title">
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                  </div>
                </div>
                {index === 0 && <div className="runs"><span>Funnel analysis</span><span>RFM segmentation</span></div>}
                <details className="case-details"><summary>Explore case study <span>+</span></summary><div className="case-content"><h5>Question</h5><p>{cases[index].question}</p><h5>Approach</h5><p>{cases[index].approach}</p><h5>Findings</h5><p>{cases[index].outcome}</p><small>{cases[index].evidence}</small>{cases[index].url&&<a href={cases[index].url} target="_blank" rel="noreferrer">Inspect source evidence ↗</a>}</div></details><div className="project-tags">{project.technologies.split(", ").map(tool=><span key={tool}>{tool}</span>)}</div>
                <div ref={index===0?actions:undefined} className="project-actions">{project.link&&<a href={project.link} target="_blank" rel="noopener noreferrer">{project.link.includes("streamlit")?"Live demo ↗":"View project ↗"}</a>}{index===0&&<a className="live-project" href={import.meta.env.BASE_URL+"projects/commerce-dashboard.html"} target="_blank" rel="noreferrer">Interactive dashboard ↗</a>}{project.repository&&project.link!==project.repository&&<a href={project.repository} target="_blank" rel="noreferrer">Source code ↗</a>}{index===0&&<button type="button" onClick={() => window.dispatchEvent(new Event("zoro:project"))}>Ask ZORO</button>}</div>
              </div>
            </div>
          ))}

          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Explore the full project collection.</h3>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                All projects ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
