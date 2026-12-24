import { ContactFooter } from "@/components/contact-footer"
import { LinkList } from "@/components/link-group"
import { ProfileHeader } from "@/components/profile-header"
import { links } from "@/data/profile"

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 pt-10">
      <main>
        <ProfileHeader />
        <LinkList links={links} />
      </main>
      <ContactFooter />
    </div>
  )
}
