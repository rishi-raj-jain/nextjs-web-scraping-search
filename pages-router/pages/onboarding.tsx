import Head from "next/head";
import { OnboardingForm } from "@/components/onboarding-form";

export default function OnboardingPage() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
      <Head>
        <title>Onboarding autofill</title>
      </Head>
      <div>
        <p className="text-sm font-medium text-brand">Step 1</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Onboarding autofill from a company domain</h1>
        <p className="mt-4 text-neutral-600">
          The form sends the email to <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">/api/brand</code>, which takes the domain, skips personal inboxes like gmail.com, and asks the Brand API for the
          company&apos;s logo, colors, and description. Lookups are cached by domain, so the second person from the same company costs nothing.
        </p>
        <p className="mt-4 text-sm text-neutral-500">Try jane@linear.app, sam@stripe.com, or your own work email.</p>
      </div>
      <OnboardingForm />
    </div>
  );
}
