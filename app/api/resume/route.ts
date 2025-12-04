import { NextRequest, NextResponse } from 'next/server';
import { getResumeData, saveResumeData } from '@/lib/data';
import { ResumeData } from '@/types/resume';

export async function GET() {
  try {
    const data = getResumeData();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: '获取数据失败' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data: ResumeData = await request.json();
    saveResumeData(data);
    return NextResponse.json({ success: true, message: '数据保存成功' });
  } catch (error) {
    return NextResponse.json(
      { error: '保存数据失败' },
      { status: 500 }
    );
  }
}

