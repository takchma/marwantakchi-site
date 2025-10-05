export default function CandidateSite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#accueil" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">AM</span>
            <div className="leading-tight">
              <p className="font-semibold">Marwan Takchi</p>
              <p className="text-xs text-gray-500">Conseiller de ville – Marie‑Victorin</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#engagements" className="hover:text-black">Engagements</a>
            <a href="#quartier" className="hover:text-black">Le quartier</a>
            <a href="#propos" className="hover:text-black">À propos</a>
            <a href="#contact" className="hover:text-black">Contact</a>
            <a href="https://www.actionmontreal.ca" target="_blank" className="inline-flex items-center rounded-xl border border-gray-300 px-3 py-1.5 hover:border-black">Action Montréal</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="accueil" className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-gray-50"/>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24 grid md:grid-cols-2 gap-10 items-center relative">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Pour un quartier <span className="underline decoration-4 underline-offset-4 decoration-green-500">propre</span>,
              <br className="hidden sm:block"/> accessible et bien géré.
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              Candidat d’<strong>Action Montréal</strong> dans <strong>Rosemont – La Petite‑Patrie</strong>, district <strong>Marie‑Victorin</strong>.
              Mon engagement : mettre les citoyennes et citoyens au cœur des décisions, avec une gestion responsable, transparente et humaine.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#engagements" className="inline-flex items-center rounded-2xl bg-black text-white px-5 py-3 font-medium shadow hover:shadow-md">Découvrir mes engagements</a>
              <a href="#contact" className="inline-flex items-center rounded-2xl border border-gray-300 px-5 py-3 font-medium hover:border-black">Me contacter</a>
            </div>
            <p className="mt-4 text-sm text-gray-500">Payé et autorisé par l’agent officiel, selon la Loi électorale municipale.</p>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl bg-gray-200 shadow-inner" aria-hidden="true" />
            <p className="sr-only">Visuel du quartier de Rosemont – La Petite‑Patrie.</p>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section id="engagements" className="py-16 sm:py-20 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold">Mes engagements – Action Montréal</h2>
            <p className="mt-3 text-gray-700">
              Voici les priorités que je porterai au conseil, inspirées des valeurs d’Action Montréal : rigueur financière, transparence,
              proximité et services publics efficaces.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Propreté et entretien des rues",
                desc: "Plan d’action quartier par quartier : collecte efficace, corbeilles intelligentes, trottoirs et pistes entretenus, graffitis retirés rapidement."
              },
              {
                title: "Moins de cônes, chantiers mieux gérés",
                desc: "Calendrier coordonné des travaux, échéanciers publics, reddition de comptes sur les retards et pénalités aux entrepreneurs fautifs."
              },
              {
                title: "Ville accessible pour tous",
                desc: "Transport efficace et apaisement de la circulation : sécurité piétonne, intersections mieux signalées, accès universel aux équipements."
              },
              {
                title: "Espaces verts et qualité de vie",
                desc: "Plus d’arbres, de l’ombre, bancs et fontaines ; entretien accru des parcs et aires de jeux dans Marie‑Victorin."
              },
              {
                title: "Rigueur financière et transparence",
                desc: "Budgets clairs, lutte au gaspillage, contrats publics lisibles, tableaux de bord citoyens et assemblées de reddition de comptes."
              },
              {
                title: "Écoute et proximité",
                desc: "Permanence citoyenne hebdomadaire, consultation régulière des comités de quartier et réponses rapides aux demandes."
              }
            ].map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="mt-2 text-gray-700 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="https://www.actionmontreal.ca/programme/" target="_blank" className="inline-flex items-center rounded-2xl bg-black text-white px-5 py-3 font-medium shadow hover:shadow-md">Lire le programme – Action Montréal</a>
            <a href="#contact" className="inline-flex items-center rounded-2xl border border-gray-300 px-5 py-3 font-medium hover:border-black">Joindre l’équipe</a>
          </div>
        </div>
      </section>

      {/* District */}
      <section id="quartier" className="py-16 sm:py-20 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Marie‑Victorin, au cœur de Rosemont – La Petite‑Patrie</h2>
              <p className="mt-3 text-gray-700">
                Un district vivant, familial et commerçant. Mon objectif : protéger l’esprit du quartier tout en améliorant la
                fluidité des déplacements et la qualité des services de proximité.
              </p>
              <ul className="mt-6 space-y-3 text-gray-800">
                <li>• Sécurité des traverses près des écoles et garderies</li>
                <li>• Soutien aux artères commerciales de proximité</li>
                <li>• Aménagements simples qui changent la vie : bancs, ombre, éclairage</li>
                <li>• Mobilier urbain propre et en bon état</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-gray-200 aspect-[4/3] shadow-inner" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="propos" className="py-16 sm:py-20 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-bold">À propos de moi</h2>
            <p className="mt-3 text-gray-700">
              Résident engagé et à l’écoute, je veux ramener le <strong>bon sens</strong> au cœur des décisions municipales : priorité aux
              services essentiels, respect des contribuables et résultats concrets sur le terrain.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-200 p-4">
                <h3 className="font-semibold">Approche</h3>
                <p className="mt-1 text-sm text-gray-700">Pragmatisme, données ouvertes, consultation et co‑construction avec les résidents.</p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <h3 className="font-semibold">Priorités</h3>
                <p className="mt-1 text-sm text-gray-700">Propreté, accessibilité, verdissement, saine gestion et transparence.</p>
              </div>
            </div>
          </div>
          <aside>
            <div className="rounded-2xl border border-gray-200 p-5 bg-gray-50">
              <h3 className="font-semibold">Rester en contact</h3>
              <p className="mt-2 text-sm text-gray-700">Inscrivez‑vous pour recevoir les mises à jour de campagne.</p>
              <form className="mt-3 space-y-3" onSubmit={(e)=>e.preventDefault()}>
                <input type="text" placeholder="Votre nom" className="w-full rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"/>
                <input type="email" placeholder="Votre courriel" className="w-full rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"/>
                <button className="w-full rounded-xl bg-black text-white px-4 py-2 font-medium">S’inscrire</button>
                <p className="text-[11px] text-gray-500">* Aucune diffusion à des tiers. Désinscription en tout temps.</p>
              </form>
            </div>
          </aside>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-16 sm:py-20 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">Participez à la campagne</h2>
          <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
            Bénévolat, organisation d’un porte‑à‑porte ou affichage : chaque geste compte. Merci de votre appui pour faire de
            <strong> Marie‑Victorin</strong> un modèle à l’échelle de Montréal.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href="mailto:campagne@marwantakchi.ca" className="inline-flex items-center rounded-2xl bg-black text-white px-5 py-3 font-medium shadow hover:shadow-md">Écrire à l’équipe</a>
            <a href="https://www.actionmontreal.ca/faire-un-don/" target="_blank" className="inline-flex items-center rounded-2xl border border-gray-300 px-5 py-3 font-medium hover:border-black">Faire un don / En savoir plus</a>
          </div>
          <p className="mt-4 text-xs text-gray-500">Respect des règles de financement municipal. Reçus et déductions selon la loi en vigueur.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Équipe Marwan Takchi – Action Montréal</p>
          <div className="flex items-center gap-4">
            <a href="#accueil" className="hover:text-black">Haut de page</a>
            <a href="#" className="hover:text-black">Mentions légales</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
