import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Student from '@/models/Student';
import News from '@/models/News';
import AttendanceSession from '@/models/AttendanceSession';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    // 1. Total Students
    const totalStudents = await Student.countDocuments();

    // 2. News Posted
    const totalNews = await News.countDocuments();

    // 3. Attendance Sessions Count
    const totalSessions = await AttendanceSession.countDocuments();

    // 4. Recent Activities from actual database entries
    const recentNews = await News.find().sort({ createdAt: -1 }).limit(3).lean();
    const recentSessions = await AttendanceSession.find().sort({ createdAt: -1 }).limit(3).lean();

    const activities: any[] = [];

    recentSessions.forEach((s: any) => {
      activities.push({
        id: s._id.toString(),
        type: 'ATTENDANCE',
        text: `Attendance marked for ${s.department || 'LLB'} ${s.semester} (${s.programType === 'YEAR' ? 'Annual' : 'Semester'}) Section ${s.section}`,
        timestamp: s.createdAt || s.updatedAt || new Date(),
      });
    });

    recentNews.forEach((n: any) => {
      activities.push({
        id: n._id.toString(),
        type: 'NEWS',
        text: `New ${n.type.toLowerCase()} posted: "${n.title}"`,
        timestamp: n.createdAt || new Date(),
      });
    });

    // Sort combined activities descending
    activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return NextResponse.json({
      totalStudents,
      totalNews,
      totalSessions,
      activities: activities.slice(0, 5),
    }, { status: 200 });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard stats' }, { status: 500 });
  }
}
