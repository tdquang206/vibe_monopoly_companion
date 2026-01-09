<script lang="ts">
    import List, {
        Item,
        Graphic,
        Text,
        PrimaryText,
        SecondaryText,
    } from "@smui/list";
    import { gameStore } from "../stores/gameStore";

    // Sort events new to old
    $: events = [...$gameStore.events].sort(
        (a, b) => b.timestamp - a.timestamp,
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
            case "TRADE":
                return "swap_horiz";
            default:
                return "info";
        }
    }

    function getPlayerName(id?: string) {
        if (!id) return "Bank";
        const p = $gameStore.players.find((x) => x.id === id);
        return p ? p.name : "Unknown";
    }

    function formatMoney(amount: number) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(amount);
    }
</script>

<div class="log-container">
    <h3 class="mdc-typography--headline6" style="margin: 0 0 1rem 0;">
        Transaction History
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
                            {getPlayerName(event.sourcePlayerId)} paid Tax
                        {:else if event.type === "REWARD"}
                            {getPlayerName(event.targetPlayerId)} received Reward
                        {:else}
                            {event.description}
                        {/if}
                    </PrimaryText>
                    <SecondaryText>
                        {formatMoney(event.amount)} - {new Date(
                            event.timestamp,
                        ).toLocaleTimeString()}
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
