import * as React from 'react'
import { cn } from '@/lib/utils'

export function Dialog({ open, children }: { open: boolean; children: React.ReactNode }) {
  if (!open) return null
  return <div className="fixed inset-0 z-50 bg-black/30 p-4">{children}</div>
}

export function DialogContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto mt-24 max-w-lg rounded-xl bg-white p-6', className)}>{children}</div>
}
