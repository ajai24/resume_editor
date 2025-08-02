import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Resume from '@/models/Resume';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../auth/[...nextauth]/route';
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';

export async function GET(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();

  try {
    const resume = await Resume.findOne({
      _id: params.id,
      userId: session.user._id,
    });

    if (!resume) {
      return NextResponse.json({ message: 'Resume not found' }, { status: 404 });
    }

    const html = generateResumeHtml(resume);
    
    const browser = await puppeteer.launch({ 
      headless: true, 
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    const page = await browser.newPage();
    
    await page.setContent(html, { waitUntil: 'networkidle0' });
    
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
    
    await browser.close();

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${resume.personalInfo.name || 'resume'}_resume.pdf"`,
      },
    });

  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}

function generateResumeHtml(resume) {
  const experienceHtml = resume.experience.map(exp => `
    <div class="resume-item">
      <h3>${exp.title || 'Job Title'}</h3>
      <h4>${exp.company || 'Company Name'}</h4>
      <p>${exp.description || 'Job description goes here.'}</p>
    </div>
  `).join('');

  const skillsHtml = resume.skills.length > 0 ? resume.skills.join(', ') : 'Skills will be added here';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Resume</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            line-height: 1.6;
          }
          .resume-paper {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
          .resume-header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .resume-header h1 {
            margin: 0;
            color: #333;
            font-size: 2.5em;
          }
          .resume-header p {
            margin: 5px 0;
            color: #666;
            font-size: 1.1em;
          }
          .resume-section {
            margin-bottom: 30px;
          }
          .resume-section h2 {
            color: #333;
            border-bottom: 1px solid #ccc;
            padding-bottom: 5px;
            margin-bottom: 15px;
          }
          .resume-item {
            margin-bottom: 20px;
          }
          .resume-item h3 {
            margin: 0;
            color: #333;
            font-size: 1.2em;
          }
          .resume-item h4 {
            margin: 5px 0;
            color: #666;
            font-style: italic;
          }
          .resume-item p {
            margin: 5px 0;
            color: #444;
          }
        </style>
      </head>
      <body>
        <div class="resume-paper">
          <header class="resume-header">
            <h1>${resume.personalInfo.name || 'Your Name'}</h1>
            <p>${resume.personalInfo.email || 'your.email@example.com'}</p>
            ${resume.personalInfo.phone ? `<p>${resume.personalInfo.phone}</p>` : ''}
          </header>

          <section class="resume-section">
            <h2>Experience</h2>
            ${experienceHtml}
          </section>

          <section class="resume-section">
            <h2>Skills</h2>
            <p>${skillsHtml}</p>
          </section>
        </div>
      </body>
    </html>
  `;
}
