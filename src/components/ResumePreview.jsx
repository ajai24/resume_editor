'use client';
import './ResumePreview.css';

export default function ResumePreview({ data }) {
  if (!data) return null;

  return (
    <div className="resume-paper">
      <header className="resume-header">
        <h1>{data.personalInfo.name || 'Your Name'}</h1>
        <p>{data.personalInfo.email || 'your.email@example.com'}</p>
      </header>

      <section className="resume-section">
        <h2>Experience</h2>
        {data.experience.map((exp) => (
          <div key={exp.id} className="resume-item">
            <h3>{exp.title || 'Job Title'}</h3>
            <h4>{exp.company || 'Company Name'}</h4>
            <p>{exp.description || 'Job description goes here.'}</p>
          </div>
        ))}
      </section>

      <section className="resume-section">
        <h2>Skills</h2>
        <p>{data.skills.join(', ') || 'Your skills go here.'}</p>
      </section>
    </div>
  );
}
