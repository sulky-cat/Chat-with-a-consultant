import { MESSAGE_STATUS, WS_STATUS } from './constants'

export type Statuses = (typeof WS_STATUS)[keyof typeof WS_STATUS]

export type Message = { id: string; text: string }

export type UserMessage = Message & {
   role: 'user'
   status: (typeof MESSAGE_STATUS)[keyof typeof MESSAGE_STATUS]
}

export type AssistantMessage = Message & {
   role: 'assistant'
}

export type ChatMessage = UserMessage | AssistantMessage

export type IncomingMessage =
   | (Message & {
        type: 'chat'
     })
   | { type: 'ping' }
export type OutgoingMessage = Message & {
   type: 'chat'
}

export type Snapshot = { status: Statuses; messages: ChatMessage[] }
export type Listener = () => void
