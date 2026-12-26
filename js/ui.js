/**
 * Brew & Bloom — UI Renderer & Reusable Component Templates
 */

import {
  END_OF_DAY_PREVIEW,
  GAME_CONFIG,
  MENU_ITEMS,
  TUTORIAL_STEPS,
} from './config.js';

const ITEM_BY_ID = new Map(MENU_ITEMS.map((item) => [item.id, item]));

export class UIRenderer {
  constructor() {
    this.toastTimer = null;
    this.el = {
      screenMenu: document.getElementById('screen-menu'),
      screenGame: document.getElementById('screen-game'),
      menuTitle: document.getElementById('menu-title'),
      menuSubtitle: document.getElementById('menu-subtitle'),
      menuVersion: document.getElementById('menu-version'),
      btnContinue: document.getElementById('btn-continue'),
      menuSoundBtn: document.getElementById('btn-menu-sound'),
      hudSoundBtn: document.getElementById('btn-hud-sound'),
      hudDay: document.getElementById('hud-day'),
      hudCoins: document.getElementById('hud-coins'),
      hudTime: document.getElementById('hud-time'),
      hudSatisfaction: document.getElementById('hud-satisfaction'),
      hudSatisfactionFill: document.getElementById('hud-satisfaction-fill'),
      customerSlots: document.getElementById('customer-slots'),
      objectivesCard: document.getElementById('objectives-card'),
      objectivesList: document.getElementById('objectives-list'),
      kitchenGrid: document.getElementById('kitchen-grid'),
      kitchenSelection: document.getElementById('kitchen-selection'),
      modalBackdrop: document.getElementById('modal-backdrop'),
      modalDialog: document.getElementById('modal-dialog'),
      modalTitle: document.getElementById('modal-title'),
      modalBody: document.getElementById('modal-body'),
      modalFooter: document.getElementById('modal-footer'),
      toast: document.getElementById('game-toast'),
    };
  }

  /**
   * Perform initial static rendering of menu text, food cards, customers, and objectives.
   */
  initStaticContent() {
    this.el.menuTitle.textContent = GAME_CONFIG.title;
    this.el.menuSubtitle.textContent = GAME_CONFIG.subtitle;
    this.el.menuVersion.textContent = GAME_CONFIG.version;
    this.renderKitchenItems(null);
  }

  /**
   * Synchronize entire UI with the latest state snapshot.
   * @param {object} state
   */
  render(state) {
    this.syncScreens(state.screen);
    this.syncBodyPreferences(state.settings);
    this.syncSoundButtons(state.settings.soundEnabled);
    this.syncContinueButton(state.hasSavedGame);
    this.renderHud(state.hud);
    this.renderCustomers(state.customers);
    this.renderObjectives(state.objectives, state.objectivesOpenMobile);
    this.syncSelectedFoodCard(state.selectedItemId);
    this.renderModal(state.activeModal, state);
  }

  syncScreens(screen) {
    const isMenu = screen === 'menu';
    this.el.screenMenu.classList.toggle('is-active', isMenu);
    this.el.screenGame.classList.toggle('is-active', !isMenu);
    this.el.screenMenu.setAttribute('aria-hidden', String(!isMenu));
    this.el.screenGame.setAttribute('aria-hidden', String(isMenu));
  }

  syncBodyPreferences(settings) {
    document.body.dataset.rain = String(Boolean(settings.rainEnabled));
    document.body.dataset.reducedMotion = String(Boolean(settings.reducedMotion));
  }

  syncSoundButtons(soundEnabled) {
    const iconPath = soundEnabled ? 'assets/ui/sound-on.svg' : 'assets/ui/sound-off.svg';
    const label = soundEnabled ? 'Sound: On' : 'Sound: Off';
    for (const btn of [this.el.menuSoundBtn, this.el.hudSoundBtn]) {
      if (!btn) continue;
      btn.setAttribute('aria-pressed', String(soundEnabled));
      btn.setAttribute('aria-label', label);
      const img = btn.querySelector('img');
      const text = btn.querySelector('[data-sound-label]');
      if (img) img.src = iconPath;
      if (text) text.textContent = soundEnabled ? 'Sound On' : 'Sound Off';
    }
  }

  syncContinueButton(hasSave) {
    const btn = this.el.btnContinue;
    if (!btn) return;
    btn.disabled = !hasSave;
    const hint = btn.querySelector('.menu-continue-hint');
    if (hint) {
      hint.textContent = hasSave ? 'Resume your café' : 'No saved café yet (Phase 2)';
    }
  }

  renderHud(hud) {
    this.el.hudDay.textContent = `Day ${String(hud.day).padStart(2, '0')}`;
    this.el.hudCoins.textContent = String(hud.coins);
    this.el.hudTime.textContent = hud.remainingTime;
    this.el.hudSatisfaction.textContent = `${hud.satisfaction.toFixed(1)} ★`;
    this.el.hudSatisfactionFill.style.width = `${hud.satisfactionPercent}%`;
  }

