<script lang="ts">
    import Button, { Label } from "@smui/button";
    import IconButton from "@smui/icon-button";
    import Dialog, { Title, Content, Actions } from "@smui/dialog";
    import { gameStore, type Player } from "../stores/gameStore";
    import { translations } from "../lib/translations";

    let lang = $derived($gameStore.settings.language || "vi");
    let t = $derived(translations[lang]);

    // In Svelte 5, we use runes for state
    let playerCount = $state(4);
    let players = $state<{ name: string; color: string }[]>([]);
    let showConfirmDialog = $state(false);

    const colors = [
        "#F44336",
        "#2196F3",
        "#4CAF50",
        "#FFEB3B",
        "#FF9800",
        "#9C27B0",
        "#00BCD4",
        "#795548",
        "#E91E63",
        "#607D8B",
    ];

    // Reactive effect for players array
    $effect(() => {
        const count = Number(playerCount);
        if (count >= 2 && count <= 8 && players.length !== count) {
            players = Array(count)
                .fill(0)
                .map((_, i) => ({
                    name: `Player ${i + 1}`,
                    color: colors[i % colors.length],
                }));
        }
    });

    function handleStartClick() {
        if ($gameStore.players.length > 0) {
            showConfirmDialog = true;
        } else {
            confirmStart();
        }
    }

    function confirmStart() {
        showConfirmDialog = false;
        const newPlayers: Player[] = players.map((p) => ({
            id: crypto.randomUUID(),
            name: p.name,
            color: p.color,
            balance: $gameStore.settings.initialBalance || 1500,
            properties: [],
        }));

        gameStore.resetGame(newPlayers);
    }
</script>

