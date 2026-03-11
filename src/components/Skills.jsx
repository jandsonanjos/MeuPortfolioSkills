import skillsData from "../data/skills.json"
import "./Skills.css"

export default function Skills() {

  const { skills } = skillsData

  return (
    <section id="skills" className="skills-section">

      <h1>Skills</h1>

      <div className="skills-container">

        {skills.map((skill, index) => (

          <div key={index} className="skill-card">

            <div className="skill-header">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${skill.level}%` }}
              />
            </div>

            <small>{skill.category}</small>

          </div>

        ))}

      </div>

    </section>
  )
}