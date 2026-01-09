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

    export let open = false;
    export let players: Player[] = [];

    // Form State
    let sourcePlayerId = "";
    let targetPlayerId = "";
    let transactionType:
        | "PAYMENT"
        | "RENT"
        | "TAX"
        | "REWARD"
        | "TRADE"
        | "OTHER" = "PAYMENT";
    let amount = 0;
    let description = "";

    const types = [
        { id: "RENT", label: "Rent" },
        { id: "PAYMENT", label: "Direct Payment" },
        { id: "TAX", label: "Bank Tax" },
        { id: "REWARD", label: "Bank Reward" },
        { id: "TRADE", label: "Trade" },
    ];

    function handleSubmit() {
        if (amount <= 0) return;

        const event: GameEvent = {
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            type: transactionType,
            description: description || transactionType,
            amount: amount,
            sourcePlayerId: sourcePlayerId || undefined,
            targetPlayerId: targetPlayerId || undefined,
        };

        gameStore.addTransaction(event);
        open = false;
        resetForm();
    }

    function resetForm() {
        amount = 0;
        description = "";
        // Keep players selected for convenience?
    }

    // Helper to ensure we don't pick same source/target
    $: availableTargets = players.filter((p) => p.id !== sourcePlayerId);
</script>

<Dialog
    bind:open
    aria-labelledby="event-title"
    aria-describedby="event-content"
>
    <Title id="event-title">New Transaction</Title>
    <Content id="event-content">
        <div class="form-container">
            <!-- Type Selector -->
            <Select
                bind:value={transactionType}
                label="Transaction Type"
                style="width: 100%;"
            >
                {#each types as type}
                    <Option value={type.id}>{type.label}</Option>
                {/each}
            </Select>

            <!-- Source Player (Who Pays?) -->
            {#if transactionType !== "REWARD"}
                <Select
                    bind:value={sourcePlayerId}
                    label={transactionType === "TRADE" ? "Player 1" : "Payer"}
                    style="width: 100%; margin-top: 1rem;"
                >
                    <Option value="">None (Bank)</Option>
                    {#each players as player}
                        <Option value={player.id}>{player.name}</Option>
                    {/each}
                </Select>
            {/if}

            <!-- Target Player (Who Receives?) -->
            {#if transactionType !== "TAX"}
                <Select
                    bind:value={targetPlayerId}
                    label={transactionType === "TRADE"
                        ? "Player 2"
                        : "Receiver"}
                    style="width: 100%; margin-top: 1rem;"
                >
                    <Option value="">None (Bank)</Option>
                    {#each availableTargets as player}
                        <Option value={player.id}>{player.name}</Option>
                    {/each}
                </Select>
            {/if}

            <!-- Amount -->
            <Textfield
                type="number"
                bind:value={amount}
                label="Amount"
                style="width: 100%; margin-top: 1rem;"
                input$min="1"
            />

            <!-- Description -->
            <Textfield
                bind:value={description}
                label="Description (Optional)"
                style="width: 100%; margin-top: 1rem;"
            />
        </div>
    </Content>
    <Actions>
        <Button onclick={() => (open = false)}>
            <Label>Cancel</Label>
        </Button>
        <Button onclick={handleSubmit} defaultAction disabled={amount <= 0}>
            <Label>Submit</Label>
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
