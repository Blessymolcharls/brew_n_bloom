/**
 * Brew & Bloom — Observable Game State Store (Phase 1)
 * Keeps application state strictly decoupled from DOM rendering.
 */

import {
  PLACEHOLDER_CUSTOMERS,
  PLACEHOLDER_HUD,
  PLACEHOLDER_OBJECTIVES,
} from './config.js';
import {
  clearAllData,
  DEFAULT_SETTINGS,
  hasSavedGame,
  loadSettings,
  saveSettings,
} from './storage.js';

class GameStateStore {
  constructor() {
    this.listeners = new Set();
    this.state = {
      screen: 'menu', // 'menu' | 'game'
      isPaused: false,
      activeModal: null, // null | 'pause' | 'settings' | 'tutorial' | 'summary'
      selectedItemId: null,
      objectivesOpenMobile: false,
      hasSavedGame: hasSavedGame(),
      settings: loadSettings(),
      hud: { ...PLACEHOLDER_HUD },
      customers: PLACEHOLDER_CUSTOMERS.map((c) => ({ ...c })),
      objectives: PLACEHOLDER_OBJECTIVES.map((o) => ({ ...o })),
    };
  }

  /**
   * Subscribe to state changes.
   * @param {(state: object) => void} listener
   * @returns {() => void} Unsubscribe callback
   */
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  /**
   * Read-only snapshot accessor.
   */
  getState() {
    return this.state;
  }

  /**
   * Commit state patch and notify subscribers.
   * @param {object} patch
   */
  setState(patch) {
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  /**
   * Switch between 'menu' and 'game' screens.
   * @param {'menu'|'game'} screen
   */
  setScreen(screen) {
    this.setState({
      screen,
      isPaused: false,
      activeModal: null,
      objectivesOpenMobile: false,
    });
  }

  /**
   * Start a fresh Phase 1 café session.
   */
  startNewGame() {
    this.setState({
      screen: 'game',
      isPaused: false,
      activeModal: null,
      selectedItemId: null,
      objectivesOpenMobile: false,
      hud: { ...PLACEHOLDER_HUD },
    });
  }

  /**
   * Select or toggle a food item in the Kitchen bar.
   * @param {string} itemId
   */
  selectFoodItem(itemId) {
    const nextId = this.state.selectedItemId === itemId ? null : itemId;
    this.setState({ selectedItemId: nextId });
    return nextId;
  }

  /**
   * Open a modal dialog ('pause' | 'settings' | 'tutorial' | 'summary').
   * @param {'pause'|'settings'|'tutorial'|'summary'} modalName
   */
  openModal(modalName) {
    this.setState({
      activeModal: modalName,
      isPaused: modalName === 'pause' || this.state.screen === 'game',
    });
  }

  /**
   * Close any open modal; unpause if returning directly to the game.
   */
  closeModal() {
    this.setState({
      activeModal: null,
      isPaused: false,
    });
  }

  /**
   * Toggle Pause Menu while on the game screen.
   */
  togglePause() {
    if (this.state.screen !== 'game') return;
    if (this.state.activeModal === 'pause') {
      this.closeModal();
    } else if (!this.state.activeModal) {
      this.openModal('pause');
    } else {
      this.openModal('pause');
    }
  }

  /**
   * Toggle master sound state and persist settings.
   */
  toggleSound() {
    this.updateSetting('soundEnabled', !this.state.settings.soundEnabled);
  }

  /**
   * Update a single boolean setting and save to localStorage.
   * @param {keyof typeof DEFAULT_SETTINGS} key
   * @param {boolean} value
   */
  updateSetting(key, value) {
    const nextSettings = {
      ...this.state.settings,
      [key]: Boolean(value),
    };
    saveSettings(nextSettings);
    this.setState({ settings: nextSettings });
  }

  /**
   * Reset all saved preferences and game save slots.
   */
  resetAllSavedData() {
    clearAllData();
    this.setState({
      hasSavedGame: false,
      settings: { ...DEFAULT_SETTINGS },
    });
  }

  /**
   * Toggle mobile daily objectives popover.
   */
  toggleMobileObjectives() {
    this.setState({
      objectivesOpenMobile: !this.state.objectivesOpenMobile,
    });
  }
}

export const gameState = new GameStateStore();
