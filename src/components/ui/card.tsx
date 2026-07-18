import * as React from "react"

type CardProps = React.ComponentProps<"div">

function Card({ className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-xl border bg-white text-gray-950 shadow-sm ${className}`}
      {...props}
    />
  )
}

function CardHeader({ className = "", ...props }: CardProps) {
  return (
    <div
      className={`flex flex-col gap-2 p-6 ${className}`}
      {...props}
    />
  )
}

function CardTitle({
  className = "",
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      className={`text-lg font-semibold leading-none ${className}`}
      {...props}
    />
  )
}

function CardContent({ className = "", ...props }: CardProps) {
  return <div className={`p-6 pt-0 ${className}`} {...props} />
}

export { Card, CardHeader, CardTitle, CardContent }