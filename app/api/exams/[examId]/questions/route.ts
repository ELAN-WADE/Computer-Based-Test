import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ examId: string }> }
) {
  const { examId } = await params
  const searchParams = request.nextUrl.searchParams
  const includeAnswers = searchParams.get('include_answers') === 'true'

  try {
    const supabase = await createClient()
    
    // First verify the exam exists
    const { data: exam, error: examError } = await supabase
      .from('exams')
      .select('id, title')
      .eq('id', examId)
      .single()

    if (examError || !exam) {
      return NextResponse.json({ error: 'Exam not found' }, { status: 404 })
    }

    // Get questions
    const { data: questions, error } = await supabase
      .from('questions')
      .select('*')
      .eq('exam_id', examId)
      .order('order_index')

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Remove correct answers if not requested (for exam taking)
    const processedQuestions = includeAnswers
      ? questions
      : questions?.map(q => ({
          ...q,
          correct_answer: undefined,
          explanation: undefined
        }))

    return NextResponse.json({
      data: processedQuestions,
      examId,
      totalQuestions: questions?.length || 0
    })
  } catch (error) {
    console.error('[API] Error fetching questions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
