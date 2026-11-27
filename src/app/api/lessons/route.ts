import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { INITIAL_LESSONS } from '@/lib/lessonsData';

export async function GET() {
  try {
    const lessons = await prisma.lesson.findMany({
      orderBy: [{ moduleNumber: 'asc' }, { orderIndex: 'asc' }],
    });
    if (lessons.length > 0) {
      return NextResponse.json({ success: true, data: lessons });
    }
  } catch (error) {
    // Database connection error (e.g. MySQL server not running locally)
    console.warn('Prisma MySQL query failed, falling back to static lessons:', error);
  }
  return NextResponse.json({ success: true, data: INITIAL_LESSONS });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newLesson = await prisma.lesson.create({
      data: {
        title: body.title,
        titleBn: body.titleBn || body.title,
        moduleNumber: Number(body.moduleNumber) || 1,
        orderIndex: Number(body.orderIndex) || 1,
        targetText: body.targetText,
        difficulty: body.difficulty || 'beginner',
        description: body.description || '',
        keyFocus: body.keyFocus || '',
      },
    });
    return NextResponse.json({ success: true, data: newLesson });
  } catch (error) {
    console.error('Error saving lesson:', error);
    return NextResponse.json({ success: false, message: 'Database save failed' }, { status: 500 });
  }
}
