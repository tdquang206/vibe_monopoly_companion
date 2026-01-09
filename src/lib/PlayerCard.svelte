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
    import { gameStore, type Player } from "../stores/gameStore";
    import { translations } from "../lib/translations";

    let { player, isActive = false } = $props<{
        player: Player;
        isActive?: boolean;
    }>();

    let lang = $derived($gameStore.settings.language || "vi");
    let t = $derived(translations[lang]);

    // Format currency
    let formattedBalance = $derived(
        new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US", {
            style: "currency",
            currency: lang === "vi" ? "VND" : "USD", // Monopoly money is usually generic, but let's use the lang-appropriate symbol or stay with USD if preferred. Let's stick with USD formatting style for Monopoly feel but lang locale.
            maximumFractionDigits: 0,
        }).format(player.balance),
    );

    // Actually, in Vietnam we often use "$" for Monopoly too, but let's use a generic formatter if possible.
    // For now, let's just use the locale's currency style but maybe keep it simple.
    // Re-evaluating: I'll use the locale but keep the currency as USD for "Monopoly Dollars" ($).
    let displayedBalance = $derived(
        new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(player.balance),
    );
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
                    {displayedBalance}
                </h1>
            </div>

            <div class="properties-glance">
                <span class="mdc-typography--subtitle2"
                    >{t.properties}: {player.properties.length}</span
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
        border-radius: 12px !important;
        box-shadow:
            0 4px 6px rgba(0, 0, 0, 0.1),
            0 1px 3px rgba(0, 0, 0, 0.08);
        overflow: hidden;
        position: relative;
        min-height: 120px;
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
        margin-bottom: 0.25rem;
    }

    .header h2 {
        font-size: 1.1rem;
        line-height: 1.2;
    }

    .balance-display {
        text-align: center;
        padding: 0.25rem 0;
        position: relative;
        z-index: 1;
    }

    .balance-display h1 {
        font-size: 1.75rem;
        line-height: 1.1;
    }

    .properties-glance {
        position: relative;
        z-index: 1;
        font-size: 0.8rem;
        opacity: 0.9;
    }

    /* Mobile optimizations */
    @media (max-width: 768px) {
        .player-card-container {
            margin-bottom: 0;
        }

        .player-card-container :global(.mdc-card) {
            min-height: 100px;
        }

        .header h2 {
            font-size: 1rem;
        }

        .balance-display {
            padding: 0.25rem 0;
        }

        .balance-display h1 {
            font-size: 1.5rem;
        }

        .properties-glance {
            font-size: 0.75rem;
        }
    }

    @media (max-width: 480px) {
        .player-card-container :global(.mdc-card) {
            min-height: 90px;
            border-radius: 10px !important;
        }

        .header h2 {
            font-size: 0.95rem;
        }

        .balance-display h1 {
            font-size: 1.35rem;
        }
    }
</style>
