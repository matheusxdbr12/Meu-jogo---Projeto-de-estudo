/**
 * SaveSystem - Sistema de save/load
 * Inicialmente usa localStorage, será adaptado para nuvem depois
 */

class SaveSystem {
  constructor(storageKey = "folclore_game_save") {
    this.storageKey = storageKey;
    this.useLocalStorage = typeof localStorage !== 'undefined';
  }

  save(gameState) {
    if (!this.useLocalStorage) {
      return { success: false, error: "localStorage não disponível" };
    }

    try {
      const saveData = {
        version: gameState.version || "0.1.0",
        timestamp: Date.now(),
        playerData: gameState.playerData,
        questData: gameState.questData,
        inventoryData: gameState.inventoryData
      };

      localStorage.setItem(this.storageKey, JSON.stringify(saveData));
      
      return {
        success: true,
        message: "Jogo salvo com sucesso!",
        savedAt: new Date(saveData.timestamp).toLocaleString()
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  load() {
    if (!this.useLocalStorage) {
      return { success: false, error: "localStorage não disponível" };
    }

    try {
      const saveData = localStorage.getItem(this.storageKey);
      
      if (!saveData) {
        return { success: false, error: "Nenhum save encontrado" };
      }

      const gameState = JSON.parse(saveData);
      
      return {
        success: true,
        gameState: gameState,
        loadedAt: new Date(gameState.timestamp).toLocaleString()
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  delete() {
    if (!this.useLocalStorage) {
      return { success: false, error: "localStorage não disponível" };
    }

    try {
      localStorage.removeItem(this.storageKey);
      return { success: true, message: "Save deletado" };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  listSaves() {
    if (!this.useLocalStorage) {
      return { success: false, error: "localStorage não disponível" };
    }

    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(this.storageKey));
      const saves = keys.map(key => {
        const data = JSON.parse(localStorage.getItem(key));
        return {
          key: key,
          timestamp: data.timestamp,
          version: data.version
        };
      });

      return { success: true, saves: saves };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SaveSystem;
}
