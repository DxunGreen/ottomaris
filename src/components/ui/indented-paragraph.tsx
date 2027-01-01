import { cn } from "cn";

function IndP({
  className,
  children,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p className={cn("indent-5 md:indent-10", className)} {...props}>
      {children}
    </p>
  )
}

export default IndP;