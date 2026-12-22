/** The official Dinari mark (public/images/dinari-mark.png). */
export function DinariMark({ className = '' }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/dinari-mark.png" alt="" width={480} height={371} className={className} />
}

export function DinariLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.35em] font-heading font-semibold leading-none ${className}`} dir="ltr">
      <DinariMark className="h-[0.95em] w-auto" />
      Dinari
    </span>
  )
}
