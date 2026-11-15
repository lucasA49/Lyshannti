
import Link from "next/link"
import Image from "next/image"
import { cn } from "cn"
import { siteConfig } from "@/config/site"

function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, retour à l'accueil`}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
        className
      )}
    >
      <Image
        src="/logo.svg"
        alt={`Logo ${siteConfig.name}`}
        width={48}
        height={32}
        className="h-7 w-auto lg:h-8"
      />

      <span className="font-heading text-2xl text-blush lg:text-[1.7rem]">
        {siteConfig.name}
      </span>
    </Link>
  )
}

export { Logo }
