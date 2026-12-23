import { ContactFooter } from "@/components/contact-footer"
import { LinkGroup } from "@/components/link-group"
import { PrimaryLink } from "@/components/primary-link"
import { ProfileHeader } from "@/components/profile-header"
import { ShareButton } from "@/components/share-button"
import { linkGroups, profile } from "@/data/profile"

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 pb-12 pt-4">
      <div className="flex justify-end">
        <ShareButton title={profile.name} />
      </div>
      <main>
        <ProfileHeader />
        <PrimaryLink />
        {linkGroups.map((group) => (
          <LinkGroup key={group.heading} {...group} />
        ))}
      </main>
      <ContactFooter />
    </div>
  )
}
