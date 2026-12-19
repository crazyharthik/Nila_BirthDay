/**
 * Development-only model sheet: every pose, expression and outfit side
 * by side, to check that Nila stays the same person across all of them.
 * Open http://localhost:5173/?sheet while `npm run dev` is running.
 */
import { EXPRESSIONS, Nila, NILA_REFERENCE, OUTFITS, POSES } from '@/character'
import type { NilaExpression, NilaOutfit, NilaPose } from '@/character'

const poses = Object.keys(POSES) as NilaPose[]
const expressions = Object.keys(EXPRESSIONS) as NilaExpression[]
const outfits = Object.keys(OUTFITS) as NilaOutfit[]

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-2xl bg-gradient-to-b from-lavender-200 to-blush-100 p-3 text-midnight-800">
      {children}
      <figcaption className="mt-2 text-center text-sm font-semibold">{label}</figcaption>
    </figure>
  )
}

export default function CharacterSheet() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 p-6">
      <header>
        <h1 className="font-display text-4xl">Nila — model sheet</h1>
        <p className="mt-2 text-lavender-200">
          One identity, every variation. Blinking and breathing are on so motion can be checked too.
        </p>
      </header>

      <section aria-label="Reference" className="grid gap-4 md:grid-cols-3">
        <Cell label="canonical reference illustration">
          <img src={NILA_REFERENCE.src} alt={NILA_REFERENCE.alt} className="block h-auto w-full rounded-xl" />
        </Cell>
        <Cell label="SVG · portrait / kasavu / softSmile">
          <Nila outfit="kasavu" />
        </Cell>
        <Cell label="SVG · kasavu / laugh / jasmine">
          <Nila outfit="kasavu" expression="laugh" accessories={{ earrings: true, jasmine: true }} />
        </Cell>
      </section>

      {[
        { title: 'Poses', items: poses.map((pose) => ({ label: pose, props: { pose } })) },
        { title: 'Expressions', items: expressions.map((expression) => ({ label: expression, props: { expression } })) },
        {
          title: 'Outfits',
          items: outfits.map((outfit) => ({
            label: outfit,
            props: { outfit, accessories: { earrings: true, jasmine: outfit === 'kasavu' } },
          })),
        },
      ].map((section) => (
        <section key={section.title}>
          <h2 className="mb-4 font-display text-2xl">{section.title}</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
            {section.items.map(({ label, props }) => (
              <Cell key={label} label={label}>
                <Nila {...props} />
              </Cell>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
