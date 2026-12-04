import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import AdmissionDate from '@/models/AdmissionDate';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    const dates = await AdmissionDate.find({});
    return NextResponse.json(dates);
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

    const { dates } = await req.json();
    await dbConnect();

    // Bulk update or create
    const operations = dates.map((item: any) => ({
      updateOne: {
        filter: { event: item.event },
        update: { 
          earlyAction: item.earlyAction, 
          regularDecision: item.regularDecision,
          updatedAt: new Date()
        },
        upsert: true
      }
    }));

    await AdmissionDate.bulkWrite(operations);

    return NextResponse.json({ message: 'Admission dates updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
