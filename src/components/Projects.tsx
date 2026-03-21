import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((p) => (
        <a
          key={p.name}
          href={p.url}
          className="group rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 hover:border-neutral-300 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800"
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-base font-semibold group-hover:underline text-neutral-900 dark:text-neutral-100">
              {p.name}
            </h3>
            <span className="text-xs text-neutral-400 dark:text-neutral-500">↗</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
            {p.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-xs text-neutral-700 dark:text-neutral-300"
              >
                {t}
              </span>
            ))}
          </div>
        </a>
      ))}
    </div>
  );
}