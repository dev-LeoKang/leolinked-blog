import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/background.jpg)" }}
        aria-hidden="true"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70 dark:bg-black/75 backdrop-blur-[1px]" aria-hidden="true" />

      <div className="relative">
        <div className="mx-auto w-full max-w-5xl px-6 py-20">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">{profile.englishName}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl text-neutral-900 dark:text-white">
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-800 dark:text-neutral-200 whitespace-pre-line">
            {profile.intro}
          </p>
        </div>
      </div>
    </header>
  );
}