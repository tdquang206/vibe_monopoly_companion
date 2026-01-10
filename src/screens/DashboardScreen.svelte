<script lang="ts">
    import PlayerCard from "../lib/PlayerCard.svelte";
    import EventForm from "../lib/EventForm.svelte";
    import TransactionLog from "../lib/TransactionLog.svelte";
    import Button, { Label, Icon } from "@smui/button";
    import Fab, { Icon as FabIcon } from "@smui/fab";
    import IconButton from "@smui/icon-button";
    import { gameStore } from "../stores/gameStore";
    import { translations } from "../lib/translations";

    $: lang = $gameStore.settings.language || "vi";
    $: t = translations[lang];
    $: players = $gameStore.players;

    // Modals
    let showTransactionForm = false;
    let showTransactionLog = false; // For mobile bottom sheet
</script>

<div class="dashboard">
    <header class="app-bar">
        <h1 class="mdc-typography--headline5">{t.appName}</h1>
        <div class="actions">
            <!-- Language Selector -->
            <div class="lang-selector">
                <IconButton
                    class="material-icons"
                    onclick={() =>
                        gameStore.setLanguage(lang === "en" ? "vi" : "en")}
                    title={lang === "en" ? "Tiếng Việt" : "English"}
                >
                    language
                </IconButton>
                <span class="lang-label">{lang.toUpperCase()}</span>
            </div>

            <!-- Mobile: Show transaction log button -->
            <div class="mobile-only">
                <IconButton
                    class="material-icons"
                    onclick={() => (showTransactionLog = !showTransactionLog)}
                >
                    receipt_long
                </IconButton>
            </div>
            <!-- Main Menu Button -->
            <IconButton
                class="material-icons"
                onclick={() => gameStore.exitToMenu()}
                title={t.home}
            >
                home
            </IconButton>
        </div>
    </header>

    <main class="main-content">
        <div class="players-grid">
            {#each players as player (player.id)}
                <PlayerCard {player} />
            {/each}
        </div>

        <!-- Desktop sidebar -->
        <div class="sidebar desktop-only">
            <TransactionLog />
        </div>
    </main>

    <!-- Mobile bottom sheet for transaction log -->
    {#if showTransactionLog}
        <div
            class="bottom-sheet-overlay"
            role="button"
            tabindex="0"
            onclick={() => (showTransactionLog = false)}
            onkeydown={(e) =>
                e.key === "Escape" && (showTransactionLog = false)}
        ></div>
        <div class="bottom-sheet">
            <div class="bottom-sheet-header">
                <h3 class="mdc-typography--headline6">{t.history}</h3>
                <IconButton
                    class="material-icons"
                    onclick={() => (showTransactionLog = false)}
                >
                    close
                </IconButton>
            </div>
            <div class="bottom-sheet-content">
                <TransactionLog />
            </div>
        </div>
    {/if}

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
        background: radial-gradient(circle at top right, #1e1e2e, #121212);
    }

    .app-bar {
        padding: 0.75rem 1.5rem;
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-shrink: 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        z-index: 10;
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    }

    .app-bar h1 {
        font-size: 1.4rem;
        font-weight: 700;
        margin: 0;
        background: linear-gradient(120deg, #fff 0%, #aaa 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .actions {
        display: flex;
        gap: 0.5rem;
        align-items: center;
    }

    .lang-selector {
        display: flex;
        align-items: center;
        margin-right: 0.5rem;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 20px;
        padding-right: 12px;
        transition: all 0.2s;
    }

    .lang-selector:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.2);
    }

    .lang-label {
        font-size: 0.8rem;
        font-weight: bold;
        color: rgba(255, 255, 255, 0.8);
    }

    .main-content {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr 380px;
        gap: 2.5rem;
        padding: 2rem;
        overflow: hidden;
    }

    .players-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1rem;
        overflow-y: auto;
        overflow-x: hidden;
        padding-right: 0.5rem;
        align-content: start;
    }

    .sidebar {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        overflow: hidden;
    }

    .fab-container {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        z-index: 10;
    }

    /* Mobile-specific styles */
    .mobile-only {
        display: none;
    }

    .desktop-only {
        display: flex;
    }

    /* Bottom sheet styles */
    .bottom-sheet-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 100;
        animation: fadeIn 0.2s ease-out;
    }

    .bottom-sheet {
        display: none;
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        max-height: 70vh;
        background: #1e1e1e;
        border-radius: 16px 16px 0 0;
        z-index: 101;
        animation: slideUp 0.3s ease-out;
        box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.3);
    }

    .bottom-sheet-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .bottom-sheet-header h3 {
        margin: 0;
    }

    .bottom-sheet-content {
        overflow-y: auto;
        max-height: calc(70vh - 60px);
        padding: 0 1rem;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes slideUp {
        from {
            transform: translateY(100%);
        }
        to {
            transform: translateY(0);
        }
    }

    /* Tablet and below */
    @media (max-width: 900px) {
        .main-content {
            grid-template-columns: 1fr;
            padding: 1rem;
        }

        .desktop-only {
            display: none !important;
        }

        .players-grid {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        }
    }

    /* Mobile */
    @media (max-width: 768px) {
        .mobile-only {
            display: inline-flex;
        }

        .bottom-sheet-overlay,
        .bottom-sheet {
            display: block;
        }

        .app-bar {
            padding: 0.75rem 1rem;
        }

        .app-bar h1 {
            font-size: 1.1rem;
        }

        .main-content {
            padding: 0.75rem;
            gap: 0.75rem;
        }

        .players-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
        }

        .fab-container {
            bottom: 1rem;
            right: 1rem;
        }
    }

    /* Small mobile */
    @media (max-width: 480px) {
        .app-bar h1 {
            font-size: 1rem;
        }

        .main-content {
            padding: 0.5rem;
        }

        .players-grid {
            gap: 0.5rem;
        }
    }
</style>
