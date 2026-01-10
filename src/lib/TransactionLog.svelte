<script lang="ts">
    import List, {
        Item,
        Graphic,
        Text,
        PrimaryText,
        SecondaryText,
    } from "@smui/list";
    import { gameStore, type Player } from "../stores/gameStore";
    import { translations } from "./translations";

    let lang = $derived($gameStore.settings.language || "vi");
    let t = $derived(translations[lang]);

    // Sort events new to old
    let events = $derived(
        [...$gameStore.events].sort((a, b) => b.timestamp - a.timestamp),
    );

    function getEventIcon(type: string) {
        switch (type) {
            case "RENT":
                return "home";
            case "PAYMENT":
                return "payments";
            case "TAX":
                return "account_balance";
            case "REWARD":
                return "emoji_events";
            case "MULTI_PAY":
                return "group_remove";
            case "MULTI_RECEIVE":
                return "group_add";
            case "TRADE":
                return "swap_horiz";
            default:
                return "info";
        }
    }

    function getPlayerName(id?: string) {
        if (!id) return t.bank;
        const p = $gameStore.players.find((x: Player) => x.id === id);
        return p ? p.name : "Unknown";
    }

    function formatMoney(amount: number) {
        return new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(amount);
    }

    function getPlayer(id?: string) {
        if (!id) return null;
        return $gameStore.players.find((x: Player) => x.id === id) || null;
    }
</script>

{#snippet playerBadge(id?: string, fallback: string = "Unknown")}
    {@const p = getPlayer(id)}
    {#if p}
        <span
            class="player-badge"
            style="background-color: {p.color}; color: white;"
        >
            {p.name}
        </span>
    {:else}
        <span class="player-badge bank-badge">
            {fallback}
        </span>
    {/if}
{/snippet}

<div class="log-container">
    <h3 class="mdc-typography--headline6" style="margin: 0 0 1rem 0;">
        {t.history}
    </h3>
    <List twoLine nonInteractive dense class="log-list">
        {#each events as event}
            <Item>
                <Graphic class="material-icons"
                    >{getEventIcon(event.type)}</Graphic
                >
                <Text>
                    <PrimaryText>
                        <div class="transaction-line">
                            {#if event.type === "RENT" || event.type === "PAYMENT"}
                                {@render playerBadge(event.sourcePlayerId)}
                                <span class="arrow">➔</span>
                                {@render playerBadge(event.targetPlayerId)}
                            {:else if event.type === "TAX"}
                                {@render playerBadge(event.sourcePlayerId)}
                                <span class="arrow">➔</span>
                                {@render playerBadge(undefined, t.bank)}
                            {:else if event.type === "REWARD"}
                                {@render playerBadge(undefined, t.bank)}
                                <span class="arrow">➔</span>
                                {@render playerBadge(event.targetPlayerId)}
                            {:else if event.type === "MULTI_PAY"}
                                {@render playerBadge(event.sourcePlayerId)}
                                <span class="arrow">➔</span>
                                {@render playerBadge(undefined, t.allPlayers)}
                            {:else if event.type === "MULTI_RECEIVE"}
                                {@render playerBadge(undefined, t.allPlayers)}
                                <span class="arrow">➔</span>
                                {@render playerBadge(event.targetPlayerId)}
                            {:else}
                                <span class="custom-desc"
                                    >{event.description}</span
                                >
                            {/if}
                        </div>
                    </PrimaryText>
                    <SecondaryText>
                        {formatMoney(event.amount)}{event.isPerPlayer
                            ? ` ${t.ea}`
                            : ""} - {new Date(
                            event.timestamp,
                        ).toLocaleTimeString(lang === "vi" ? "vi-VN" : "en-US")}
                    </SecondaryText>
                </Text>
            </Item>
        {/each}
    </List>
</div>

<style>
    .log-container {
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        padding: 1.5rem;
        height: 100%;
        max-height: 80vh;
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    :global(.log-list) {
        overflow-y: auto;
        flex: 1;
        padding-right: 0.5rem;
    }

    /* Custom scrollbar for transaction log */
    :global(.log-list::-webkit-scrollbar) {
        width: 6px;
    }

    :global(.log-list::-webkit-scrollbar-track) {
        background: rgba(255, 255, 255, 0.02);
        border-radius: 10px;
    }

    :global(.log-list::-webkit-scrollbar-thumb) {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
    }

    :global(.log-list::-webkit-scrollbar-thumb:hover) {
        background: rgba(255, 255, 255, 0.2);
    }

    .log-container :global(.mdc-deprecated-list) {
        background-color: transparent !important;
    }

    :global(.log-list .mdc-deprecated-list-item) {
        height: auto !important;
        padding: 12px 0 !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    :global(.log-list .mdc-deprecated-list-item:last-child) {
        border-bottom: none;
    }

    .transaction-line {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-wrap: wrap;
        padding: 4px 0;
    }

    .player-badge {
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 0.85rem;
        font-weight: bold;
        color: white;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        white-space: nowrap;
    }

    .bank-badge {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: rgba(255, 255, 255, 0.9);
    }

    .arrow {
        color: rgba(255, 255, 255, 0.4);
        font-size: 1rem;
    }

    .custom-desc {
        font-style: italic;
        color: rgba(255, 255, 255, 0.8);
    }
</style>
