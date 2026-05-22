import * as React from "react"
import { cn } from "../../lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex w-full bg-transparent border-0 border-b border-[rgba(214,188,134,.28)] text-[#f1ebdc] placeholder:text-[#8a8474] px-0 py-[10px] text-base font-['Manrope'] rounded-none focus-visible:outline-none focus-visible:border-b-[#c9a86a] disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-[250ms]",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
