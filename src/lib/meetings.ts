export type MeetingStatus = 'confirmed' | 'pending' | 'cancelled'

export type Meeting = {
   id: number
   title: string
   date: string
   status: MeetingStatus
}

export const getMeetings = async (): Promise<Meeting[]> => [
   {
      id: 1,
      title: 'Сделать ТЗ',
      date: '2026-08-08T10:00:00.000Z',
      status: 'confirmed',
   },
   {
      id: 2,
      title: 'Созвониться с Александром',
      date: '2026-08-15T10:00:00.000Z',
      status: 'pending',
   },
   {
      id: 3,
      title: 'Принять оффер',
      date: '2026-08-20T10:00:00.000Z',
      status: 'pending',
   },
   {
      id: 4,
      title: 'Расстроиться',
      date: '2026-08-20T10:00:00.000Z',
      status: 'cancelled',
   },
]
