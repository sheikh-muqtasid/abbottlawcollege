import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import Datesheet from '@/models/Datesheet';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    const datesheets = await Datesheet.find().sort({ createdAt: -1 });
    return NextResponse.json(datesheets);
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
    const newDatesheet = await Datesheet.create(data);
    return NextResponse.json(newDatesheet, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
