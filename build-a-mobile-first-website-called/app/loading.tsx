export default function Loading() {
  return (
    <main className="grid min-h-svh place-items-center bg-black px-6 text-center text-white">
      <div className="motion-safe:animate-pulse">
        <img
          className="mx-auto mb-5 size-16 rounded-2xl shadow-glow"
          src="/verseband-logo.svg"
          alt=""
          aria-hidden="true"
        />
        <p className="text-xl font-semibold">VerseBand</p>
        <p className="mt-2 text-sm font-medium text-white/62">Loading today&apos;s verse...</p>
      </div>
    </main>
  );
}
