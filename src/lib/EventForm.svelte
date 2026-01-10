<script lang="ts">
    import Dialog, { Title, Content, Actions } from "@smui/dialog";
    import Button, { Label } from "@smui/button";
    import Textfield from "@smui/textfield";
    import Select, { Option } from "@smui/select";
    import {
        gameStore,
        type Player,
        type GameEvent,
    } from "../stores/gameStore";
    import { translations } from "./translations";

    let { open = $bindable(false), players = [] } = $props<{
        open: boolean;
        players: Player[];
    }>();

    let lang = $derived($gameStore.settings.language || "vi");
    let t = $derived(translations[lang]);

    // Form State (Svelte 5 Runes)
    let pattern = $state<
        "DIRECT" | "BANK_INC" | "BANK_EXP" | "MULTI_OUT" | "MULTI_IN"
    >("DIRECT");
    let sourcePlayerId = $state("");
    let targetPlayerId = $state("");
    let amount = $state(0);
    let isPerPlayer = $state(true);
    let description = $state("");

    const patterns = $derived([
        { id: "DIRECT", label: t.patterns.DIRECT },
        { id: "BANK_INC", label: t.patterns.BANK_INC },
        { id: "BANK_EXP", label: t.patterns.BANK_EXP },
        { id: "MULTI_OUT", label: t.patterns.MULTI_OUT },
        { id: "MULTI_IN", label: t.patterns.MULTI_IN },
    ]);

    function handleSubmit() {
        if (amount <= 0) return;

        let type: GameEvent["type"] = "PAYMENT";
        let finalSource = sourcePlayerId;
        let finalTarget = targetPlayerId;
        let defaultDesc = "";

        switch (pattern) {
            case "BANK_INC":
                type = "REWARD";
                finalSource = ""; // Bank
                defaultDesc = t.patterns.BANK_INC;
                break;
            case "BANK_EXP":
                type = "TAX";
                finalTarget = ""; // Bank
                defaultDesc = t.patterns.BANK_EXP;
                break;
            case "MULTI_OUT":
                type = "MULTI_PAY";
                finalTarget = ""; // "All others" handled by store
                defaultDesc = t.patterns.MULTI_OUT;
                break;
            case "MULTI_IN":
                type = "MULTI_RECEIVE";
                finalSource = ""; // "All others" handled by store
                defaultDesc = t.patterns.MULTI_IN;
                break;
            case "DIRECT":
                type = "PAYMENT";
                defaultDesc = t.patterns.DIRECT;
                break;
        }

        const event: GameEvent = {
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            type,
            description: description || defaultDesc,
            amount: amount,
            sourcePlayerId: finalSource || undefined,
            targetPlayerId: finalTarget || undefined,
            isPerPlayer: pattern.startsWith("MULTI") ? isPerPlayer : undefined,
        };

        gameStore.addTransaction(event);
        open = false;
        resetForm();
    }

    function resetForm() {
        amount = 0;
        description = "";
    }

    // Helper to ensure we don't pick same source/target
    let availableTargets = $derived(
        players.filter((p: Player) => p.id !== sourcePlayerId),
    );
    let availableSources = $derived(
        players.filter((p: Player) => p.id !== targetPlayerId),
    );
</script>

<Dialog
    bind:open
    aria-labelledby="event-title"
    aria-describedby="event-content"
>
    <Title id="event-title">{t.transactionType}</Title>
    <Content id="event-content">
        <div class="form-container">
            <!-- Pattern Selector -->
            <Select
                bind:value={pattern}
                label={t.transactionType}
                style="width: 100%;"
            >
                {#each patterns as p}
                    <Option value={p.id}>{p.label}</Option>
                {/each}
            </Select>

            <!-- Source Player (Who Pays?) -->
            {#if pattern === "DIRECT" || pattern === "BANK_EXP" || pattern === "MULTI_OUT"}
                <Select
                    bind:value={sourcePlayerId}
                    label={t.from}
                    style="width: 100%; margin-top: 1rem;"
                >
                    {#each players as player}
                        <Option
                            value={player.id}
                            style="background-color: {player.color} !important; color: white !important; margin-bottom: 2px; border-radius: 4px;"
                        >
                            {player.name}
                        </Option>
                    {/each}
                </Select>
            {/if}

            <!-- Target Player (Who Receives?) -->
            {#if pattern === "DIRECT" || pattern === "BANK_INC" || pattern === "MULTI_IN"}
                <Select
                    bind:value={targetPlayerId}
                    label={t.receiver}
                    style="width: 100%; margin-top: 1rem;"
                >
                    {#each pattern === "DIRECT" ? availableTargets : players as player}
                        <Option
                            value={player.id}
                            style="background-color: {player.color} !important; color: white !important; margin-bottom: 2px; border-radius: 4px;"
                        >
                            {player.name}
                        </Option>
                    {/each}
                </Select>
            {/if}

            {#if pattern.startsWith("MULTI")}
                <div
                    style="margin-top: 1rem; display: flex; align-items: center; gap: 0.5rem; color: rgba(255,255,255,0.7);"
                >
                    <input
                        type="checkbox"
                        bind:checked={isPerPlayer}
                        id="per-player"
                    />
                    <label for="per-player">{t.perPlayer}</label>
                </div>
            {/if}

            <!-- Amount -->
            <Textfield
                type="number"
                bind:value={amount}
                label={t.amount}
                style="width: 100%; margin-top: 1rem;"
                input$min="1"
            />

            <!-- Description -->
            <Textfield
                bind:value={description}
                label={t.description}
                style="width: 100%; margin-top: 1rem;"
            />
        </div>
    </Content>
    <Actions>
        <Button onclick={() => (open = false)}>
            <Label>{t.cancel}</Label>
        </Button>
        <Button onclick={handleSubmit} defaultAction disabled={amount <= 0}>
            <Label>{t.submit}</Label>
        </Button>
    </Actions>
</Dialog>

<style>
    .form-container {
        display: flex;
        flex-direction: column;
        min-width: 300px;
        padding-top: 1rem;
        gap: 1rem;
    }

    /* Mobile optimizations */
    @media (max-width: 768px) {
        .form-container {
            min-width: 280px;
            max-width: 100%;
        }

        /* Larger touch targets for mobile */
        .form-container :global(.mdc-text-field),
        .form-container :global(.mdc-select) {
            min-height: 56px;
        }

        .form-container :global(.mdc-button) {
            min-height: 48px;
            padding: 0 24px;
        }
    }

    @media (max-width: 480px) {
        .form-container {
            min-width: 100%;
            padding-top: 0.5rem;
        }
    }
</style>
