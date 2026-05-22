import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[.16em] transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-[#c9a86a] text-[#0d0c09] border border-transparent",
        secondary:
          "bg-[#131108] text-[#c9c3b3] border border-[rgba(214,188,134,.14)]",
        destructive:
          "bg-[rgba(210,100,100,.12)] text-[#d97676] border border-[rgba(210,100,100,.3)]",
        outline:
          "border border-[rgba(214,188,134,.28)] text-[#c9a86a]",
        success:
          "bg-[rgba(80,180,100,.12)] text-[#72c984] border border-[rgba(80,180,100,.3)]",
        pending:
          "bg-[rgba(201,168,106,.12)] text-[#c9a86a] border border-[rgba(201,168,106,.3)]",
        rejected:
          "bg-[rgba(210,100,100,.12)] text-[#d97676] border border-[rgba(210,100,100,.3)]",
        reviewed:
          "bg-[rgba(80,120,200,.12)] text-[#7eb0f0] border border-[rgba(80,120,200,.3)]",
        accepted:
          "bg-[rgba(80,180,100,.12)] text-[#72c984] border border-[rgba(80,180,100,.3)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
