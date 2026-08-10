import { Chat } from '@/components/chat'
import { MeetingsList } from '@/components/MeetingsList'
import { getMeetings } from '@/lib/meetings'

import type { Metadata } from 'next'

export const metadata: Metadata = {
   title: 'Чат',
}

export default async function ChatPage() {
   const meetings = await getMeetings()

   return (
      <main className="max-w-6xl mx-auto p-4 md:p-6">
         <header className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
               Чат с консультантом
            </h1>
         </header>
         <div className="grid md:grid-cols-[340px_1fr] gap-8">
            <section className="max-sm:max-h-[calc(100vh-9rem)] flex flex-col">
               <h2 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-3">
                  Встречи
               </h2>
               <MeetingsList initialMeetings={meetings} />
            </section>

            <section className="h-[calc(100vh-9rem)]">
               <h2 className="sr-only">Чат</h2>
               <Chat />
            </section>
         </div>
      </main>
   )
}
