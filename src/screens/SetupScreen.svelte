<script lang="ts">
    import Textfield from "@smui/textfield";
    import Button, { Label } from "@smui/button";
    import Card from "@smui/card";
    import { gameStore, type Player } from "../stores/gameStore";

    // Events
    import { createEventDispatcher } from "svelte";
    const dispatch = createEventDispatcher();

    let playerCount = 4;
    let players: { name: string; color: string }[] = [];

    const colors = [
        "#F44336", // Red
        "#2196F3", // Blue
        "#4CAF50", // Green
        "#FFEB3B", // Yellow
        "#FF9800", // Orange
        "#9C27B0", // Purple
        "#00BCD4", // Cyan
        "#795548", // Brown
        "#E91E63", // Pink
        "#607D8B", // Blue Grey
    ];

    // Initialize defaults
    $: {
        if (players.length !== playerCount) {
            players = Array(playerCount)
                .fill(0)
                .map((_, i) => ({
                    name: `Player ${i + 1}`,
                    color: colors[i % colors.length],
                }));
        }
    }

    function startGame() {
        const newPlayers: Player[] = players.map((p) => ({
            id: crypto.randomUUID(),
            name: p.name,
            color: p.color,
            balance: 1500, // Default, could be from settings
            properties: [],
        }));

        gameStore.resetGame(newPlayers);
        dispatch("done");
    }
</script>

<div class="setup-container">
    <h1 class="mdc-typography--headline3">New Game Setup</h1>

    <div class="controls">
        <Textfield
            type="number"
            bind:value={playerCount}
            label="Number of Players (2-10)"
            input$min="2"
            input$max="10"
        />
    </div>

    <div class="player-grid">
        {#each players as player, i}
            <Card
                padded
                style="margin: 0.5rem; background-color: rgba(255,255,255,0.05);"
            >
                <h3 class="mdc-typography--subtitle1">Player {i + 1}</h3>
                <Textfield
                    bind:value={player.name}
                    label="Name"
                    style="width: 100%; margin-bottom: 0.5rem;"
                />
                <div class="color-picker">
                    <label for="color-{i}" style="margin-right: 10px;"
                        >Token Color:</label
                    >
                    <input
                        type="color"
                        id="color-{i}"
                        bind:value={player.color}
                    />
                </div>
            </Card>
        {/each}
    </div>

    <div class="actions">
        <Button
            onclick={startGame}
            variant="raised"
            style="padding: 1rem 2rem;"
        >
            <Label>Start Game</Label>
        </Button>
    </div>
</div>

<style>
    .setup-container {
        max-width: 800px;
        margin: 0 auto;
        padding: 2rem;
        text-align: center;
    }

    .player-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
        margin: 2rem 0;
    }

    .controls {
        margin: 2rem 0;
        max-width: 300px;
        margin-left: auto;
        margin-right: auto;
    }

    .color-picker {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        margin-top: 5px;
    }
</style>
