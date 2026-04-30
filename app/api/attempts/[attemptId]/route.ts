import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  const { attemptId } = await params

  try {
    const supabase = await createClient()
    
    const { data, error } = await supabase
      .from('exam_attempts')
      .select(`
        *,
        exam:exams(*, category:categories(*))
      `)
      .eq('id', attemptId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Attempt not found' }, { status: 404 })
      }
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[API] Error fetching attempt:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  const { attemptId } = await params

  try {
    const body = await request.json()
    const { answers, flagged_questions } = body

    const supabase = await createClient()

    // Get current attempt
    const { data: attempt, error: fetchError } = await supabase
      .from('exam_attempts')
      .select('status')
      .eq('id', attemptId)
      .single()

    if (fetchError || !attempt) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 })
    }

    if (attempt.status !== 'in_progress') {
      return NextResponse.json(
        { error: 'Cannot update completed attempt' },
        { status: 400 }
      )
    }

    // Update attempt
    const updateData: Record<string, unknown> = {}
    if (answers !== undefined) updateData.answers = answers
    if (flagged_questions !== undefined) updateData.flagged_questions = flagged_questions

    const { data, error } = await supabase
      .from('exam_attempts')
      .update(updateData)
      .eq('id', attemptId)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[API] Error updating attempt:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
