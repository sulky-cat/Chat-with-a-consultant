'use client'

import type { Meeting } from '@/lib/meetings'
import { useQuery } from '@tanstack/react-query'

type MeetingsListProps = {
   initialMeetings: Meeting[]
}

export const MeetingsList = ({ initialMeetings }: MeetingsListProps) => {
   const {
      isPending,
      isFetching,
      error,
      data: meetings,
      refetch,
      dataUpdatedAt,
   } = useQuery<Meeting[]>({
      queryKey: ['meetings'],
      queryFn: () =>
         fetch('/api/meetings').then((res) => {
            if (!res.ok) {
               throw new Error(`Ошибка API: ${res.status}`)
            }
            return res.json()
         }),
      initialData: initialMeetings,
   })

   if (isPending) return <div role="status">Загрузка...</div>

   if (error) return <div role="alert">Ошибка: {error.message}</div>

   return (
      <>
         <div className="flex items-center justify-between mb-3">
            <button
               onClick={() => refetch()}
               disabled={isFetching}
               className={`inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-60 transition focus-visible:ring-2 focus-visible:ring-indigo-500
                  ${isFetching ? 'cursor-not-allowed' : 'cursor-pointer'}`}
               aria-label={
                  isFetching ? 'Обновление…' : 'Обновить список встреч'
               }
            >
               {isFetching ? (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
               ) : null}
               Обновить
            </button>

            {dataUpdatedAt && (
               <p
                  className="text-xs text-slate-400 dark:text-slate-500"
                  suppressHydrationWarning
               >
                  {dataUpdatedAt > 0 &&
                     `Обновлено в ${new Date(dataUpdatedAt).toLocaleTimeString(
                        'ru-RU'
                     )}`}
               </p>
            )}
         </div>

         <ul
            aria-label="Список встреч"
            className="space-y-3 overflow-y-auto lg:flex-1 max-lg:max-h-100 max-lg:overflow-auto"
         >
            {meetings.map((meeting) => (
               <li
                  key={meeting.id}
                  className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm hover:shadow-md transition dark:shadow-none"
               >
                  <article>
                     <h3 className="font-medium text-slate-900 dark:text-slate-100 mb-2.5">
                        {meeting.title}
                     </h3>
                     <div className="flex gap-x-1 items-center">
                        <time
                           className="text-sm text-slate-500 dark:text-slate-400"
                           dateTime={meeting.date}
                           suppressHydrationWarning
                        >
                           {new Date(meeting.date).toLocaleDateString('ru-RU')}
                        </time>
                        <span
                           className={`badge 
                           ${
                              meeting.status === 'confirmed'
                                 ? 'badge-confirmed'
                                 : meeting.status === 'pending'
                                 ? 'badge-pending'
                                 : 'badge-cancelled'
                           }
                           `}
                        >
                           {meeting.status === 'confirmed'
                              ? 'Подтверждена'
                              : meeting.status === 'pending'
                              ? 'Ожидает'
                              : 'Отменена'}
                        </span>
                     </div>
                  </article>
               </li>
            ))}
         </ul>
      </>
   )
}
