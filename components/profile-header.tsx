import Image from "next/image"
import { profile } from "@/data/profile"

export function ProfileHeader() {
  return (
    <header>
      <Image
        src={profile.avatar}
        alt={`Avatar of ${profile.name}`}
        width={88}
        height={88}
        priority
        className="h-[88px] w-[88px] rounded-full border border-line object-cover"
      />
      <h1 className="mt-5 text-3xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-1 text-accent">{profile.role}</p>
      <p className="mt-3 max-w-sm leading-relaxed text-muted">{profile.bio}</p>
    </header>
  )
}
