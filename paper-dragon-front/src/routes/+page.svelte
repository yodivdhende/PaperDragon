<script lang="ts">
  import Card from "../components/card-templates/card.svelte";
  import type { PageData } from "./$types";
  export let data: PageData;

  $: pages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const href = (p: number) => {
    const u = new URLSearchParams({ q: data.q, sort: data.sort, dir: data.dir, page: String(p) });
    return `?${u}`;
  };
</script>

<main>
  <form method="GET" class="search">
    <input name="q" value={data.q} placeholder='Search, e.g. t:attack k>=2 -o:poison "big hit"' />
    <select name="sort" value={data.sort}>
      <option value="name">Name</option>
      <option value="kost">Cost</option>
      <option value="damage">Damage</option>
      <option value="template">Type</option>
    </select>
    <select name="dir" value={data.dir}>
      <option value="asc">Ascending</option>
      <option value="desc">Descending</option>
    </select>
    <button>Search</button>
  </form>

  <p>{data.total} card{data.total === 1 ? "" : "s"}</p>

  <div class="grid">
    {#each data.cards as card (("id" in card && card.id) || card.template)}
      <a class="cell" href={"id" in card ? `/cards/${encodeURIComponent(card.id)}` : "#"}>
        <Card {card} />
      </a>
    {:else}
      <p>No cards match. Try syncing from Sheets or loosening the query.</p>
    {/each}
  </div>

  {#if pages > 1}
    <div class="pager">
      {#if data.page > 1}<a href={href(data.page - 1)}>← Prev</a>{/if}
      <span>Page {data.page} / {pages}</span>
      {#if data.page < pages}<a href={href(data.page + 1)}>Next →</a>{/if}
    </div>
  {/if}
</main>

<style>
  main { padding: 1rem 1.5rem; width: 100%; }
  .search { display: flex; gap: 0.5rem; flex-wrap: wrap; }
  .search input { flex: 1 1 24rem; padding: 0.5rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem; }
  .cell { display: block; aspect-ratio: 1 / 1.39; }
  .pager { display: flex; gap: 1rem; justify-content: center; margin: 1.5rem 0; }
</style>
