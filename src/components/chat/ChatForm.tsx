'use client'

import { useRef, useState, type SubmitEventHandler } from 'react'

type ChatFormProps = { send: (text: string) => void }

export const ChatForm = ({ send }: ChatFormProps) => {
   const [input, setInput] = useState('')
   const inputRef = useRef<HTMLInputElement>(null)

   const submitHandler: SubmitEventHandler<HTMLFormElement> = (e) => {
      e.preventDefault()

      const text = input.trim()

      if (!text) {
         return
      }

      send(text)
      setInput('')
      inputRef.current?.focus()
   }

   return (
      <form
         onSubmit={submitHandler}
         className="flex items-end gap-3 border-t border-slate-200 dark:border-slate-700 p-4"
      >
         <label htmlFor="message" className="sr-only">
            Сообщение
         </label>
         <input
            ref={inputRef}
            id="message"
            type="text"
            value={input}
            onChange={(e) => setInput(e.currentTarget.value)}
            placeholder="Введите сообщение…"
            className="flex-1 rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400                    
       focus:outline-none focus:ring-2 focus:ring-indigo-500"
            autoComplete="off"
         />
         <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white enabled:hover:bg-indigo-500 disabled:opacity-50 transition focus-visible:ring-2           
       focus-visible:ring-indigo-500 cursor-pointer disabled:cursor-not-allowed"
         >
            Отправить
         </button>
      </form>
   )
}
