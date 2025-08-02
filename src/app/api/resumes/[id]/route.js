import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Resume from '@/models/Resume';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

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

    return NextResponse.json(resume, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();

  try {
    const updatedData = await request.json();
    
    const updatedResume = await Resume.findOneAndUpdate(
      { _id: params.id, userId: session.user._id },
      updatedData,
      { new: true, runValidators: true } 
    );

    if (!updatedResume) {
      return NextResponse.json({ message: 'Resume not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json(updatedResume, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();

  try {
    const deletedResume = await Resume.findOneAndDelete({
      _id: params.id,
      userId: session.user._id, 
    });

    if (!deletedResume) {
      return NextResponse.json({ message: 'Resume not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Resume deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}
