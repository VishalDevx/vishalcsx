import { NextResponse } from 'next/server'
import { readDataFile } from '@/lib/data'

// Only these public content files may be read. Never accept arbitrary paths.
const PUBLIC_FILES = new Set(['profile', 'projects', 'skills', 'blogs', 'about', 'experience', 'site'])

export async function GET(request: Request) {
  const file = new URL(request.url).searchParams.get('file')

  if (!file || !PUBLIC_FILES.has(file)) {
    return NextResponse.json({ error: 'Unknown file' }, { status: 404 })
  }

  try {
    return NextResponse.json(readDataFile(`${file}.json`))
  } catch {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }
}
