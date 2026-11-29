import * as React from 'react'
import { cn } from '@/lib/utils'

const Progress = React.forwardRef(({ className, value = 0, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('relative h-2.5 w-full overflow-hidden rounded-full bg-slate-200', className)}
    {...props}
  >
    <div
      className="h-full bg-[#2563EB] transition-all duration-300 ease-out"
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
))
Progress.displayName = 'Progress'

export { Progress }
