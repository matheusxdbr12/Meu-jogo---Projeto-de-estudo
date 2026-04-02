/**
 * Combat - Sistema de combate básico
 * Independente de motor
 */

class Combat {
  constructor(player, enemy) {
    this.player = player;
    this.enemy = enemy;
    this.round = 0;
    this.log = [];
  }

  calculateDamage(attacker, defender) {
    // Dano base: 10-20
    const baseDamage = Math.floor(Math.random() * 10) + 10;
    // Modificadores de ataque/defesa
    const attackBonus = attacker.stats?.damage || 0;
    const defenseBonus = defender.stats?.defense || 0;
    
    const finalDamage = Math.max(1, baseDamage + attackBonus - defenseBonus);
    return finalDamage;
  }

  playerAttack() {
    const damage = this.calculateDamage(this.player, this.enemy);
    this.enemy.takeDamage(damage);
    
    const message = `Jogador atacou ${this.enemy.name} causando ${damage} de dano!`;
    this.log.push(message);
    
    return {
      success: true,
      damage: damage,
      enemyHealth: this.enemy.health,
      message: message
    };
  }

  enemyAttack() {
    const damage = this.calculateDamage(this.enemy, this.player);
    this.player.takeDamage(damage);
    
    const message = `${this.enemy.name} atacou o jogador causando ${damage} de dano!`;
    this.log.push(message);
    
    return {
      success: true,
      damage: damage,
      playerHealth: this.player.health,
      message: message
    };
  }

  executeRound(playerAction = "attack") {
    this.round++;
    
    if (playerAction === "attack") {
      const playerResult = this.playerAttack();
      
      if (this.enemy.health <= 0) {
        return {
          success: true,
          roundEnd: true,
          winner: "player",
          playerResult: playerResult,
          log: this.log
        };
      }
      
      const enemyResult = this.enemyAttack();
      
      if (this.player.health <= 0) {
        return {
          success: true,
          roundEnd: true,
          winner: "enemy",
          enemyResult: enemyResult,
          log: this.log
        };
      }
    }
    
    return {
      success: true,
      roundEnd: false,
      round: this.round,
      playerHealth: this.player.health,
      enemyHealth: this.enemy.health,
      log: this.log
    };
  }

  getStatus() {
    return {
      round: this.round,
      playerHealth: this.player.health,
      enemyHealth: this.enemy.health,
      isActive: this.player.health > 0 && this.enemy.health > 0
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Combat;
}
