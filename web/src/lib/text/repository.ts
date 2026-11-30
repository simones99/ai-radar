// Il repository su GitHub che pubblica il sito, ricavato dall'indirizzo base come il workflow fa al contrario
// (aggiorna.yml, «Ricava l'indirizzo base dal nome del repository»). Così una copia del progetto non punta all'originale.

/** `https://<utente>.github.io/<repo>/` → `https://github.com/<utente>/<repo>`; alla radice del dominio il repository è `<utente>.github.io`. Con un dominio che non è di GitHub Pages non si sa: null. */
export function repositoryGitHub(indirizzoBase: string): string | null {
  const { hostname, pathname } = new URL(indirizzoBase);
  const utente = /^([a-z0-9-]+)\.github\.io$/i.exec(hostname)?.[1]?.toLowerCase();
  if (!utente) return null;
  const repository = pathname.split('/').filter(Boolean)[0] ?? `${utente}.github.io`;
  return `https://github.com/${utente}/${repository}`;
}

/** Il modulo di issue «Un numero non torna» (.github/ISSUE_TEMPLATE/un-numero-non-torna.yml) nel repository che pubblica il sito, o null se non si sa qual è. */
export function moduloSegnala(indirizzoBase: string): string | null {
  const repository = repositoryGitHub(indirizzoBase);
  return repository && `${repository}/issues/new?template=un-numero-non-torna.yml`;
}
