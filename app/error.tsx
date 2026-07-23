"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0d1117] px-6 text-white">
      <h1 className="text-5xl font-bold">Something went wrong</h1>

      <p className="mt-4 max-w-lg text-center text-gray-400">
        An unexpected error occurred. Please try again.
      </p>

      <button
        onClick={reset}
        className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
      >
        Try Again
      </button>
    </main>
  );
}