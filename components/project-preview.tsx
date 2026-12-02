import Image from "next/image";

export function ProjectPreview({
  src,
  title,
  priority = false,
  interactive = false,
}: {
  src: string;
  title: string;
  priority?: boolean;
  interactive?: boolean;
}) {
  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-border/80 bg-[#1C1813]">
      <Image
        src={src}
        alt={`${title} architecture and product preview`}
        width={800}
        height={500}
        priority={priority}
        className={`h-full w-full object-cover ${
          interactive
            ? "transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            : ""
        }`}
      />
    </div>
  );
}
