import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const results = await prisma.testResult.findMany({
      orderBy: { completedAt: 'desc' },
      take: 20,
    });
    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.warn('Prisma MySQL query failed:', error);
    return NextResponse.json({ success: true, data: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await prisma.testResult.create({
      data: {
        testType: body.testType || 'timed_1m',
        targetTitle: body.targetTitle || 'Speed Test',
        wpm: Number(body.wpm) || 0,
        cpm: Number(body.cpm) || 0,
        accuracy: Number(body.accuracy) || 0,
        durationSeconds: Number(body.durationSeconds) || 60,
        mistakesCount: Number(body.mistakesCount) || 0,
        missedKeysJson: JSON.stringify(body.missedKeys || {}),
      },
    });
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Error saving test result:', error);
    return NextResponse.json({ success: false, message: 'Database save failed' }, { status: 500 });
  }
}
