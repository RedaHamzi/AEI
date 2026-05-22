import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[.965] transition-transform duration-[180ms]",
  {
    variants: {
      variant: {
        default:
          "bg-[#c9a86a] text-[#0d0c09] font-semibold rounded-full uppercase tracking-[.12em] text-[13px] border border-transparent",
        destructive:
          "bg-destructive text-destructive-foreground rounded-sm",
        outline:
          "border border-[rgba(214,188,134,.28)] text-[#f1ebdc] bg-transparent rounded-full uppercase tracking-[.12em] text-[13px]",
        secondary:
          "bg-[#131108] text-[#c9c3b3] border border-[rgba(214,188,134,.14)] rounded-sm",
        ghost:
          "text-[#c9c3b3] hover:bg-[rgba(201,168,106,.06)] rounded-sm",
        link:
          "text-[#c9a86a] underline-offset-4 hover:underline",
        dark:
          "bg-[#181510] text-[#f1ebdc] border border-[rgba(214,188,134,.28)] rounded-sm uppercase tracking-[.1em] text-[11px]",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button, buttonVariants }
