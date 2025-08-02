import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Resume from '@/models/Resume';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();

  try {
    const { title } = await request.json();
    const newResume = new Resume({
      userId: session.user._id,
      title: title || 'Untitled Resume',
      personalInfo: {},
      experience: [],
      skills: [],
    });

    await newResume.save();
    return NextResponse.json(newResume, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error }, { status: 500 });
  }
}
