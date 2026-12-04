import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import AttendanceSession from '@/models/AttendanceSession';
import AttendanceEntry from '@/models/AttendanceEntry';
import { authOptions } from '@/lib/auth';

// GET: List all sessions for a semester/section, or get a specific date session with entries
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
    const date = searchParams.get('date'); // ISO date string

    const query: any = { department: 'LLB', programType };
    if (semester) query.semester = semester;
    if (section) query.section = section.toUpperCase();

    if (date) {
      // Get specific session for a date with its entries
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }

    const sessions = await AttendanceSession.find(query).sort({ date: -1 });

    if (date && sessions.length > 0) {
      // Return session with entries
      const entries = await AttendanceEntry.find({ sessionId: sessions[0]._id })
        .populate('studentId', 'name rollNo fatherName');
      return NextResponse.json({ session: sessions[0], entries });
    }

    return NextResponse.json(sessions);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Create a session and save bulk attendance entries
export async function POST(req: Request) {
  try {
    const authSession = await getServerSession(authOptions) as any;
    if (!authSession || authSession.user?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { date, semester, section, programType, isHoliday, holidayReason, entries } = await req.json();

    if (!date || !semester || !section) {
      return NextResponse.json({ error: 'date, semester and section are required' }, { status: 400 });
    }

    const sessionDate = new Date(date);
    sessionDate.setHours(0, 0, 0, 0);

    // Upsert the session (update if already exists for that date/sem/section)
    const attendanceSession = await AttendanceSession.findOneAndUpdate(
      {
        date: sessionDate,
        semester,
        section: section.toUpperCase(),
        programType: programType || 'SEMESTER',
      },
      {
        isHoliday: isHoliday || false,
        holidayReason: holidayReason || '',
        markedBy: authSession.user?.email || authSession.user?.name || '',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Save attendance entries if not a holiday
    if (!isHoliday && entries && Array.isArray(entries)) {
      const bulkOps = entries.map((entry: { studentId: string; status: string }) => ({
        updateOne: {
          filter: { sessionId: attendanceSession._id, studentId: entry.studentId },
          update: { $set: { status: entry.status } },
          upsert: true,
        },
      }));

      if (bulkOps.length > 0) {
        await AttendanceEntry.bulkWrite(bulkOps);
      }
    }

    return NextResponse.json(
      { message: 'Attendance saved successfully', sessionId: attendanceSession._id },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
