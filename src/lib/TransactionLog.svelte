<script lang="ts">
    import List, {
        Item,
        Graphic,
        Text,
        PrimaryText,
        SecondaryText,
    } from "@smui/list";
    import { gameStore, type Player } from "../stores/gameStore";
    import { translations } from "../lib/translations";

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
</script>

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
                        {#if event.type === "RENT" || event.type === "PAYMENT"}
                            {getPlayerName(event.sourcePlayerId)} ➔ {getPlayerName(
                                event.targetPlayerId,
                            )}
                        {:else if event.type === "TAX"}
                            {getPlayerName(event.sourcePlayerId)} ➔ {t.bank}
                        {:else if event.type === "REWARD"}
                            {t.bank} ➔ {getPlayerName(event.targetPlayerId)}
                        {:else if event.type === "MULTI_PAY"}
                            {getPlayerName(event.sourcePlayerId)} ➔ {t.allPlayers}
                        {:else if event.type === "MULTI_RECEIVE"}
                            {t.allPlayers} ➔ {getPlayerName(
                                event.targetPlayerId,
                            )}
                        {:else}
                            {event.description}
                        {/if}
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
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        padding: 1rem;
        max-height: 400px;
        overflow-y: auto;
    }

    .log-container :global(.mdc-deprecated-list) {
        background-color: transparent !important;
    }
</style>
