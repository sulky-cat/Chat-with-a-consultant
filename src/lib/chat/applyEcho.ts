import { MESSAGE_STATUS } from './constants'
import type {
   ChatMessage,
   IncomingMessage,
   UserMessage,
   AssistantMessage,
} from './types'

export function applyEcho(
   messages: ChatMessage[],
   incomingMessage: Extract<IncomingMessage, { type: 'chat' }>
) {
   const foundMessage = messages.find(
      (msg): msg is UserMessage =>
         msg.id === incomingMessage.id && msg.role === 'user'
   )

   if (!foundMessage || foundMessage.status !== MESSAGE_STATUS.SENDING) {
      return messages
   }

   const modifiedMessages = messages.map((msg) =>
      msg.id === incomingMessage.id
         ? { ...msg, status: MESSAGE_STATUS.SENT }
         : msg
   )

   const assistantMessage: AssistantMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      text: incomingMessage.text,
   }

   return [...modifiedMessages, assistantMessage]
}
