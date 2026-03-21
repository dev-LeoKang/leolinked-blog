export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 py-6 text-xs text-neutral-500 dark:text-neutral-400">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
        <span>© {new Date().getFullYear()} leolinked</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
