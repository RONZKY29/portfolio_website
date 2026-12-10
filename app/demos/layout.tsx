import Link from "next/link";

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-gray-200">
      <header className="sticky top-0 z-50 border-b border-gray-800 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/#projects" className="font-mono text-sm text-gray-400 transition hover:text-white">
            ← ronmanguiat.dev
          </Link>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-light">
            Live demo — sample data
          </span>
        </div>
      </header>
      {children}
      <footer className="border-t border-gray-800 py-8 text-center text-sm text-gray-500">
        Demo built by Ron Manguiat ·{" "}
        <Link href="/#contact" className="text-accent-light hover:underline">
          Automate your business →
        </Link>
      </footer>
    </div>
  );
}
