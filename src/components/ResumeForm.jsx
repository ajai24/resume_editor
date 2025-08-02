'use client';
import { useState } from 'react';
import './ResumeForm.css';

export default function ResumeForm({ data, setData, resumeId }) {
  const [saveStatus, setSaveStatus] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setData(prevData => ({
      ...prevData,
      personalInfo: {
        ...prevData.personalInfo,
        [name]: value
      }
    }));
  };

  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;
    const newExperience = [...data.experience];
    newExperience[index] = { ...newExperience[index], [name]: value };
    setData({ ...data, experience: newExperience });
  };
  
  const addExperience = () => {
    setData(prevData => ({
      ...prevData,
      experience: [
        ...prevData.experience,
        { id: Date.now(), title: '', company: '', description: '' }
      ]
    }));
  };

  const removeExperience = (indexToRemove) => {
    setData(prevData => ({
      ...prevData,
      experience: prevData.experience.filter((_, index) => index !== indexToRemove)
    }));
  };

  const addSkill = () => {
    if (currentSkill.trim() && !data.skills.includes(currentSkill.trim())) {
      setData(prevData => ({
        ...prevData,
        skills: [...prevData.skills, currentSkill.trim()]
      }));
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setData(prevData => ({
      ...prevData,
      skills: prevData.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSave = async () => {
    setSaveStatus('Saving...');
    try {
      const res = await fetch(`/api/resumes/${resumeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed to save.');
      setSaveStatus('Saved successfully!');
    } catch (error) {
      setSaveStatus('Error saving.');
    } finally {
      setTimeout(() => setSaveStatus(''), 2000);
    }
  };

  const handleDownload = async () => {
    const res = await fetch(`/api/resumes/${resumeId}/download`);
    if (res.ok) {
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${data.personalInfo.name}_resume.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

  return (
    <form className="resume-form" onSubmit={(e) => e.preventDefault()}>
      <div className="form-header">
        <h3>Resume Editor</h3>
        <div className="form-actions">
          {saveStatus && <span className="save-status">{saveStatus}</span>}
          <button type="button" onClick={handleSave} className="save-button">Save Changes</button>
          <button type="button" onClick={handleDownload} className="download-button">Download PDF</button>
        </div>
      </div>

      <div className="form-section">
        <h4>Personal Information</h4>
        <input name="name" value={data.personalInfo.name} onChange={handlePersonalInfoChange} placeholder="Full Name" />
        <input name="email" value={data.personalInfo.email} onChange={handlePersonalInfoChange} placeholder="Email Address" />
      </div>

      <div className="form-section">
        <h4>Experience</h4>
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="form-subsection">
            <input name="title" value={exp.title} onChange={(e) => handleExperienceChange(index, e)} placeholder="Job Title" />
            <input name="company" value={exp.company} onChange={(e) => handleExperienceChange(index, e)} placeholder="Company" />
            <textarea name="description" value={exp.description} onChange={(e) => handleExperienceChange(index, e)} placeholder="Job Description" rows="4"></textarea>
            <button type="button" onClick={() => removeExperience(index)} className="remove-button">Remove</button>
          </div>
        ))}
        <button type="button" onClick={addExperience} className="add-button">+ Add Experience</button>
      </div>

      <div className="form-section">
        <h4>Skills</h4>
        <div className="skills-input-wrapper">
          <input type="text" value={currentSkill} onChange={(e) => setCurrentSkill(e.target.value)} placeholder="Add a skill" />
          <button type="button" onClick={addSkill} className="add-button">Add</button>
        </div>
        <div className="skills-list">
          {data.skills.map(skill => (
            <div key={skill} className="skill-tag">
              {skill}
              <button onClick={() => removeSkill(skill)}>&times;</button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
