export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">

        <h1 className="mb-8 text-5xl font-bold">
          Contact Us
        </h1>

        <p className="mb-8 text-gray-400">
          We'd love to hear from you.
        </p>

        <div className="space-y-8 leading-8 text-gray-300">

          <section>
            <h2 className="mb-3 text-2xl font-bold text-white">
              Customer Support
            </h2>

            <p>
              If you have any questions regarding CreatorAI, Premium
              subscriptions, payments, or technical issues, please contact us.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-white">
              Email
            </h2>

            <p>
              creatoraisupport2@gmail.com
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-white">
              Response Time
            </h2>

            <p>
              We usually respond within 24–48 business hours.
            </p>
          </section>

        </div>

      </div>
    </main>
  );
}