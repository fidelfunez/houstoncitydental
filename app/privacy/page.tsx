import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold text-dark sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-dark/70">
            This is a demo website. Privacy policy content would be provided by
            the client. For the live site, include your actual privacy policy
            here.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block text-primary hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
