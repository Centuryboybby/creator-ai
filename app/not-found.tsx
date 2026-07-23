import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0d1117] text-white px-6">
      <h1 className="text-7xl font-black">404</h1>

      <p className="mt-4 text-xl text-gray-400">
        The page you're looking for doesn't exist.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
      >
        Go Home
      </Link>
    </main>
  );
}