import Link from "next/link";
import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] md:flex">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <main className="flex-1 min-w-0 overflow-y-auto p-6 md:p-8">
          {children}
        </main>

        <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-gray-400">

          <p className="mb-3">
            © 2026 <span className="font-semibold text-white">CreatorAI</span>.
            All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              href="/privacy-policy"
              className="hover:text-white transition"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="hover:text-white transition"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/refund-policy"
              className="hover:text-white transition"
            >
              Refund Policy
            </Link>

            <Link
              href="/contact"
              className="hover:text-white transition"
            >
              Contact
            </Link>

          </div>

        </footer>

      </div>

    </div>
  );
}