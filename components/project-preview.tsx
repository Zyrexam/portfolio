import Image from "next/image";

export function ProjectPreview({ src, title }: { src: string; title: string }) {
  return (
    <Image
      src={src}
      alt={`${title} architecture and product preview`}
      width={800}
      height={500}
      className="cover-img"
    />
  );
}
