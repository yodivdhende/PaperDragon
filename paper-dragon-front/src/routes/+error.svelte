<script lang="ts">
  import { page } from "$app/stores";
</script>

<main>
  <h1>{$page.status}</h1>
  <p>{$page.error?.message}</p>
  <a href="/">← Back to cards</a>
</main>

<style>
  main { padding: 1rem 1.5rem; }
</style>
