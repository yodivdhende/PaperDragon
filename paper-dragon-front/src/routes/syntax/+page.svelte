<main>
  <h1>Search syntax</h1>
  <p>Words match name, effect and type. Combine terms with spaces (AND).</p>
  <table>
    <tr><td><code>"big hit"</code></td><td>exact phrase</td></tr>
    <tr><td><code>-poison</code></td><td>exclude a term (works on any term)</td></tr>
    <tr><td><code>t:attack</code></td><td>template: attack, maneuver, item, status, condition, actionBack</td></tr>
    <tr><td><code>n:bolt</code> <code>o:burn</code> <code>type:spell</code> <code>dt:fire</code> <code>id:a1</code></td><td>name / effect / type / damage type / id contains</td></tr>
    <tr><td><code>k&gt;=2</code> <code>d&lt;5</code> <code>m=1</code> <code>s&gt;0</code> <code>r&lt;=2</code></td><td>kost, damage, mind, strength, reflex (<code>: = &gt; &gt;= &lt; &lt;=</code>)</td></tr>
  </table>
</main>

<style>
  main { padding: 1rem 1.5rem; }
  td { padding: 0.25rem 1rem 0.25rem 0; }
</style>