  renderCustomers(customers) {
    const html = customers
      .map((cust, index) => {
        const orderItem = ITEM_BY_ID.get(cust.orderId) || MENU_ITEMS[0];
        const patienceTier =
          cust.patience >= 65 ? 'high' : cust.patience >= 40 ? 'medium' : 'low';
        const bobClass =
          index === 1
            ? 'anim-idle-bob anim-idle-bob--slow'
            : index === 2
              ? 'anim-idle-bob anim-idle-bob--offset'
              : 'anim-idle-bob';

        return `
          <button
            type="button"
            class="customer-slot"
            data-customer-slot="${cust.slot}"
            aria-label="${cust.name} ordering ${orderItem.name}, patience ${cust.patience}%"
          >
            <div class="order-bubble anim-bubble-float">
              <img class="order-bubble__icon pixel-art" src="${orderItem.icon}" alt="${orderItem.name}" />
              <span class="order-bubble__label">${orderItem.name}</span>
            </div>
            <div class="patience-bar" role="progressbar" aria-valuenow="${cust.patience}" aria-valuemin="0" aria-valuemax="100" aria-label="${cust.name} patience">
              <div class="patience-bar__fill patience-bar__fill--${patienceTier}" style="width: ${cust.patience}%"></div>
            </div>
            <img class="customer-slot__sprite pixel-art ${bobClass}" src="${cust.sprite}" alt="${cust.name}" />
            <div class="customer-slot__shadow" aria-hidden="true"></div>
            <span class="customer-slot__name">${cust.name}</span>
          </button>
        `;
      })
      .join('');

    if (this.el.customerSlots.dataset.rendered !== 'true') {
      this.el.customerSlots.innerHTML = html;
      this.el.customerSlots.dataset.rendered = 'true';
    }
  }

  renderObjectives(objectives, isOpenMobile) {
    this.el.objectivesCard.classList.toggle('is-open-mobile', Boolean(isOpenMobile));
    this.el.objectivesList.innerHTML = objectives
      .map(
        (obj) => `
          <li class="objective-item ${obj.done ? 'is-done' : ''}">
            <span class="objective-item__check" aria-hidden="true">${obj.done ? '✓' : ''}</span>
            <span class="objective-item__text">${obj.text}</span>
          </li>
        `
      )
      .join('');
  }

  renderKitchenItems(selectedItemId) {
    this.el.kitchenGrid.innerHTML = MENU_ITEMS.map(
      (item) => `
        <button
          type="button"
          class="food-card ${selectedItemId === item.id ? 'is-selected' : ''}"
          data-food-id="${item.id}"
          aria-pressed="${selectedItemId === item.id}"
          aria-label="Select ${item.name}, ${item.price} coins (Key ${item.hotkey})"
        >
          <span class="food-card__hotkey" aria-hidden="true">${item.hotkey}</span>
          <span class="food-card__badge" aria-hidden="true">READY</span>
          <img class="food-card__icon pixel-art" src="${item.icon}" alt="" />
          <span class="food-card__meta">
            <span class="food-card__name">${item.name}</span>
            <span class="food-card__price">
              <img class="food-card__coin pixel-art" src="assets/ui/coin.svg" alt="" />
              ${item.price} coins
            </span>
          </span>
        </button>
      `
    ).join('');
  }

  syncSelectedFoodCard(selectedItemId) {
    const cards = this.el.kitchenGrid.querySelectorAll('.food-card');
    cards.forEach((card) => {
      const isSelected = card.dataset.foodId === selectedItemId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', String(isSelected));
    });

    if (!selectedItemId) {
      this.el.kitchenSelection.textContent = 'Select an item to prepare';
      return;
    }

    const item = ITEM_BY_ID.get(selectedItemId);
    if (item) {
      this.el.kitchenSelection.textContent = `Selected: ${item.name} (${item.price} coins)`;
    }
  }

  /**
   * Trigger a snappy click-pop animation on a food card.
   * @param {string} itemId
   */
  triggerFoodPop(itemId) {
    const card = this.el.kitchenGrid.querySelector(`[data-food-id="${itemId}"]`);
    if (!card) return;
    card.classList.remove('is-popping');
    void card.offsetWidth;
    card.classList.add('is-popping');
  }

