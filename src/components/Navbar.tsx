import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#tech" }
];

export default function Navbar() {
  return (
    <div className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-black/80">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3">
        <a href="#" className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
          Portfolio
        </a>

        <nav className="flex items-center gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-neutral-700 hover:text-neutral-900 dark:text-white dark:hover:text-gray-300"
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </div>
  );
}