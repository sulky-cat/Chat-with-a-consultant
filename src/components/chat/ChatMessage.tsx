'use client'

import { MESSAGE_STATUS } from '@/lib/chat/constants'
import type { ChatMessage as ChatMessageType } from '@/lib/chat/types'

type ChatMessageProps = {
   message: ChatMessageType
   retryConnecting: (id: string) => void
}

export const ChatMessage = ({ message, retryConnecting }: ChatMessageProps) => {
   const isUser = message.role === 'user'

   return (
      <li
         className={`flex ${
            isUser ? 'justify-end' : 'justify-start'
         } animate-fade-slide motion-reduce:animate-none`}
      >
         <div className="min-w-0">
            <div
               className={`break-words rounded-2xl px-4 py-2.5 text-sm ${
                  isUser
                     ? 'ml-auto bg-indigo-600 text-white dark:bg-indigo-500'
                     : 'bg-white border border-slate-200 dark:bg-slate-700 dark:border-slate-700 dark:text-slate-100'
               }`}
            >
               {message.text}
            </div>

            {isUser && message.status === MESSAGE_STATUS.SENDING && (
               <p className="mt-1 text-xs text-slate-400">Отправляется…</p>
            )}

            {isUser && message.status === MESSAGE_STATUS.PENDING && (
               <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs text-amber-600 dark:text-amber-400">
                     Ожидает соединения
                  </span>
                  <button
                     onClick={() => retryConnecting(message.id)}
                     type="button"
                     className="text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                     aria-label="Повторить отправку"
                  >
                     Повторить
                  </button>
               </div>
            )}
         </div>
      </li>
   )
}
