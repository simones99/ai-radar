<script lang="ts">
  import DataTable from '../charts/DataTable.svelte';
  import type { FileKey } from '../data/load';
  import type { Status } from '../data/types';
  import { NOMI_FONTI, RIGA_SEGNALA } from '../text/fonti';
  import { day, dayWith, daysTo } from '../text/format';
  import { moduloSegnala } from '../text/repository';

  // il modulo «Un numero non torna» del repository che pubblica il sito; con un indirizzo da cui non si ricava, la riga non c'è
  const modulo = moduloSegnala(__INDIRIZZO_BASE__);

  // mancanti: i file di dati che questa pagina non ha ricevuto. Lo stato delle fonti dice com'è andato l'aggiornamento, non se i dati sono arrivati qui
  let { status, today, mancanti = [], onriprova }: { status: Status | undefined; today: Date; mancanti?: FileKey[]; onriprova?: () => void } = $props();

  const STATI: Record<string, string> = { ok: 'aggiornata', errore: 'errore', 'non configurata': 'non configurata' };
  const fonti = $derived(Object.entries(status?.fonti ?? {}).map(([k, s]) => ({
    nome: NOMI_FONTI[k] ?? k, stato: STATI[s.stato] ?? s.stato, ultimo: s.ultimo_successo ? day(s.ultimo_successo) : null, nota: s.messaggio ?? '',
    problema: s.stato !== 'ok' || !!s.messaggio, // anche una fonte aggiornata può avere un avviso
  })));
  const rows = $derived(fonti.map((f) => [f.nome, f.stato, f.ultimo ?? '—', f.nota]));
  // con tutto in ordine basta una riga; le fonti in errore o con un avviso si leggono subito, la tabella intera resta chiusa
  const problemi = $derived(fonti.filter((f) => f.problema));
  // il giro è settimanale: oltre 8 giorni uno è saltato, anche se l'ultimo era andato bene
  const FERMI_MAX = 8;
  const fermi = $derived(status ? -daysTo(status.aggiornato, today) : 0);
</script>

<section class="status" id="stato" aria-labelledby="stato-h">
  <h2 id="stato-h">Stato delle fonti</h2>
  {#if mancanti.length && onriprova}
    <div class="mancanti">
      <p class="small">Questa pagina non ha ricevuto i dati di: <b>{mancanti.map((k) => NOMI_FONTI[k] ?? k).join(', ')}</b>.</p>
      <button type="button" class="riprova" onclick={onriprova}>Riprova</button>
    </div>
  {/if}
  {#if rows.length}
    <p class="muted small">
      {#if problemi.length}{problemi.length} {problemi.length === 1 ? 'fonte' : 'fonti'} su {rows.length} da controllare.{:else if mancanti.length}Le {rows.length} fonti non hanno dato errori.{:else if fermi <= FERMI_MAX}Tutte le {rows.length} fonti sono aggiornate.{/if}
      {#if status && fermi > FERMI_MAX}Ultimo aggiornamento {fermi} giorni fa, {dayWith('il', status.aggiornato)}.{:else}Ultimo aggiornamento: {status ? day(status.aggiornato) : '—'}.{/if} Una fonte in errore mostra l'ultimo dato valido.
    </p>
    {#if problemi.length}
      <ul class="problemi">
        {#each problemi as { nome, stato, ultimo, nota } (nome)}<li><b>{nome}</b>: {stato}{#if ultimo}, ultimo successo {ultimo}{/if}.{#if nota}<span class="nota">{nota}</span>{/if}</li>{/each}
      </ul>
    {/if}
    <details><summary>Vedi le {rows.length} fonti</summary><DataTable cols={['Fonte', 'Stato', 'Ultimo successo', 'Note']} {rows} /></details>
  {:else}
    <p class="muted small">{mancanti.includes('status') ? 'Lo stato delle fonti non è arrivato.' : 'Nessun aggiornamento registrato ancora.'}</p>
  {/if}
  <!-- ogni numero si può ricontrollare: chi trova un numero che non corrisponde alla fonte ha un posto dove dirlo, anche senza dati -->
  {#if modulo}<p class="muted small">{RIGA_SEGNALA.domanda} <a href={modulo} target="_blank" rel="noopener">{RIGA_SEGNALA.link}</a>{RIGA_SEGNALA.coda}</p>{/if}
</section>

<style>
  .status { display: grid; gap: var(--s2); align-content: start; min-width: 0; }
  details { min-width: 0; } /* la tabella scorre dentro, non allarga la pagina */
  h2 { font-weight: 600; font-size: 20px; line-height: 24px; }
  .status > p { max-width: var(--misura); }
  .mancanti { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s1) var(--s2); }
  .mancanti p { flex: 1 1 16em; max-width: var(--misura); }
  .mancanti b { font-weight: 600; }
  .problemi { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s1); font-size: 14px; line-height: 20px; max-width: var(--misura); }
  .problemi b { font-weight: 600; }
  .nota { display: block; font-size: 12px; line-height: 16px; color: var(--fg-2); overflow-wrap: anywhere; }
</style>
