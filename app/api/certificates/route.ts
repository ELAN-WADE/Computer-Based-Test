import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

function generateCertificateNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `CBT-${timestamp}-${random}`
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const candidateName = searchParams.get('candidateName')

  const supabase = await createClient()

  let query = supabase
    .from('certificates')
    .select('*')
    .order('issued_at', { ascending: false })

  if (candidateName) {
    query = query.eq('candidate_name', candidateName)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { attempt_id, candidate_name, exam_title, score } = body

  const supabase = await createClient()

  // Check if certificate already exists for this attempt
  const { data: existing } = await supabase
    .from('certificates')
    .select('id')
    .eq('attempt_id', attempt_id)
    .single()

  if (existing) {
    return NextResponse.json({ error: 'Certificate already exists for this attempt' }, { status: 400 })
  }

  const certificate_number = generateCertificateNumber()
  const valid_until = new Date()
  valid_until.setFullYear(valid_until.getFullYear() + 2) // Valid for 2 years

  const { data, error } = await supabase
    .from('certificates')
    .insert({
      attempt_id,
      certificate_number,
      candidate_name,
      exam_title,
      score,
      valid_until: valid_until.toISOString()
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
