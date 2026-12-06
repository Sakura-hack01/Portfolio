interface ProjectCardBackdropProps {
  projectId: string;
  title: string;
}

export function ProjectCardBackdrop({ projectId, title }: ProjectCardBackdropProps) {
  const gifSrc = `${import.meta.env.BASE_URL}previews/${projectId}.gif`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <img
        src={gifSrc}
        alt={`${title} live preview`}
        loading="lazy"
        className="h-full w-full scale-[1.03] object-cover object-top opacity-[0.36] saturate-[1.05] transition-all duration-700 group-hover:scale-[1.06] group-hover:opacity-[0.52]"
      />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: 'var(--card-backdrop-scrim)',
        }}
      />
    </div>
  );
}
