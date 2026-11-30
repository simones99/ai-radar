import { describe, expect, it } from 'vitest';
import { moduloSegnala, repositoryGitHub } from './repository';

describe('il repository che pubblica il sito, dall’indirizzo base', () => {
  it('un sito di progetto è nel repository che ha il nome della cartella', () => {
    expect(repositoryGitHub('https://simones99.github.io/ai-radar/')).toBe('https://github.com/simones99/ai-radar');
    expect(repositoryGitHub('https://Altro-Utente.github.io/altro-radar/')).toBe('https://github.com/altro-utente/altro-radar');
  });
  it('un sito alla radice del dominio è nel repository <utente>.github.io', () => {
    expect(repositoryGitHub('https://altro-utente.github.io/')).toBe('https://github.com/altro-utente/altro-utente.github.io');
  });
  it('con un dominio che non è di GitHub Pages non si sa, e non c’è un modulo a cui mandare', () => {
    expect(repositoryGitHub('https://esempio.org/ai-radar/')).toBeNull();
    expect(moduloSegnala('https://esempio.org/ai-radar/')).toBeNull();
  });
  it('il modulo «Un numero non torna» è fra le issue di quel repository', () => {
    expect(moduloSegnala('https://altro-utente.github.io/altro-radar/')).toBe('https://github.com/altro-utente/altro-radar/issues/new?template=un-numero-non-torna.yml');
  });
});
