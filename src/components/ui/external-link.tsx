import { cn } from "cn";

interface ExLinkProps {
  hoverOnly?: boolean
}

function ExLink({
  hoverOnly = false,
  href,
  className,
  children,
  ...props
}: ExLinkProps & React.ComponentProps<'a'>) {
  return (
    <a href={href} className={cn(
      ((hoverOnly ? "" : "text-blue-300 ") + "hover:bg-muted hover:text-blue-400 focus:bg-muted focus:text-blue-400"),
      className
    )} {...props}>
      {children}
    </a>
  )
}

export default ExLink;