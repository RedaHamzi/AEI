import * as React from "react"
import { cn } from "../../lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full bg-transparent border-0 border-b border-[rgba(214,188,134,.28)] text-[#f1ebdc] placeholder:text-[#8a8474] px-0 py-[10px] text-base font-['Manrope'] rounded-none focus-visible:outline-none focus-visible:border-b-[#c9a86a] disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-colors duration-[250ms]",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
