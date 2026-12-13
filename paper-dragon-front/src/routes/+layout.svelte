<script lang="ts">
  import "../app.css";
</script>

<header>
  <a href="/" class="brand">PaperDragon</a>
  <nav><a href="/">Cards</a><a href="/syntax">Search syntax</a></nav>
</header>
<slot />

<style>
  header { display: flex; gap: 2rem; align-items: baseline; padding: 0.75rem 1.5rem; border-bottom: 1px solid #444; }
  .brand { font-weight: 700; font-size: 1.25rem; }
  nav { display: flex; gap: 1rem; }
</style>
