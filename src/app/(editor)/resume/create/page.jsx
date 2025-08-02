'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateResumePage() {
  const router = useRouter();
  const [status, setStatus] = useState('Creating your new resume...');

  useEffect(() => {
    const createNewResume = async () => {
      try {

        const res = await fetch('/api/resumes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ title: 'My New Resume' }),
        });

        if (!res.ok) {
          throw new Error('Failed to create resume');
        }

        const newResume = await res.json();
        
        router.push(`/resume/${newResume._id}/edit`);

      } catch (error) {
        console.error(error);
        setStatus('Could not create resume. Please try again later.');
      }
    };

    createNewResume();
  }, [router]);

  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <p>{status}</p>
    </div>
  );
}
