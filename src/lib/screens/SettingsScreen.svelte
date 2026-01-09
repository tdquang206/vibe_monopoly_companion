<script lang="ts">
    import { gameSettings, navigateTo } from "../store";
    import Textfield from "@smui/textfield";
    import Button, { Label } from "@smui/button";

    let startingMoney = $gameSettings.startingMoney;
    let goMoney = $gameSettings.goMoney;

    function saveSettings() {
        gameSettings.update((s) => ({
            ...s,
            startingMoney,
            goMoney,
        }));
        navigateTo("dashboard"); // Or back to wherever
    }
</script>

<div class="settings-container">
    <h2>Game Settings</h2>

    <div class="setting-item">
        <Textfield
            type="number"
            bind:value={startingMoney}
            label="Starting Money"
        />
    </div>

    <div class="setting-item">
        <Textfield
            type="number"
            bind:value={goMoney}
            label="Salary (Pass Event)"
        />
    </div>

    <div class="actions">
        <Button on:click={() => navigateTo("dashboard")}>
            <Label>Cancel</Label>
        </Button>
        <Button on:click={saveSettings} variant="raised">
            <Label>Save</Label>
        </Button>
    </div>
</div>

<style>
    .settings-container {
        padding: 2rem;
        max-width: 600px;
        margin: 0 auto;
        background: white;
        border-radius: 8px;
    }
    .setting-item {
        margin-bottom: 1.5rem;
    }
    .actions {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
    }
</style>
