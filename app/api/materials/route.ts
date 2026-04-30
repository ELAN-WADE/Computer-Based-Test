import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const examId = searchParams.get('examId')
  const categoryId = searchParams.get('categoryId')
  const type = searchParams.get('type')

  const supabase = await createClient()

  let query = supabase
    .from('study_materials')
    .select(`
      *,
      exams (
        id,
        title
      ),
      categories (
        id,
        name,
        color
      )
    `)
    .order('order_index', { ascending: true })

  if (examId) {
    query = query.eq('exam_id', examId)
  }

  if (categoryId) {
    query = query.eq('category_id', categoryId)
  }

  if (type) {
    query = query.eq('material_type', type)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
