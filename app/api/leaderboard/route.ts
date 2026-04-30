import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const examId = searchParams.get('examId')
  const limit = parseInt(searchParams.get('limit') || '10')

  const supabase = await createClient()

  let query = supabase
    .from('leaderboard_entries')
    .select(`
      *,
      exams (
        id,
        title
      )
    `)
    .order('percentage', { ascending: false })
    .order('time_spent_seconds', { ascending: true })
    .limit(limit)

  if (examId) {
    query = query.eq('exam_id', examId)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { exam_id, candidate_name, score, percentage, time_spent_seconds, attempt_id } = body

  const supabase = await createClient()

  // Get current rank
  const { count } = await supabase
    .from('leaderboard_entries')
    .select('*', { count: 'exact', head: true })
    .eq('exam_id', exam_id)
    .gt('percentage', percentage)

  const rank = (count || 0) + 1

  const { data, error } = await supabase
    .from('leaderboard_entries')
    .insert({
      exam_id,
      candidate_name,
      score,
      percentage,
      time_spent_seconds,
      attempt_id,
      rank
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
