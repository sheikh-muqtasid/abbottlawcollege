import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import LATCalendar from '@/models/LATCalendar';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    const calendar = await LATCalendar.findOne().sort({ updatedAt: -1 });
    return NextResponse.json(calendar);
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

    const { imageUrl } = await req.json();
    await dbConnect();

    // Upsert the single calendar record
    const updated = await LATCalendar.findOneAndUpdate(
      {}, 
      { imageUrl, updatedAt: new Date() },
      { upsert: true, new: true }
    );

    return NextResponse.json({ message: 'LAT Calendar updated successfully', data: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
