'use client'

import { applyEcho } from './applyEcho'
import {
   INITIAL_BACKOFF,
   INITIAL_SNAPSHOT,
   MESSAGE_STATUS,
   WS_STATUS,
} from './constants'

import type {
   ChatMessage,
   IncomingMessage,
   Listener,
   Message,
   OutgoingMessage,
   Snapshot,
   Statuses,
} from './types'

export class ChatClient {
   // Служебное
   private snapshot: Snapshot = INITIAL_SNAPSHOT
   private listeners = new Set<Listener>()
   private started = false

   // Работа с WS
   private ws: WebSocket | null = null
   private url: string

   // Восстановление подключения
   private backoff = INITIAL_BACKOFF
   private reconnectTimer: ReturnType<typeof setTimeout> | undefined

   // пинг-понг
   private pingInterval: ReturnType<typeof setTimeout> | undefined
   private pongTimeout: ReturnType<typeof setTimeout> | undefined

   constructor(url: string) {
      this.url = url
   }

   // Работа с WS
   send = (text: string) => {
      const wsIsOpen = this.ws?.readyState === WebSocket.OPEN

      const newMessage: ChatMessage = {
         id: crypto.randomUUID(),
         role: 'user',
         status: wsIsOpen ? MESSAGE_STATUS.SENDING : MESSAGE_STATUS.PENDING,
         text,
      }
      // Формирование массива ссобьщений
      this.updateMessages([...this.snapshot.messages, newMessage])

      if (wsIsOpen) {
         // Делаю "ответ"
         const outgoingMessage: OutgoingMessage = {
            id: newMessage.id,
            text,
            type: 'chat',
         }
         this.ws?.send(JSON.stringify(outgoingMessage))
      }
   }
   retryConnecting = (id: Message['id']) => {
      // CLOSED
      if (this.ws?.readyState === WebSocket.CLOSED) {
         if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer)
         }

         this.backoff = INITIAL_BACKOFF
         this.connect()
         return
      }

      // CONNECTING
      if (this.ws?.readyState !== WebSocket.OPEN) {
         return
      }

      const pendingMessage = this.snapshot.messages.find(
         (msg) =>
            msg.id === id &&
            msg.role === 'user' &&
            msg.status === MESSAGE_STATUS.PENDING
      )
      if (!pendingMessage) return

      this.updateMessages(
         this.snapshot.messages.map((m) =>
            m.id === id ? { ...m, status: MESSAGE_STATUS.SENDING } : m
         )
      )
      this.ws.send(
         JSON.stringify({
            type: 'chat',
            id: pendingMessage.id,
            text: pendingMessage.text,
         })
      )
   }

   private connect() {
      const ws = new WebSocket(this.url)
      this.ws = ws

      ws.onopen = () => this.onOpen(ws)
      ws.onclose = () => this.onClose(ws)
      ws.onmessage = (e) => this.onMessage(e)
      ws.onerror = () => this.onError()
   }
   // События
   private onOpen(ws: WebSocket) {
      this.updateStatus(WS_STATUS.CONNECTED)

      this.backoff = INITIAL_BACKOFF
      this.resendPendingMessages()

      this.startPingPong()
   }
   private onClose(ws: WebSocket) {
      // Если закрылся не текущий сокет, то игнорим
      if (this.ws !== ws) return

      if (this.pingInterval) clearInterval(this.pingInterval)
      if (this.pongTimeout) clearTimeout(this.pongTimeout)

      this.updateStatus(WS_STATUS.DISCONECTED)

      this.updateMessages(
         this.snapshot.messages.map((msg) =>
            msg.role === 'user' && msg.status === MESSAGE_STATUS.SENDING
               ? { ...msg, status: MESSAGE_STATUS.PENDING }
               : msg
         )
      )

      this.reconnectTimer = setTimeout(() => {
         console.log('reconnectTimer', this.backoff)
         this.connect()
         this.backoff = Math.min(this.backoff * 2, 8000)
      }, this.backoff)
   }
   private onMessage(e: MessageEvent) {
      if (this.pongTimeout) clearTimeout(this.pongTimeout)

      let data: IncomingMessage

      try {
         data = JSON.parse(e.data)
      } catch {
         this.updateMessages([
            ...this.snapshot.messages,
            { id: crypto.randomUUID(), text: e.data, role: 'assistant' },
         ])
         return
      }

      // ping-pong
      if (data.type === 'ping') return
      this.updateMessages(applyEcho(this.snapshot.messages, data))
   }
   private onError() {
      this.updateStatus(WS_STATUS.DISCONECTED)
   }

   // Полуслужебное (обновление состояний)
   private updateStatus(status: Statuses) {
      this.snapshot = { ...this.snapshot, status }
      this.notify()
   }
   private updateMessages(messages: ChatMessage[]) {
      this.snapshot = { ...this.snapshot, messages }
      this.notify()
   }
   private resendPendingMessages() {
      const pendingMessages = this.snapshot.messages.filter(
         (msg) => msg.role === 'user' && msg.status === MESSAGE_STATUS.PENDING
      )

      for (const msg of pendingMessages) {
         const outgoing: OutgoingMessage = {
            id: msg.id,
            text: msg.text,
            type: 'chat',
         }
         this.ws?.send(JSON.stringify(outgoing))
      }
      this.updateMessages(
         this.snapshot.messages.map((m) =>
            m.role === 'user' && m.status === MESSAGE_STATUS.PENDING
               ? { ...m, status: MESSAGE_STATUS.SENDING }
               : m
         )
      )
   }
   private startPingPong() {
      this.pingInterval = setInterval(() => {
         if (this.ws?.readyState !== WebSocket.OPEN) return

         this.ws.send(JSON.stringify({ type: 'ping' }))

         this.pongTimeout = setTimeout(() => {
            this.ws?.close()
         }, 5000)
      }, 10000)
   }

   // Служебное
   subscribe = (cb: Listener) => {
      this.listeners.add(cb)

      if (!this.started) {
         this.started = true
         this.connect()
      }

      return () => {
         this.listeners.delete(cb)
      }
   }
   getSnapshot = (): Snapshot => this.snapshot
   private notify() {
      this.listeners.forEach((cb) => cb())
   }
}

export const chatClient = new ChatClient(
   process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:8081'
)
