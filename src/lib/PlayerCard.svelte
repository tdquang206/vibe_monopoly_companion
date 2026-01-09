<script lang="ts">
    import Card, {
        Content,
        PrimaryAction,
        Media,
        MediaContent,
    } from "@smui/card";
    import Button, { Label } from "@smui/button";
    import List, {
        Item,
        Graphic,
        Text,
        PrimaryText,
        SecondaryText,
    } from "@smui/list";
    import IconButton, { Icon } from "@smui/icon-button";
    import type { Player } from "../stores/gameStore";

    export let player: Player;
    export let isActive: boolean = false;

    // Format currency
    $: formattedBalance = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(player.balance);
</script>

<div class="player-card-container" class:active={isActive}>
    <Card
        style="background-color: {player.color}; color: #fff;"
        class="player-card"
    >
        <Content class="card-content">
            <div class="header">
                <h2
                    class="mdc-typography--headline5"
                    style="margin: 0; font-weight: 700;"
                >
                    {player.name}
                </h2>
                {#if isActive}
                    <div class="turn-indicator">
                        <Icon class="material-icons">star</Icon>
                    </div>
                {/if}
            </div>

            <div class="balance-display">
                <h1 class="mdc-typography--headline3" style="margin: 10px 0;">
                    {formattedBalance}
                </h1>
            </div>

            <div class="properties-glance">
                <span class="mdc-typography--subtitle2"
                    >Properties: {player.properties.length}</span
                >
                <!-- Minimal visualization of properties could go here -->
            </div>
        </Content>
    </Card>
</div>

<style>
    .player-card-container {
        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        margin-bottom: 1rem;
    }

    .player-card-container.active {
        transform: scale(1.02);
    }

    .player-card-container :global(.mdc-card) {
        border-radius: 16px !important;
        box-shadow:
            0 4px 6px rgba(0, 0, 0, 0.1),
            0 1px 3px rgba(0, 0, 0, 0.08);
        overflow: hidden;
        position: relative;
    }

    .player-card-container :global(.mdc-card)::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(0, 0, 0, 0.2) 100%
        );
        pointer-events: none;
        z-index: 0;
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: relative;
        z-index: 1;
    }

    .balance-display {
        text-align: center;
        padding: 1rem 0;
        position: relative;
        z-index: 1;
    }

    .properties-glance {
        position: relative;
        z-index: 1;
    }
</style>
