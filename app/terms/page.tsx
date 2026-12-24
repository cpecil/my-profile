import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { legal } from "@/data/legal"
import { profile } from "@/data/profile"

export const metadata: Metadata = {
  title: `Terms of Use | ${profile.name}`,
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>By using this site, run by {profile.name}, you agree to these terms.</p>

      <h2>Using the contact form</h2>
      <ul>
        <li>Give your own name and email address.</li>
        <li>Do not send spam, unlawful or abusive content, or anything harmful.</li>
        <li>Do not send passwords, ID numbers, bank details or other sensitive information.</li>
      </ul>
      <p>Sending a message does not create a contract or a promise of a reply. Access may be limited to stop misuse.</p>

      <h2>Content and links</h2>
      <p>
        The content here is for general information. Linked sites have their own terms and privacy policies, and we are
        not responsible for them.
      </p>

      <h2>Liability</h2>
      <p>The site is provided as it is. To the extent the law allows, we are not liable for loss from using it.</p>

      <h2>Law and changes</h2>
      <p>These terms follow the laws of India. We may update them, and the date above shows the latest version.</p>

      <h2>Privacy and contact</h2>
      <p>
        See the <Link href="/privacy">Privacy Policy</Link>. Questions go to{" "}
        <a href={`mailto:${legal.grievanceEmail}`}>{legal.grievanceEmail}</a>.
      </p>
    </LegalPage>
  )
}