  /**
   * Render one of the reusable modals ('pause' | 'settings' | 'tutorial' | 'summary').
   * @param {string|null} modalName
   * @param {object} state
   */
  renderModal(modalName, state) {
    if (!modalName) {
      this.el.modalBackdrop.classList.remove('is-open');
      this.el.modalBackdrop.setAttribute('aria-hidden', 'true');
      return;
    }

    const wasOpen = this.el.modalBackdrop.classList.contains('is-open');
    const prevType = this.el.modalBackdrop.dataset.modalType;

    this.el.modalBackdrop.classList.add('is-open');
    this.el.modalBackdrop.setAttribute('aria-hidden', 'false');
    this.el.modalBackdrop.dataset.modalType = modalName;
    this.el.modalDialog.classList.toggle(
      'modal-dialog--wide',
      modalName === 'tutorial' || modalName === 'summary'
    );

    if (modalName === 'pause') {
      this.el.modalTitle.innerHTML = `<img class="pixel-icon pixel-art" src="assets/ui/pause.svg" alt="" /> Game Paused`;
      this.el.modalBody.innerHTML = `
        <p>Take a warm breath — your café is safely waiting for you.</p>
        <div class="pause-actions">
          <button type="button" class="pixel-btn pixel-btn--primary" data-action="resume-game">Resume Café</button>
          <button type="button" class="pixel-btn pixel-btn--sage" data-action="open-tutorial">How to Play</button>
          <button type="button" class="pixel-btn" data-action="open-settings">Settings</button>
          <button type="button" class="pixel-btn" data-action="open-summary">Preview Day Summary</button>
          <button type="button" class="pixel-btn pixel-btn--rose" data-action="return-menu">Main Menu</button>
        </div>
      `;
      this.el.modalFooter.innerHTML = '';
    } else if (modalName === 'settings') {
      const s = state.settings;
      this.el.modalTitle.innerHTML = `<img class="pixel-icon pixel-art" src="assets/ui/settings.svg" alt="" /> Café Settings`;
      this.el.modalBody.innerHTML = `
        ${this.settingRowTemplate('soundEnabled', 'Master Sound', 'Enable or mute all game audio.', s.soundEnabled)}
        ${this.settingRowTemplate('sfxEnabled', 'Sound Effects', 'Gentle clicks, chimes and kitchen pops.', s.sfxEnabled)}
        ${this.settingRowTemplate('musicEnabled', 'Cozy Ambient Pad', 'Soft warm background chord loop.', s.musicEnabled)}
        ${this.settingRowTemplate('rainEnabled', 'Window Rain', 'Animated falling rain outside windows.', s.rainEnabled)}
        ${this.settingRowTemplate('reducedMotion', 'Reduced Motion', 'Minimize environmental & UI animations.', s.reducedMotion)}
      `;
      this.el.modalFooter.innerHTML = `
        <button type="button" class="pixel-btn pixel-btn--rose" data-action="reset-data">Reset Preferences</button>
        <button type="button" class="pixel-btn pixel-btn--primary" data-action="close-modal">Done</button>
      `;
    } else if (modalName === 'tutorial') {
      this.el.modalTitle.innerHTML = `<img class="pixel-icon pixel-art" src="assets/ui/book.svg" alt="" /> Café Journal — How to Play`;
      this.el.modalBody.innerHTML = `
        <div class="tutorial-steps">
          ${TUTORIAL_STEPS.map(
            (t) => `
              <article class="tutorial-card">
                <span class="tutorial-card__step">${t.step}</span>
                <h3 class="tutorial-card__title">${t.title}</h3>
                <p class="tutorial-card__text">${t.text}</p>
              </article>
            `
          ).join('')}
        </div>
      `;
      this.el.modalFooter.innerHTML = `
        <button type="button" class="pixel-btn pixel-btn--primary" data-action="close-modal">Got It!</button>
      `;
    } else if (modalName === 'summary') {
      const sum = END_OF_DAY_PREVIEW;
      this.el.modalTitle.innerHTML = `<img class="pixel-icon pixel-art" src="assets/ui/coin.svg" alt="" /> Day ${String(sum.day).padStart(2, '0')} Summary`;
      this.el.modalBody.innerHTML = `
        <div class="summary-grid">
          <div class="summary-tile">
            <div class="summary-tile__label">Orders Served</div>
            <div class="summary-tile__value">${sum.ordersServed}</div>
          </div>
          <div class="summary-tile">
            <div class="summary-tile__label">Coins Earned</div>
            <div class="summary-tile__value">${sum.coinsEarned}</div>
          </div>
          <div class="summary-tile">
            <div class="summary-tile__label">Satisfaction</div>
            <div class="summary-tile__value">${sum.satisfaction}</div>
          </div>
          <div class="summary-tile">
            <div class="summary-tile__label">Objectives</div>
            <div class="summary-tile__value">${sum.objectivesCleared}</div>
          </div>
        </div>
        <p class="summary-note">${sum.note}</p>
      `;
      this.el.modalFooter.innerHTML = `
        <button type="button" class="pixel-btn" data-action="return-menu">Main Menu</button>
        <button type="button" class="pixel-btn pixel-btn--primary" data-action="close-modal">Back to Café</button>
      `;
    }

    if (!wasOpen || prevType !== modalName) {
      const firstFocusable = this.el.modalDialog.querySelector('button');
      if (firstFocusable) firstFocusable.focus();
    }
  }

  settingRowTemplate(key, title, desc, enabled) {
    return `
      <div class="setting-row">
        <div>
          <div class="setting-row__title">${title}</div>
          <div class="setting-row__desc">${desc}</div>
        </div>
        <button
          type="button"
          class="pixel-btn toggle-btn"
          data-setting-key="${key}"
          aria-pressed="${enabled}"
        >
          ${enabled ? 'ON' : 'OFF'}
        </button>
      </div>
    `;
  }

  /**
   * Display a subtle temporary feedback message.
   * @param {string} message
   */
  showToast(message) {
    if (!this.el.toast) return;
    this.el.toast.textContent = message;
    this.el.toast.classList.add('is-visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.el.toast.classList.remove('is-visible');
    }, 2200);
  }
}
