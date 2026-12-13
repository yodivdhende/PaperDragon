<script lang="ts">
  import { CardTemplates, type CardData } from "./card-templates.type";
  import AttackCard from "./attack-card.svelte";
  import ManeuverCard from "./maneuver-card.svelte";
  import ItemCard from "./item-card.svelte";
  import StatusCard from "./status-card.svelte";
  import ConditionCard from "./condition-card.svelte";
  import ActionBackCard from "./action-back-card.svelte";

  export let card: CardData = {
    template: CardTemplates.actionBack,
    kost: "",
  };
</script>

<main>
  {#if card.template === CardTemplates.actionBack}
    <ActionBackCard data={card} />
  {:else if card.template === CardTemplates.attack}
    <AttackCard data={card} />
  {:else if card.template === CardTemplates.maneuver}
    <ManeuverCard data={card} />
  {:else if card.template === CardTemplates.item}
    <ItemCard data={card} />
  {:else if card.template === CardTemplates.status}
    <StatusCard data={card} />
  {:else if card.template === CardTemplates.condition}
    <ConditionCard data={card} />
  {/if}
</main>

<style>
  main {
    height: 100%;
  }
</style>
