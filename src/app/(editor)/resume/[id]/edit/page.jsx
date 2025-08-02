'use client';

import { useState, useEffect } from 'react';
import ResumeForm from '@/components/ResumeForm';
import ResumePreview from '@/components/ResumePreview';
import './edit.css';

const initialData = {
  personalInfo: {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '123-456-7890',
    linkedin: 'linkedin.com/in/janedoe',
  },
  experience: [
    {
      id: 1,
      title: 'Software Engineer',
      company: 'Tech Solutions Inc.',
      description: 'Developed scalable web applications using modern JavaScript frameworks.',
    },
  ],
  skills: ['JavaScript', 'React', 'Node.js'],
};


export default function EditResumePage({ params }) {
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setResumeData(initialData);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return <div>Loading Editor...</div>;
  }

  return (
    <div className="editor-container">
      <div className="form-pane">
        <ResumeForm 
          data={resumeData} 
          setData={setResumeData} 
          resumeId={params.id} 
        />
      </div>
      <div className="preview-pane">
        <ResumePreview data={resumeData} />
      </div>
    </div>
  );
}
