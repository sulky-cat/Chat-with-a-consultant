import { getMeetings } from '@/lib/meetings'
import { NextResponse } from 'next/server'

export async function GET(): Promise<Response> {
   const meetings = await getMeetings()

   return NextResponse.json(meetings)
}
