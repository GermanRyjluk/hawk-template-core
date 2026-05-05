import * as React from "react"

export function Section({ className = "", children, id, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <section id={id} className={`w-full py-12 md:py-24 lg:py-32 ${className}`} {...props}>
      <div className="container mx-auto px-4 md:px-6">
        {children}
      </div>
    </section>
  )
}
