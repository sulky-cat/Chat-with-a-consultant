export const WS_STATUS = {
   CONNECTING: 'connecting',
   CONNECTED: 'connected',
   DISCONECTED: 'disconnected',
} as const

export const MESSAGE_STATUS = {
   SENDING: 'sending',
   SENT: 'sent',
   PENDING: 'pending',
} as const

export const INITIAL_SNAPSHOT = {
   status: WS_STATUS.CONNECTING,
   messages: [],
}

export const INITIAL_BACKOFF = 500
