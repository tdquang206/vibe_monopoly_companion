<script lang="ts">
  import SetupScreen from "./screens/SetupScreen.svelte";
  import DashboardScreen from "./screens/DashboardScreen.svelte";
  import { gameStore } from "./stores/gameStore";

  // We can determine if game is active by checking if there are players in the store
  $: hasActiveGame = $gameStore.players.length > 0;
</script>

<main>
  {#if hasActiveGame}
    <DashboardScreen />
  {:else}
    <SetupScreen
      on:done={() => {
        /* Store updates automatically trigger switch */
      }}
    />
  {/if}
</main>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    background-color: #121212;
    color: #ffffff;
    font-family: "Roboto", sans-serif;
  }

  main {
    width: 100%;
    height: 100vh;
  }
</style>
