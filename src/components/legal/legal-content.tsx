import { Container } from "@/components/layout/container"

// Mise en page des pages légales : colonne de lecture, titres de section,
// paragraphes et listes aux couleurs de la marque.

function LegalContent({ updatedAt, children }: { updatedAt: string; children: React.ReactNode }) {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <div className="space-y-10 text-base leading-relaxed text-plum/85 [&_a]:rounded-sm [&_a]:text-plum [&_a]:underline [&_a]:underline-offset-2 [&_a]:outline-none [&_a:focus-visible]:ring-3 [&_a:focus-visible]:ring-ring/50 [&_a:hover]:text-plum/70">
        {children}
        <p className="border-t border-gold/30 pt-6 text-sm text-plum/70">Dernière mise à jour : {updatedAt}</p>
      </div>
    </Container>
  )
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-plum italic">{title}</h2>
      {children}
    </section>
  )
}

function LegalList({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-1.5 pl-6 marker:text-gold">{children}</ul>
}

/** Valeur légale encore inconnue : signalée visiblement plutôt qu'inventée. */
function ToComplete({ value, label }: { value: string; label: string }) {
  if (value) return <>{value}</>
  return <mark className="rounded bg-gold/40 px-1.5 text-plum">[{label} à compléter]</mark>
}

export { LegalContent, LegalList, LegalSection, ToComplete }
