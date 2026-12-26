import { AnimatePresence, motion } from 'motion/react'
import { LuCircleCheck } from 'react-icons/lu'

export type ToastState = { id: number; message: string } | null

export function Toast({ toast }: { toast: ToastState }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="flex items-center gap-2.5 rounded-full border border-line bg-surface/95 py-2.5 pr-5 pl-3 text-sm shadow-2xl shadow-black/20 backdrop-blur-xl"
          >
            <LuCircleCheck className="size-4.5 text-accent" aria-hidden="true" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
