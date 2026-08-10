'use client'

import { useEffect, useRef } from 'react'

import { useChat } from '@/lib/chat/useChat'

import { ChatHeader } from './ChatHeader'
import { ChatMessage } from './ChatMessage'
import { ChatForm } from './ChatForm'

export const Chat = () => {
   const { status, messages, send, retryConnecting } = useChat()
   const bottomRef = useRef<HTMLLIElement>(null)

   useEffect(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
   }, [messages])

   return (
      <div className=" max-lg:m-auto max-w-130 w-full rounded-xl bg-white shadow-md dark:bg-slate-800 dark:shadow-none">
         <ChatHeader status={status} />

         <ul
            role="log"
            className="h-96 overflow-auto overflow-y-auto space-y-3 bg-slate-50 p-4 dark:bg-slate-950"
         >
            {messages.map((message) => (
               <ChatMessage
                  key={message.id}
                  message={message}
                  retryConnecting={retryConnecting}
               />
            ))}
            <li aria-hidden ref={bottomRef} className="h-0"></li>
         </ul>

         <ChatForm send={send} />
      </div>
   )
}
