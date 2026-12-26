import { ContactFooter } from "@/components/contact-footer"
import { FeaturedLink, LinkList } from "@/components/link-group"
import { ProfileHeader } from "@/components/profile-header"
import { linkGroups, primaryLink } from "@/data/profile"

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 pt-10">
      <main>
        <ProfileHeader />
        <FeaturedLink link={primaryLink} />
        {linkGroups.map(({ heading, links }) => (
          <section key={heading} className="mt-8">
            <h2 className="mb-3 text-sm font-semibold text-muted">{heading}</h2>
            <LinkList links={links} />
          </section>
        ))}
      </main>
      <ContactFooter />
    </div>
  )
}
