<script lang="ts">
    import PlayerCard from "../lib/PlayerCard.svelte";
    import EventForm from "../lib/EventForm.svelte";
    import TransactionLog from "../lib/TransactionLog.svelte";
    import Button, { Label, Icon } from "@smui/button";
    import Fab, { Icon as FabIcon } from "@smui/fab";
    import { gameStore } from "../stores/gameStore";

    $: players = $gameStore.players;

    // Modals
    let showTransactionForm = false;
</script>

<div class="dashboard">
    <header class="app-bar">
        <h1 class="mdc-typography--headline5">Monopoly Companion</h1>
        <div class="actions">
            <!-- Placeholder for menu/settings -->
            <Button onclick={() => alert("Settings not implemented yet")}
                ><Icon class="material-icons">settings</Icon></Button
            >
        </div>
    </header>

    <main class="main-content">
        <div class="players-grid">
            {#each players as player (player.id)}
                <PlayerCard {player} />
            {/each}
        </div>

        <div class="sidebar">
            <TransactionLog />
        </div>
    </main>

    <div class="fab-container">
        <Fab onclick={() => (showTransactionForm = true)} color="primary">
            <FabIcon class="material-icons">add</FabIcon>
        </Fab>
    </div>

    <EventForm bind:open={showTransactionForm} {players} />
</div>

<style>
    .dashboard {
        display: flex;
        flex-direction: column;
        height: 100vh;
        width: 100%;
        overflow: hidden;
    }

    .app-bar {
        padding: 1rem 2rem;
        background: rgba(0, 0, 0, 0.2);
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-shrink: 0;
    }

    .main-content {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr 350px; /* Players left, Log right */
        gap: 2rem;
        padding: 2rem;
        overflow: hidden;
    }

    .players-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
        overflow-y: auto;
        padding-right: 1rem;
        align-content: start;
    }

    .sidebar {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        overflow: hidden; /* Log has internal scroll */
    }

    .fab-container {
        position: absolute;
        bottom: 2rem;
        right: 2rem;
        z-index: 10;
    }

    @media (max-width: 900px) {
        .main-content {
            grid-template-columns: 1fr;
            overflow-y: auto;
        }
        .players-grid {
            overflow-y: visible;
        }
        .sidebar {
            display: none; /* Hide log on mobile for now, or move it */
        }
    }
</style>
