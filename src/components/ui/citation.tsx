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
      {link && <a className="hover:bg-muted hover:text-blue-400 focus:bg-muted focus:text-blue-400 rounded-sm px-1" href={link}>{link}</a>}
    </p>
  )
}

export default Citation;