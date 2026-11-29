import { skillsData } from '../data/skills.js';
import SkillIcon from './SkillIcon.jsx';

export default function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section section-bg-secondary">
      <div className="section-container">
        <div className="skills-header reveal-item">
          <p className="section-eyebrow">{skillsData.eyebrow}</p>
          <div className="skills-title-split">
            <h2 className="section-heading">{skillsData.heading}</h2>
            <p className="skills-lead">{skillsData.lead}</p>
          </div>
        </div>

        <div className="skills-ledger">
          {skillsData.categories.map((category) => (
            <div key={category.id} className="skill-category-row reveal-item">
              <div className="skill-category-label">
                <h3>{category.title}</h3>
              </div>
              <div className="skill-items-wrap">
                {category.items.map((skill) => (
                  <div key={skill.name} className="skill-tag">
                    <SkillIcon name={skill.icon} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