<div class="setup-container">
    <div class="top-bar">
        <div class="lang-selector">
            <IconButton
                class="material-icons"
                onclick={() =>
                    gameStore.setLanguage(lang === "en" ? "vi" : "en")}
            >
                language
            </IconButton>
            <span class="lang-label">{lang.toUpperCase()}</span>
        </div>
    </div>

    {#if $gameStore.players.length > 0}
        <div class="resume-section">
            <h3 class="mdc-typography--headline5" style="margin-top: 0;">
                {t.savedGame}
            </h3>
            <div class="resume-info">
                <div class="info-row">
                    <span
                        >{t.lastPlayed}: {$gameStore.lastModified
                            ? new Date($gameStore.lastModified).toLocaleString(
                                  lang === "vi" ? "vi-VN" : "en-US",
                              )
                            : "N/A"}</span
                    >
                </div>
                <div class="saved-players">
                    {#each $gameStore.players as p}
                        <div
                            class="saved-player-tag"
                            style="background-color: {p.color}; color: white;"
                        >
                            <span class="p-name">{p.name}</span>
                            <span class="p-balance">${p.balance}</span>
                        </div>
                    {/each}
                </div>
                <Button
                    onclick={() => gameStore.resumeGame()}
                    variant="raised"
                    class="resume-btn"
                >
                    <Label>{t.resumeGame}</Label>
                </Button>
            </div>
        </div>
    {/if}

    <h1 class="mdc-typography--headline3">{t.setupTitle}</h1>

    <div class="controls">
        <div class="player-count-row">
            <span class="label">{t.numPlayers}</span>
            <div class="count-selector">
                <IconButton
                    class="material-icons"
                    onclick={() => {
                        if (playerCount > 2) playerCount--;
                    }}
                    disabled={playerCount <= 2}
                >
                    remove_circle_outline
                </IconButton>
                <input
                    type="number"
                    value={playerCount}
                    class="compact-number-input"
                    readonly
                />
                <IconButton
                    class="material-icons"
                    onclick={() => {
                        if (playerCount < 8) playerCount++;
                    }}
                    disabled={playerCount >= 8}
                >
                    add_circle_outline
                </IconButton>
            </div>
        </div>
    </div>

    <div class="player-grid">
        {#each players as player, i}
            <div
                class="player-setup-card"
                style="background-color: {player.color}; color: white;"
            >
                <div class="player-row">
                    <div class="color-circle-wrapper">
                        <input
                            type="color"
                            id="color-{i}"
                            bind:value={player.color}
                            class="hidden-color-input"
                        />
                        <label
                            for="color-{i}"
                            class="color-preview"
                            style="background-color: {player.color};"
                        ></label>
                    </div>
                    <div class="name-input-wrapper">
                        <input
                            type="text"
                            bind:value={player.name}
                            placeholder="Player {i + 1}"
                            class="inline-name-input"
                            onfocus={() => {
                                if (player.name === `Player ${i + 1}`)
                                    player.name = "";
                            }}
                        />
                    </div>
                </div>
            </div>
        {/each}
    </div>

    <!-- Quick Settings Section -->
    <div class="quick-settings">
        <h3 class="mdc-typography--subtitle1">{t.quickSettings}</h3>
        <div class="settings-grid">
            <div class="setting-item">
                <span class="label">{t.initialMoney}</span>
                <div class="setting-controls">
                    <IconButton
                        class="material-icons"
                        onclick={() => {
                            const current = $gameStore.settings.initialBalance;
                            gameStore.updateSettings({
                                initialBalance: Math.max(0, current - 1000),
                            });
                        }}>remove</IconButton
                    >
                    <div class="input-with-prefix">
                        <span class="currency">$</span>
                        <input
                            type="number"
                            value={$gameStore.settings.initialBalance}
                            oninput={(e) =>
                                gameStore.updateSettings({
                                    initialBalance: Number(
                                        e.currentTarget.value,
                                    ),
                                })}
                            class="compact-input"
                        />
                    </div>
                    <IconButton
                        class="material-icons"
                        onclick={() => {
                            const current = $gameStore.settings.initialBalance;
                            gameStore.updateSettings({
                                initialBalance: current + 1000,
                            });
                        }}>add</IconButton
                    >
                </div>
            </div>
            <div class="setting-item">
                <span class="label">{t.salaryGo}</span>
                <div class="setting-controls">
                    <IconButton
                        class="material-icons"
                        onclick={() => {
                            const current = $gameStore.settings.goSalary;
                            gameStore.updateSettings({
                                goSalary: Math.max(0, current - 500),
                            });
                        }}>remove</IconButton
                    >
                    <div class="input-with-prefix">
                        <span class="currency">$</span>
                        <input
                            type="number"
                            value={$gameStore.settings.goSalary}
                            oninput={(e) =>
                                gameStore.updateSettings({
                                    goSalary: Number(e.currentTarget.value),
                                })}
                            class="compact-input"
                        />
                    </div>
                    <IconButton
                        class="material-icons"
                        onclick={() => {
                            const current = $gameStore.settings.goSalary;
                            gameStore.updateSettings({
                                goSalary: current + 500,
                            });
                        }}>add</IconButton
                    >
                </div>
            </div>
        </div>
    </div>

    <div class="actions">
        <Button
            onclick={handleStartClick}
            variant="raised"
            style="padding: 1.5rem 3rem; font-size: 1.2rem; background-color: #6200ee;"
        >
            <Label>{t.startNewGame}</Label>
        </Button>
    </div>

    <!-- Confirmation Dialog -->
    <Dialog bind:open={showConfirmDialog}>
        <Title>{t.overwriteTitle}</Title>
        <Content>
            {t.overwriteMsg}
        </Content>
        <Actions>
            <Button onclick={() => (showConfirmDialog = false)}>
                <Label>{t.cancel}</Label>
            </Button>
            <Button
                onclick={confirmStart}
                variant="raised"
                style="background-color: #f44336;"
            >
                <Label>{t.startNewGame}</Label>
            </Button>
        </Actions>
    </Dialog>
</div>

<style>
    .setup-container {
        width: 95%;
        max-width: 800px;
        margin: auto; /* Vertical and horizontal centering in flex parent */
        padding: 4rem 1rem 2rem;
        text-align: center;
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-height: calc(100vh - 4rem);
        position: relative;
    }

    .top-bar {
        position: absolute;
        top: 1rem;
        right: 1rem;
        display: flex;
        gap: 0.5rem;
        align-items: center;
        z-index: 100;
    }

    .lang-selector {
        display: flex;
        align-items: center;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 20px;
        padding-right: 12px;
    }

    .lang-label {
        font-size: 0.8rem;
        font-weight: bold;
        color: rgba(255, 255, 255, 0.7);
    }

    .controls {
        margin: 1.5rem 0;
        display: flex;
        justify-content: center;
    }

    .player-count-row {
        display: flex;
        align-items: center;
        gap: 2rem;
        background-color: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(8px);
        padding: 0.25rem 1rem 0.25rem 2rem;
        border-radius: 40px;
        min-width: 320px;
        justify-content: space-between;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .count-selector {
        display: flex;
        align-items: center;
        gap: 0.25rem;
    }

    .player-count-row .label {
        font-size: 1.1rem;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.9);
    }

    .compact-number-input {
        background: transparent;
        border: none;
        color: white;
        font-size: 1.5rem;
        font-weight: bold;
        width: 40px;
        text-align: center;
        outline: none;
        appearance: none;
        -moz-appearance: textfield;
        -webkit-appearance: none;
    }

    .compact-number-input::-webkit-outer-spin-button,
    .compact-number-input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    :global(.count-selector .mdc-icon-button) {
        color: rgba(255, 255, 255, 0.7) !important;
        width: 40px !important;
        height: 40px !important;
        padding: 8px !important;
    }

    :global(.count-selector .mdc-icon-button:hover:not(:disabled)) {
        color: white !important;
        background-color: rgba(255, 255, 255, 0.1) !important;
    }

    :global(.count-selector .mdc-icon-button:disabled) {
        color: rgba(255, 255, 255, 0.2) !important;
    }

    .player-grid {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        margin: 2rem 0;
    }

    .player-setup-card {
        background-color: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        padding: 0.75rem 1rem;
        transition: all 0.2s;
        color: white;
    }

    .player-setup-card:focus-within {
        filter: brightness(1.1);
        transform: translateY(-2px);
    }

    .player-row {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    /* Resume Section */
    .resume-section {
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(15px);
        border-radius: 16px;
        padding: 1.5rem;
        margin-bottom: 2rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .resume-info {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .info-row {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.6);
    }

    .saved-players {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        justify-content: center;
    }

    .saved-player-tag {
        background: rgba(255, 255, 255, 0.1);
        padding: 0.5rem 1rem;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        min-width: 100px;
        transition: transform 0.2s;
    }

    .p-name {
        font-weight: bold;
        font-size: 1rem;
    }

    .p-balance {
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.7);
    }

    :global(.resume-btn) {
        align-self: center;
        margin-top: 0.5rem !important;
        background-color: rgba(255, 255, 255, 0.05) !important;
        color: white !important;
    }

    /* Quick Settings */
    .quick-settings {
        margin: 1.5rem 0;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 16px;
    }

    .settings-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-top: 0.5rem;
    }

    .setting-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.25rem;
    }

    .setting-item .label {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.6);
    }

    .setting-controls {
        display: flex;
        align-items: center;
        gap: 0.25rem;
    }

    .input-with-prefix {
        display: flex;
        align-items: center;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        padding: 0 0.5rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
        transition: border-color 0.2s;
    }

    .input-with-prefix:focus-within {
        border-color: rgba(255, 255, 255, 0.3);
        background: rgba(255, 255, 255, 0.08);
    }

    .currency {
        font-size: 1.1rem;
        font-weight: bold;
        color: rgba(255, 255, 255, 0.5);
    }

    .compact-input {
        background: transparent;
        border: none;
        color: white;
        font-size: 1.1rem;
        font-weight: bold;
        width: 80px;
        padding: 0.5rem 0.25rem;
        text-align: left;
        outline: none;
        appearance: none;
        -moz-appearance: textfield;
        -webkit-appearance: none;
    }

    .compact-input::-webkit-outer-spin-button,
    .compact-input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    :global(.setting-controls .mdc-icon-button) {
        width: 32px !important;
        height: 32px !important;
        padding: 4px !important;
        color: rgba(255, 255, 255, 0.7) !important;
    }

    .color-circle-wrapper {
        position: relative;
        width: 32px;
        height: 32px;
        flex-shrink: 0;
    }

    .hidden-color-input {
        position: absolute;
        opacity: 0;
        width: 100%;
        height: 100%;
        cursor: pointer;
        z-index: 2;
    }

    .color-preview {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        z-index: 1;
    }

    .name-input-wrapper {
        flex-grow: 1;
    }

    .inline-name-input {
        background: transparent;
        border: none;
        color: white;
        font-size: 1.2rem;
        font-weight: 500;
        width: 100%;
        padding: 4px 0;
        outline: none;
        border-bottom: 1px solid transparent;
        transition: border-bottom 0.2s;
    }

    .inline-name-input:focus {
        border-bottom: 1px solid rgba(255, 255, 255, 0.5);
    }

    .actions {
        margin-top: 2rem;
        display: flex;
        justify-content: center;
        gap: 1rem;
        flex-wrap: wrap;
    }

    :global(.mdc-dialog .mdc-dialog__surface) {
        background-color: #1e1e1e !important;
        border-radius: 16px !important;
    }
    :global(.mdc-dialog .mdc-dialog__title),
    :global(.mdc-dialog .mdc-dialog__content) {
        color: white !important;
    }

    /* Mobile optimizations */
    @media (max-width: 480px) {
        .setup-container h1 {
            font-size: 2rem;
        }

        .player-row {
            gap: 0.75rem;
        }

        .inline-name-input {
            font-size: 1.1rem;
        }
    }
</style>
