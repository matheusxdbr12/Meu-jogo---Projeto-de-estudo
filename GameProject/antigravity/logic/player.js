/**
 * Player - Classe principal do jogador
 * Independente de motor: funciona tanto em Antigravity quanto em Unity/Unreal
 */

class Player {
  constructor(name, biome = "Amazônia") {
    this.name = name;
    this.biome = biome;
    this.level = 1;
    this.xp = 0;
    this.health = 100;
    this.maxHealth = 100;
    this.inventory = [];
    this.position = { x: 0, y: 0 };
  }

  move(x, y) {
    // #ifdef ANTIGRAVITY
    // Emitir evento de movimento
    // #endif
    this.position = { x, y };
    return { success: true, newPosition: this.position };
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
    return { success: true, newHealth: this.health };
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
    return { success: true, newHealth: this.health };
  }

  addXp(amount) {
    this.xp += amount;
    // Verificar level up (100 XP por nível)
    const newLevel = Math.floor(this.xp / 100) + 1;
    if (newLevel > this.level) {
      this.level = newLevel;
      this.maxHealth += 20;
      this.health = this.maxHealth;
      return { success: true, leveledUp: true, newLevel: this.level };
    }
    return { success: true, leveledUp: false };
  }

  addItem(itemId) {
    this.inventory.push(itemId);
    return { success: true, inventorySize: this.inventory.length };
  }

  removeItem(itemId) {
    const index = this.inventory.indexOf(itemId);
    if (index > -1) {
      this.inventory.splice(index, 1);
      return { success: true };
    }
    return { success: false, error: "Item não encontrado" };
  }

  serialize() {
    return JSON.stringify({
      name: this.name,
      level: this.level,
      xp: this.xp,
      health: this.health,
      maxHealth: this.maxHealth,
      biome: this.biome,
      position: this.position,
      inventory: this.inventory
    });
  }

  static deserialize(json) {
    const data = JSON.parse(json);
    const player = new Player(data.name, data.biome);
    player.level = data.level;
    player.xp = data.xp;
    player.health = data.health;
    player.maxHealth = data.maxHealth;
    player.position = data.position;
    player.inventory = data.inventory;
    return player;
  }
}

// Exportar para Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Player;
}
