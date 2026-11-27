import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { PRACTICE_PARAGRAPHS } from '@/lib/lessonsData';

export async function GET() {
  try {
    const paragraphs = await prisma.practiceParagraph.findMany({
      orderBy: { createdAt: 'desc' },
    });
    if (paragraphs.length > 0) {
      return NextResponse.json({ success: true, data: paragraphs });
    }
  } catch (error) {
    console.warn('Prisma MySQL query failed, falling back to static paragraphs:', error);
  }
  return NextResponse.json({ success: true, data: PRACTICE_PARAGRAPHS });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newParagraph = await prisma.practiceParagraph.create({
      data: {
        title: body.title,
        category: body.category || 'government',
        content: body.content,
        wordCount: body.content.split(/\s+/).filter(Boolean).length,
        difficulty: body.difficulty || 'intermediate',
      },
    });
    return NextResponse.json({ success: true, data: newParagraph });
  } catch (error) {
    console.error('Error saving paragraph:', error);
    return NextResponse.json({ success: false, message: 'Database save failed' }, { status: 500 });
  }
}
