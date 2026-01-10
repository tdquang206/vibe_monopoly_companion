<script lang="ts">
  import SetupScreen from "./screens/SetupScreen.svelte";
  import DashboardScreen from "./screens/DashboardScreen.svelte";
  import { gameStore } from "./stores/gameStore";
</script>

<main>
  {#if $gameStore.isGameActive}
    <DashboardScreen />
  {:else}
    <SetupScreen />
  {/if}
</main>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    background: radial-gradient(circle at top right, #1e1e2e, #121212);
    color: #ffffff;
    font-family: "Roboto", sans-serif;
    font-size: 18px;
    overflow-x: hidden;
    overflow-y: auto;
    /* Touch-friendly scrolling */
    -webkit-overflow-scrolling: touch;
    /* Prevent text size adjustment on orientation change */
    -webkit-text-size-adjust: 100%;
    -moz-text-size-adjust: 100%;
    -ms-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  :global(*) {
    /* Better touch scrolling on all elements */
    -webkit-overflow-scrolling: touch;
    box-sizing: border-box;
  }

  :global(html) {
    /* Prevent pull-to-refresh on mobile */
    overscroll-behavior-y: contain;
    overflow-x: hidden;
  }

  main {
    width: 100%;
    margin: 0;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }

  /* Comprehensive Dark Mode Overrides */
  :global(main),
  :global(.mdc-typography) {
    color: white !important;
  }

  /* Focused State (Force light purple instead of dark blue focus) */
  :global(
      .mdc-text-field--focused:not(.mdc-text-field--disabled)
        .mdc-floating-label
    ),
  :global(.mdc-select--focused:not(.mdc-select--disabled) .mdc-floating-label) {
    color: #bb86fc !important;
  }

  :global(
      .mdc-text-field--focused:not(.mdc-text-field--disabled)
        .mdc-line-ripple::after
    ),
  :global(
      .mdc-select--focused:not(.mdc-select--disabled) .mdc-line-ripple::after
    ) {
    border-bottom-color: #bb86fc !important;
  }

  /* Textfields and Selects */
  :global(
      .mdc-text-field:not(.mdc-text-field--disabled) .mdc-text-field__input
    ),
  :global(.mdc-text-field:not(.mdc-text-field--disabled) .mdc-floating-label),
  :global(.mdc-select:not(.mdc-select--disabled) .mdc-select__selected-text),
  :global(.mdc-select:not(.mdc-select--disabled) .mdc-floating-label) {
    color: white !important;
  }

  :global(
      .mdc-text-field:not(.mdc-text-field--disabled) .mdc-line-ripple::before
    ),
  :global(.mdc-select:not(.mdc-select--disabled) .mdc-line-ripple::before) {
    border-bottom-color: rgba(255, 255, 255, 0.4) !important;
  }

  /* Lists and Menus */
  :global(.mdc-list-item),
  :global(.mdc-deprecated-list-item),
  :global(.mdc-list-item__primary-text),
  :global(.mdc-deprecated-list-item__primary-text),
  :global(.mdc-list-item__text) {
    color: white !important;
    justify-content: flex-start !important;
    text-align: left !important;
  }

  :global(.mdc-list-item),
  :global(.mdc-deprecated-list-item) {
    height: auto !important;
    min-height: 48px !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
  }

  :global(.mdc-list-item:last-child),
  :global(.mdc-deprecated-list-item:last-child) {
    border-bottom: none !important;
  }

  :global(.mdc-list-item__secondary-text),
  :global(.mdc-deprecated-list-item__secondary-text) {
    color: rgba(255, 255, 255, 0.7) !important;
  }

  :global(.mdc-list-item--selected),
  :global(.mdc-list-item--selected .mdc-list-item__primary-text) {
    color: #bb86fc !important;
  }

  :global(.material-icons) {
    font-family: "Material Icons" !important;
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    -webkit-font-feature-settings: "liga";
    font-feature-settings: "liga";
    -webkit-font-smoothing: antialiased;
    color: white;
  }

  :global(.mdc-menu-surface) {
    background-color: #1e1e1e !important;
    color: white !important;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5) !important;
  }

  /* Checkboxes and Form Fields */
  :global(.mdc-form-field) {
    color: white !important;
  }

  :global(
      .mdc-checkbox:not(.mdc-checkbox--disabled)
        .mdc-checkbox__native-control:enabled
        ~ .mdc-checkbox__background
    ) {
    border-color: rgba(255, 255, 255, 0.7) !important;
  }

  :global(
      .mdc-checkbox
        .mdc-checkbox__native-control:checked
        ~ .mdc-checkbox__background
    ) {
    background-color: #bb86fc !important;
    border-color: #bb86fc !important;
  }
  :global(button, a) {
    -webkit-tap-highlight-color: rgba(255, 255, 255, 0.1);
  }

  /* Ensure dialogs are mobile-friendly */
  :global(.mdc-dialog__surface) {
    background-color: #1e1e1e !important;
    max-width: calc(100vw - 32px) !important;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  :global(.mdc-dialog__title) {
    color: white !important;
    font-weight: bold !important;
  }

  :global(.mdc-dialog__content) {
    color: rgba(255, 255, 255, 0.9) !important;
  }

  :global(.mdc-dialog__actions button) {
    color: white !important;
  }

  /* Global Fix for button label and secondary text */
  :global(.mdc-button .mdc-button__label) {
    color: inherit !important;
  }

  :global(.mdc-list-item__secondary-text),
  :global(.mdc-deprecated-list-item__secondary-text) {
    color: rgba(255, 255, 255, 0.7) !important;
  }

  @media (max-width: 768px) {
    :global(.mdc-dialog__surface) {
      max-width: calc(100vw - 16px) !important;
      margin: 8px;
    }
  }
</style>
