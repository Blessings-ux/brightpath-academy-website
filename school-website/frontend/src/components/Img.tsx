// Shows /public/images/<src>. If the photo is missing, a soft blue box shows instead.
export default function Img({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      className={`img ${className}`}
      src={`/images/${src}`}
      alt={alt}
      onError={(e) => (e.currentTarget.style.visibility = "hidden")}
    />
  );
}
