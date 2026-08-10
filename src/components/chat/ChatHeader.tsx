'use client'

import { WS_STATUS } from '@/lib/chat/constants'
import type { Statuses } from '@/lib/chat/types'

type ChatHeaderProps = { status: Statuses }

const NETWORK_STATUS = {
   [WS_STATUS.CONNECTED]: 'В сети',
   [WS_STATUS.CONNECTING]: 'Подключение…',
   [WS_STATUS.DISCONECTED]: 'Нет связи',
}

export const ChatHeader = ({ status }: ChatHeaderProps) => {
   return (
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 px-4 py-3">
         <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-600 dark:bg-indigo-900     
          dark:text-indigo-300"
         >
            К
         </span>
         <div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
               Консультант
            </p>
            <p
               role="status"
               aria-live="polite"
               className="text-xs text-slate-500 dark:text-slate-400"
            >
               <span
                  className={`mr-1 inline-block h-2 w-2 rounded-full ${
                     status === WS_STATUS.CONNECTED
                        ? 'bg-emerald-500'
                        : status === WS_STATUS.CONNECTING
                        ? 'animate-pulse bg-amber-500'
                        : 'bg-red-500'
                  }`}
               />
               {NETWORK_STATUS[status]}
            </p>
         </div>
      </div>
   )
}
