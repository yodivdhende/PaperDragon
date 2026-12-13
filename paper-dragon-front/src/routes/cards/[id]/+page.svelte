<script lang="ts">
  import Card from "../../../components/card-templates/card.svelte";
  import type { PageData } from "./$types";
  export let data: PageData;
  $: entries = Object.entries(data.card).filter(([, v]) => v !== "");
</script>

<main>
  <a href="/">← Back</a>
  <div class="detail">
    <div class="card"><Card card={data.card} /></div>
    <dl>
      {#each entries as [key, value]}
        <dt>{key}</dt><dd>{value}</dd>
      {/each}
    </dl>
  </div>
</main>

<style>
  main { padding: 1rem 1.5rem; width: 100%; }
  .detail { display: flex; gap: 2rem; flex-wrap: wrap; margin-top: 1rem; }
  .card { --width: 400px; width: var(--width); height: calc(var(--width) * 1.39); }
  dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; align-content: start; }
  dt { font-weight: 600; }
  dd { margin: 0; }
</style>
