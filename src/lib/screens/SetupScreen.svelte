<script lang="ts">
  import { gameState, addPlayer, resetGame, gameSettings } from '../store';
  import Button, { Label } from '@smui/button';
  import Textfield from '@smui/textfield';
  import List, { Item, Graphic, Text } from '@smui/list';
  import { get } from 'svelte/store';

  let newPlayerName = '';
  let newPlayerColor = '#ff0000';

  function handleAddPlayer() {
    if (newPlayerName.trim()) {
      addPlayer(newPlayerName, newPlayerColor);
      newPlayerName = '';
      // Simple color rotation for convenience
      const colors = ['#f44336', '#2196f3', '#4caf50', '#ffeb3b', '#9c27b0', '#ff9800'];
      newPlayerColor = colors[Math.floor(Math.random() * colors.length)];
    }
  }

  function handleStartGame() {
    resetGame(get(gameSettings));
  }
</script>

<div class="setup-container">
  <h2>Game Setup</h2>
  
  <div class="input-group">
    <Textfield bind:value={newPlayerName} label="Player Name" on:keydown={(e) => e.key === 'Enter' && handleAddPlayer()} />
    <div class="color-picker-wrapper">
      <input type="color" bind:value={newPlayerColor} title="Choose Color" />
    </div>
    <Button on:click={handleAddPlayer} variant="raised">
      <Label>Add Player</Label>
    </Button>
  </div>

  <div class="player-list">
    <h3>Players ({$gameState.players.length})</h3>
    <List>
      {#each $gameState.players as player (player.id)}
        <Item>
          <Graphic style="background-color: {player.color}; width: 24px; height: 24px; border-radius: 50%; margin-right: 16px;"></Graphic>
          <Text>{player.name}</Text>
        </Item>
      {/each}
    </List>
  </div>

  <div class="actions">
    <Button on:click={handleStartGame} variant="raised" color="secondary" disabled={$gameState.players.length < 2}>
      <Label>Start Game</Label>
    </Button>
  </div>
</div>

<style>
  .setup-container {
    padding: 2rem;
    max-width: 600px;
    margin: 0 auto;
    background-color: var(--background-surface, #fff);
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  }
  .input-group {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }
  .color-picker-wrapper {
    display: flex;
    align-items: center;
  }
  input[type="color"] {
    width: 40px;
    height: 40px;
    border: none;
    cursor: pointer;
    background: none;
  }
  .player-list {
    margin-bottom: 2rem;
  }
  .actions {
    display: flex;
    justify-content: flex-end;
  }
</style>
