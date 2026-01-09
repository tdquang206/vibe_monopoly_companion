<script lang="ts">
    import { gameState } from "../store";
    import Card, { Content, Actions } from "@smui/card";
    import Button, { Label } from "@smui/button";
    import IconButton, { Icon } from "@smui/icon-button";

    // Future: Import Transaction Dialog here

    function handleTransaction(playerId: string, type: "pay" | "receive") {
        console.log("Transaction for", playerId, type);
        // To implement: Open modal pre-filled with this player
    }
</script>

<div class="dashboard-container">
    <header>
        <h2>Dashboard</h2>
        <!-- Overall Game actions like Free Parking or Bank interactions could go here -->
    </header>

    <div class="players-grid">
        {#each $gameState.players as player (player.id)}
            <div class="player-card-wrapper">
                <Card
                    style="border-top: 8px solid {player.color}; height: 100%;"
                >
                    <Content>
                        <div class="card-header">
                            <h3
                                class="player-name"
                                style="color: {player.color}"
                            >
                                {player.name}
                            </h3>
                            {#if player.inJail}
                                <span class="jail-badge" title="In Jail"
                                    >🛑</span
                                >
                            {/if}
                        </div>
                        <div class="money-display">${player.money}</div>
                        <div class="stats">
                            <span>Props: {player.properties.length}</span>
                            {#if player.getOutOfJailFreeCards > 0}
                                <span>GOOJ: {player.getOutOfJailFreeCards}</span
                                >
                            {/if}
                        </div>
                    </Content>
                    <Actions fullBleed>
                        <Button
                            on:click={() =>
                                handleTransaction(player.id, "receive")}
                        >
                            <Label>+ Collect</Label>
                        </Button>
                        <Button
                            on:click={() => handleTransaction(player.id, "pay")}
                        >
                            <Label>- Pay</Label>
                        </Button>
                    </Actions>
                </Card>
            </div>
        {/each}
    </div>
</div>

<style>
    .dashboard-container {
        padding: 1rem;
    }
    .players-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1rem;
    }
    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .player-name {
        margin: 0;
        font-size: 1.5rem;
    }
    .money-display {
        font-size: 2.5rem;
        font-weight: bold;
        margin: 1rem 0;
        color: #333;
    }
    .stats {
        display: flex;
        gap: 1rem;
        color: #666;
        font-size: 0.9rem;
    }
    .jail-badge {
        font-size: 1.5rem;
    }
</style>
