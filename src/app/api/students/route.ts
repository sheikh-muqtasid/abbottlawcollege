import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import Student from '@/models/Student';
import { authOptions } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const semester = searchParams.get('semester');
    const section = searchParams.get('section');
    const programType = searchParams.get('programType') || 'SEMESTER';

    const query: any = { department: 'LLB', isActive: true, programType };
    if (semester) query.semester = semester;
    if (section) query.section = section.toUpperCase();

    const students = await Student.find(query).sort({ rollNo: 1 });
    return NextResponse.json(students);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const data = await req.json();

    // Validate required fields
    if (!data.name || !data.rollNo || !data.fatherName || !data.semester || !data.section) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const student = await Student.create({
      ...data,
      section: data.section.toUpperCase(),
      department: 'LLB',
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
