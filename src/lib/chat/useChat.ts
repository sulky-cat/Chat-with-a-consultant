'use client'

import { useSyncExternalStore } from 'react'

import { chatClient } from './client'
import { INITIAL_SNAPSHOT } from './constants'

import type { Snapshot } from './types'

export function useChat() {
   const snapshot = useSyncExternalStore(
      chatClient.subscribe,
      chatClient.getSnapshot,
      (): Snapshot => INITIAL_SNAPSHOT
   )

   return {
      status: snapshot.status,
      messages: snapshot.messages,
      send: chatClient.send,
      retryConnecting: chatClient.retryConnecting,
   }
}
