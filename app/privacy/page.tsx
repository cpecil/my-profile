import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { legal } from "@/data/legal"
import { profile } from "@/data/profile"

export const metadata: Metadata = {
  title: `Privacy Policy | ${profile.name}`,
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This notice explains how {profile.name} (the Data Fiduciary) handles your personal data, with reference to
        India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act) and the DPDP Rules, 2025.
      </p>

      <h2>What is collected and why</h2>
      <ul>
        <li>Your name, email address and message: to read your message, reply to you and send one confirmation.</li>
        <li>Your IP address and email address: held briefly in server memory to limit spam.</li>
        <li>Technical logs: our hosting provider may record them to run and protect the site.</li>
      </ul>
      <p>Your details are not sold, used for advertising or added to a mailing list.</p>

      <h2>Consent and withdrawal</h2>
      <p>
        We use your details with the consent you give on the contact form. You can withdraw it at any time by writing to{" "}
        <a href={`mailto:${legal.grievanceEmail}`}>{legal.grievanceEmail}</a>. Withdrawal does not affect what was done
        before it.
      </p>

      <h2>Service providers</h2>
      <p>
        Resend delivers the emails, and our hosting and mailbox providers store data for us. They may process it outside
        India.
      </p>

      <h2>How long it is kept</h2>
      <p>
        Messages are deleted within {legal.retention} of the last exchange, unless the law requires us to keep them.
        Providers may keep logs for their own set periods.
      </p>

      <h2>Your rights</h2>
      <ul>
        <li>Get a summary of your personal data and how it is used.</li>
        <li>Correct, complete, update or erase it.</li>
        <li>Nominate someone to exercise your rights if you die or become incapacitated.</li>
        <li>Raise a grievance, and then complain to the Data Protection Board of India.</li>
      </ul>

      <h2>Grievances and requests</h2>
      <p>
        Write to <a href={`mailto:${legal.grievanceEmail}`}>{legal.grievanceEmail}</a>. We will respond within 90 days.
      </p>

      <h2>Children</h2>
      <p>If you are under 18, please do not use the form. Ask a parent or guardian to write to us instead.</p>
    </LegalPage>
  )
}
