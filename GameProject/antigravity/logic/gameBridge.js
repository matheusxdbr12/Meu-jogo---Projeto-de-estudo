/**
 * GameBridge - Interface entre lógica de jogo e motor
 * Facilita a migração entre Antigravity → Unity → Unreal
 */

class GameBridge {
  constructor() {
    this.engine = null; // Será preenchido por cada motor
    this.eventListeners = {};
  }

  /**
   * Eventos customizados - desacoplam lógica de renderização
   */
  on(eventName, callback) {
    if (!this.eventListeners[eventName]) {
      this.eventListeners[eventName] = [];
    }
    this.eventListeners[eventName].push(callback);
  }

  emit(eventName, data) {
    if (this.eventListeners[eventName]) {
      this.eventListeners[eventName].forEach(callback => callback(data));
    }
  }

  /**
   * Interface de renderização (implementada por cada motor)
   */
  renderPlayer(player) {
    // #ifdef ANTIGRAVITY
    // Antigravity._renderPlayer(player);
    // #endif
    
    // #ifdef UNITY
    // gameObject.GetComponent<Renderer>().enabled = true;
    // #endif
    
    console.log("Renderizando jogador:", player);
  }

  renderScene(biome) {
    console.log(`Carregando cena: ${biome}`);
    this.emit("scene_loaded", { biome: biome });
  }

  /**
   * Interface de entrada (implementada por cada motor)
   */
  inputHandler(input) {
    // Mapeia entrada do jogador (teclado, mouse, controller)
    switch (input.type) {
      case "move":
        this.emit("player_move", { x: input.x, y: input.y });
        break;
      case "attack":
        this.emit("player_attack", {});
        break;
      case "interact":
        this.emit("player_interact", { targetId: input.targetId });
        break;
    }
  }

  /**
   * Interface de áudio
   */
  playSound(soundId) {
    console.log(`Reproduzindo som: ${soundId}`);
    this.emit("sound_played", { soundId: soundId });
  }

  playMusic(musicId) {
    console.log(`Tocando música: ${musicId}`);
    this.emit("music_started", { musicId: musicId });
  }

  /**
   * Interface de dados (salvar/carregar)
   */
  saveGame(gameState) {
    console.log("Salvando jogo...");
    this.emit("game_saved", gameState);
  }

  loadGame(saveSlot) {
    console.log(`Carregando save ${saveSlot}...`);
    this.emit("game_loaded", { slot: saveSlot });
  }

  /**
   * Interface de UI (menus, diálogos)
   */
  showDialog(npcId, dialogKey) {
    console.log(`Mostrando diálogo do ${npcId}: ${dialogKey}`);
    this.emit("dialog_shown", { npcId: npcId, dialogKey: dialogKey });
  }

  showMenu(menuType) {
    console.log(`Abrindo menu: ${menuType}`);
    this.emit("menu_opened", { menuType: menuType });
  }

  showNotification(message) {
    console.log(`Notificação: ${message}`);
    this.emit("notification_shown", { message: message });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = GameBridge;
}
