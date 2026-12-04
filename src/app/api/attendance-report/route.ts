import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import AttendanceSession from '@/models/AttendanceSession';
import AttendanceEntry from '@/models/AttendanceEntry';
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

    if (!semester || !section) {
      return NextResponse.json({ error: 'semester and section are required' }, { status: 400 });
    }

    const sectionUC = section.toUpperCase();

    const sessions = await AttendanceSession.find({
      semester,
      section: sectionUC,
      programType,
      department: 'LLB',
      isHoliday: false,
    }).lean() as any[];

    const sessionIds = sessions.map((s: any) => s._id);
    const totalWorkingDays = sessions.length;

    // 2. Get all attendance entries for these sessions to find all students who attended
    const entries = await AttendanceEntry.find({
      sessionId: { $in: sessionIds },
    }).lean() as any[];

    // 3. Find IDs of all students who "belong" to this report:
    // a) Students who are currently in this semester/section
    const currentStudents = await Student.find({
      semester,
      section: sectionUC,
      programType,
      department: 'LLB',
      isActive: true,
    }).lean();

    // b) Students who have at least one attendance entry in these sessions (historical)
    const attendeeIds = [...new Set(entries.map(e => e.studentId.toString()))];
    const historicalStudents = await Student.find({
      _id: { $in: attendeeIds },
      isActive: true, // Only show students who weren't deleted
      semester: { $ne: semester } // Only those NOT in the current currentStudents list
    }).lean();

    const allStudents = [...currentStudents, ...historicalStudents].sort((a, b) => a.rollNo.localeCompare(b.rollNo)) as any[];

    // 4. Build a lookup map: studentId -> { P: n, A: n, L: n }
    const statsMap: Record<string, { P: number; A: number; L: number }> = {};

    for (const student of allStudents) {
      const id = student._id.toString();
      statsMap[id] = { P: 0, A: 0, L: 0 };
    }

    for (const entry of entries) {
      const sid = entry.studentId.toString();
      if (statsMap[sid]) {
        statsMap[sid][entry.status as 'P' | 'A' | 'L']++;
      }
    }

    // 5. Build the report
    const report = allStudents.map((student: any) => {
      const id = student._id.toString();
      const stats = statsMap[id] || { P: 0, A: 0, L: 0 };
      const attended = stats.P + stats.L; // Leave counts as present for threshold
      const percentage = totalWorkingDays > 0
        ? Math.round((attended / totalWorkingDays) * 100 * 10) / 10
        : 0;

      return {
        _id: id,
        name: student.name,
        rollNo: student.rollNo,
        fatherName: student.fatherName,
        section: student.section,
        present: stats.P,
        absent: stats.A,
        leave: stats.L,
        workingDays: totalWorkingDays,
        attended,
        percentage,
        status: percentage >= 75 ? 'good' : percentage >= 65 ? 'warning' : 'danger',
      };
    });

    // 6. Get holiday list
    const holidays = await AttendanceSession.find({
      semester,
      section: sectionUC,
      programType,
      isHoliday: true,
    }).select('date holidayReason').lean();

    return NextResponse.json({
      report,
      totalWorkingDays,
      totalStudents: allStudents.length,
      holidayCount: holidays.length,
      holidays,
      semester,
      section: sectionUC,
      programType,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
