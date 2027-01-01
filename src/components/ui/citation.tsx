import ExLink from "./external-link";

interface CitationProps {
  citation: string;
  link?: string;
}

function Citation({
  citation,
  link,
}: CitationProps) {
  return (
    <p className="ps-5 md:ps-10 -indent-5 md:-indent-10">
      {citation}
      {link && <ExLink hoverOnly href={link}>&nbsp;{link}</ExLink>}
    </p>
  )
}

export default Citation;