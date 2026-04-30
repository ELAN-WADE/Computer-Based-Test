import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { exam_id, candidate_name, candidate_email } = body

    if (!exam_id || !candidate_name) {
      return NextResponse.json(
        { error: 'exam_id and candidate_name are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    
    // Verify exam exists and is published
    const { data: exam, error: examError } = await supabase
      .from('exams')
      .select('id, status')
      .eq('id', exam_id)
      .eq('status', 'published')
      .single()

    if (examError || !exam) {
      return NextResponse.json(
        { error: 'Exam not found or not available' },
        { status: 404 }
      )
    }

    // Create attempt
    const { data, error } = await supabase
      .from('exam_attempts')
      .insert({
        exam_id,
        candidate_name,
        candidate_email: candidate_email || null,
        status: 'in_progress',
        answers: {},
        flagged_questions: []
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    console.error('[API] Error creating attempt:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const candidateName = searchParams.get('candidate_name')
  const examId = searchParams.get('exam_id')
  const status = searchParams.get('status')

  try {
    const supabase = await createClient()
    
    let query = supabase
      .from('exam_attempts')
      .select(`
        *,
        exam:exams(*, category:categories(*))
      `)
      .order('created_at', { ascending: false })

    if (candidateName) {
      query = query.eq('candidate_name', candidateName)
    }
    if (examId) {
      query = query.eq('exam_id', examId)
    }
    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    console.error('[API] Error fetching attempts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
