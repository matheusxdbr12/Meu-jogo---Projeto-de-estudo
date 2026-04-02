/**
 * ReputationSystem - Sistema de reputação com facções do folclore
 * Independente de motor
 */

class ReputationSystem {
  constructor() {
    this.factions = {
      floresta: { name: "Protetor da Floresta", reputation: 0, maxReputation: 1000 },
      agua: { name: "Guardião das Águas", reputation: 0, maxReputation: 1000 },
      noites: { name: "Criatura das Noites", reputation: 0, maxReputation: 1000 },
      caatinga: { name: "Espírito do Sertão", reputation: 0, maxReputation: 1000 }
    };

    this.reputationRequests = [
      { level: 1, reputation: 0, title: "Desconhecido" },
      { level: 2, reputation: 100, title: "Visitante" },
      { level: 3, reputation: 250, title: "Amigo" },
      { level: 4, reputation: 500, title: "Herói" },
      { level: 5, reputation: 750, title: "Lenda" }
    ];
  }

  addReputation(faction, amount) {
    if (!this.factions[faction]) {
      return { success: false, error: "Facção não encontrada" };
    }

    const previousReputation = this.factions[faction].reputation;
    const newReputation = Math.min(
      this.factions[faction].reputation + amount,
      this.factions[faction].maxReputation
    );

    const change = newReputation - previousReputation;
    this.factions[faction].reputation = newReputation;

    const previousRank = this.getRank(faction, previousReputation);
    const newRank = this.getRank(faction, newReputation);
    const rankedUp = newRank.level > previousRank.level;

    return {
      success: true,
      faction: faction,
      factionName: this.factions[faction].name,
      change: change,
      newReputation: newReputation,
      maxReputation: this.factions[faction].maxReputation,
      progress: (newReputation / this.factions[faction].maxReputation) * 100,
      currentRank: newRank,
      rankedUp: rankedUp,
      message: rankedUp 
        ? `Você subiu para ${newRank.title} com ${this.factions[faction].name}!`
        : `Reputação em ${this.factions[faction].name}: +${change}`
    };
  }

  removeReputation(faction, amount) {
    return this.addReputation(faction, -amount);
  }

  getRank(faction, reputation = null) {
    const rep = reputation !== null ? reputation : this.factions[faction].reputation;
    
    let currentRank = this.reputationRequests[0];
    for (let i = this.reputationRequests.length - 1; i >= 0; i--) {
      if (rep >= this.reputationRequests[i].reputation) {
        currentRank = this.reputationRequests[i];
        break;
      }
    }
    
    return currentRank;
  }

  getAllReputation() {
    const results = {};
    for (const [key, faction] of Object.entries(this.factions)) {
      results[key] = {
        name: faction.name,
        reputation: faction.reputation,
        maxReputation: faction.maxReputation,
        progress: (faction.reputation / faction.maxReputation) * 100,
        rank: this.getRank(key)
      };
    }
    return results;
  }

  getReputation(faction) {
    const f = this.factions[faction];
    if (!f) {
      return { success: false, error: "Facção não encontrada" };
    }

    return {
      success: true,
      faction: faction,
      name: f.name,
      reputation: f.reputation,
      maxReputation: f.maxReputation,
      progress: (f.reputation / f.maxReputation) * 100,
      rank: this.getRank(faction)
    };
  }

  canAccessContent(faction, requiredReputation) {
    if (!this.factions[faction]) {
      return { success: false, error: "Facção não encontrada" };
    }

    const hasAccess = this.factions[faction].reputation >= requiredReputation;
    const currentReputation = this.factions[faction].reputation;
    const neededReputation = requiredReputation - currentReputation;

    return {
      success: true,
      hasAccess: hasAccess,
      currentReputation: currentReputation,
      requiredReputation: requiredReputation,
      neededReputation: neededReputation,
      message: hasAccess
        ? "Você tem acesso a este conteúdo!"
        : `Você precisa de ${neededReputation} mais pontos de reputação`
    };
  }

  getReputationModifier(faction) {
    /**
     * Retorna um modificador para recompensas baseado na reputação
     * Quanto mais reputação, mais recompensas
     */
    const rep = this.factions[faction].reputation;
    const maxRep = this.factions[faction].maxReputation;
    const percentual = rep / maxRep;

    return {
      xpMultiplier: 1 + (percentual * 0.5), // 1x a 1.5x
      goldMultiplier: 1 + (percentual * 0.3), // 1x a 1.3x
      itemDropChance: percentual * 0.3 // 0% a 30%
    };
  }

  serialize() {
    return JSON.stringify(this.factions);
  }

  static deserialize(json) {
    const system = new ReputationSystem();
    system.factions = JSON.parse(json);
    return system;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReputationSystem;
}
