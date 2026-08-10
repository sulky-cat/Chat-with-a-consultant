'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type React from 'react'
import { useState } from 'react'

type ProviderProps = {
   children: React.ReactNode
}
export default function Provider({ children }: ProviderProps) {
   // Instead do this, which ensures each request has its own cache:
   const [queryClient] = useState(
      () =>
         new QueryClient({
            defaultOptions: {
               queries: {
                  staleTime: 20 * 1000,
               },
            },
         })
   )

   return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
   )
}
