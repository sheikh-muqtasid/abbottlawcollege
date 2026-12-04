import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import AttendanceSession from '@/models/AttendanceSession';
import AttendanceEntry from '@/models/AttendanceEntry';
import { authOptions } from '@/lib/auth';

// GET: Get a single session with all entries
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const attendanceSession = await AttendanceSession.findById(id);
    if (!attendanceSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const entries = await AttendanceEntry.find({ sessionId: id })
      .populate('studentId', 'name rollNo fatherName');

    return NextResponse.json({ session: attendanceSession, entries });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH: Toggle holiday status on a session
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const authSession = await getServerSession(authOptions) as any;
    if (!authSession || authSession.user?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const data = await req.json();

    const updatedSession = await AttendanceSession.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true }
    );

    if (!updatedSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    return NextResponse.json(updatedSession);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Remove a session and all its entries
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const authSession = await getServerSession(authOptions) as any;
    if (!authSession || authSession.user?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    await AttendanceEntry.deleteMany({ sessionId: id });
    await AttendanceSession.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Session deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
