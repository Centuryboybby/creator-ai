import DashboardPreview from "@/components/DashboardPreview";
import Features from "@/components/Features";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ScrollProgress />
      <Navbar />
      <Hero />
      {/* <DashboardPreview /> */}
      <Features />
      <Testimonials />

<section className="mx-auto max-w-7xl px-6 py-10">
  <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:grid-cols-4">

    <div className="text-center">
      <div className="text-4xl">🔒</div>
      <h3 className="mt-3 font-bold">Secure Payments</h3>
      <p className="mt-2 text-sm text-gray-400">
        Payments processed securely through Razorpay.
      </p>
    </div>

    <div className="text-center">
      <div className="text-4xl">⚡</div>
      <h3 className="mt-3 font-bold">Fast AI</h3>
      <p className="mt-2 text-sm text-gray-400">
        AI responses generated in just a few seconds.
      </p>
    </div>

    <div className="text-center">
      <div className="text-4xl">🛡️</div>
      <h3 className="mt-3 font-bold">Privacy First</h3>
      <p className="mt-2 text-sm text-gray-400">
        Your content stays private and belongs only to you.
      </p>
    </div>

    <div className="text-center">
      <div className="text-4xl">🚀</div>
      <h3 className="mt-3 font-bold">Always Improving</h3>
      <p className="mt-2 text-sm text-gray-400">
        New AI tools and features added regularly.
      </p>
    </div>

  </div>
</section>

<Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}