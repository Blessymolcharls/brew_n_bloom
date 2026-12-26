/**
 * Brew & Bloom — Main Application Entrypoint (Phase 1)
 */

import { audioManager } from './audio.js';
import { MENU_ITEMS } from './config.js';
import { gameState } from './gameState.js';
import { UIRenderer } from './ui.js';

const ui = new UIRenderer();

function bindEvents() {
  // Main Menu buttons
  document.getElementById('btn-new-game')?.addEventListener('click', () => {
    audioManager.playSfx('chime');
    gameState.startNewGame();
    ui.showToast('Welcome to Brew & Bloom · Day 01');
  });

  document.getElementById('btn-menu-tutorial')?.addEventListener('click', () => {
    audioManager.playSfx('click');
    gameState.openModal('tutorial');
  });

  document.getElementById('btn-menu-settings')?.addEventListener('click', () => {
    audioManager.playSfx('click');
    gameState.openModal('settings');
  });

  // Sound toggles (Menu & Game HUD)
  document.getElementById('btn-menu-sound')?.addEventListener('click', () => {
    gameState.toggleSound();
    audioManager.playSfx('click');
  });

  document.getElementById('btn-hud-sound')?.addEventListener('click', () => {
    gameState.toggleSound();
    audioManager.playSfx('click');
  });

  // Pause & Mobile Objectives toggle
  document.getElementById('btn-pause')?.addEventListener('click', () => {
    audioManager.playSfx('click');
    gameState.togglePause();
  });

  document.getElementById('btn-objectives-toggle')?.addEventListener('click', () => {
    audioManager.playSfx('click');
    gameState.toggleMobileObjectives();
  });

  // Food Item Selection (event delegation)
  document.getElementById('kitchen-grid')?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-food-id]');
    if (!card) return;
    const itemId = card.dataset.foodId;
    const selected = gameState.selectFoodItem(itemId);
    ui.triggerFoodPop(itemId);
    audioManager.playSfx('select');

    if (selected) {
      const item = MENU_ITEMS.find((entry) => entry.id === selected);
      if (item) {
        ui.showToast(`Selected ${item.name} (${item.price} coins)`);
      }
    }
  });

  // Placeholder Customer Slots feedback (Phase 1 preview)
  document.getElementById('customer-slots')?.addEventListener('click', (event) => {
    const slotBtn = event.target.closest('[data-customer-slot]');
    if (!slotBtn) return;
    audioManager.playSfx('click');
    const selectedId = gameState.getState().selectedItemId;
    if (selectedId) {
      ui.showToast('Order serving logic arrives in Phase 2!');
    } else {
      ui.showToast('Pick an item from the kitchen below.');
    }
  });

  // Modal Close button & backdrop click
  document.getElementById('btn-modal-close')?.addEventListener('click', () => {
    audioManager.playSfx('click');
    gameState.closeModal();
  });

  document.getElementById('modal-backdrop')?.addEventListener('click', (event) => {
    if (event.target.id === 'modal-backdrop') {
      audioManager.playSfx('click');
      gameState.closeModal();
      return;
    }

    const settingBtn = event.target.closest('[data-setting-key]');
    if (settingBtn) {
      const key = settingBtn.dataset.settingKey;
      const current = Boolean(gameState.getState().settings[key]);
      gameState.updateSetting(key, !current);
      audioManager.playSfx('click');
      return;
    }

    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    handleModalAction(actionBtn.dataset.action);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    const state = gameState.getState();

    if (event.key === 'Escape') {
      if (state.activeModal) {
        audioManager.playSfx('click');
        gameState.closeModal();
      } else if (state.screen === 'game') {
        audioManager.playSfx('click');
        gameState.togglePause();
      }
      return;
    }

    if (state.activeModal || state.screen !== 'game') return;

    const index = Number(event.key) - 1;
    if (index >= 0 && index < MENU_ITEMS.length) {
      const item = MENU_ITEMS[index];
      gameState.selectFoodItem(item.id);
      ui.triggerFoodPop(item.id);
      audioManager.playSfx('select');
    } else if (event.key.toLowerCase() === 'm') {
      gameState.toggleSound();
      audioManager.playSfx('click');
    }
  });
}

/**
 * Route modal action buttons cleanly.
 * @param {string} action
 */
function handleModalAction(action) {
  audioManager.playSfx('click');
  switch (action) {
    case 'resume-game':
    case 'close-modal':
      gameState.closeModal();
      break;
    case 'open-tutorial':
      gameState.openModal('tutorial');
      break;
    case 'open-settings':
      gameState.openModal('settings');
      break;
    case 'open-summary':
      gameState.openModal('summary');
      break;
    case 'return-menu':
      gameState.setScreen('menu');
      break;
    case 'reset-data':
      gameState.resetAllSavedData();
      ui.showToast('Preferences reset to defaults');
      break;
    default:
      break;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  ui.initStaticContent();
  gameState.subscribe((state) => {
    audioManager.syncSettings(state.settings);
    ui.render(state);
  });
  bindEvents();
});
