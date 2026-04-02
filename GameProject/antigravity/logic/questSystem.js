/**
 * QuestSystem - Sistema de missões
 * Independente de motor
 */

class QuestSystem {
  constructor() {
    this.activeQuests = {};
    this.completedQuests = [];
    this.questLibrary = {};
  }

  registerQuestTemplate(questData) {
    /**
     * Registra um template de quest (carregado de JSON)
     * questData deve ter: id, title, biome, steps, rewards
     */
    this.questLibrary[questData.id] = questData;
  }

  startQuest(questId) {
    if (!this.questLibrary[questId]) {
      return { success: false, error: "Quest não encontrada" };
    }

    if (this.activeQuests[questId]) {
      return { success: false, error: "Quest já ativa" };
    }

    const questTemplate = this.questLibrary[questId];
    const quest = {
      id: questId,
      title: questTemplate.title,
      biome: questTemplate.biome,
      steps: questTemplate.steps.map((step, index) => ({
        ...step,
        index: index,
        completed: false,
        progress: 0
      })),
      rewards: questTemplate.rewards,
      startedAt: Date.now(),
      completedAt: null
    };

    this.activeQuests[questId] = quest;
    return { success: true, quest: quest };
  }

  completeStep(questId, stepIndex, amount = 1) {
    const quest = this.activeQuests[questId];
    if (!quest) {
      return { success: false, error: "Quest não ativa" };
    }

    const step = quest.steps[stepIndex];
    if (!step) {
      return { success: false, error: "Step não encontrado" };
    }

    step.progress = Math.min((step.progress || 0) + amount, step.amount);
    
    if (step.progress >= step.amount) {
      step.completed = true;
      
      // Verificar se a quest está completa
      const allStepsCompleted = quest.steps.every(s => s.completed);
      if (allStepsCompleted) {
        return this.completeQuest(questId);
      }
    }

    return {
      success: true,
      stepProgress: step.progress,
      stepAmount: step.amount,
      stepCompleted: step.completed
    };
  }

  completeQuest(questId) {
    const quest = this.activeQuests[questId];
    if (!quest) {
      return { success: false, error: "Quest não ativa" };
    }

    quest.completedAt = Date.now();
    this.completedQuests.push(questId);
    delete this.activeQuests[questId];

    return {
      success: true,
      questCompleted: true,
      rewards: quest.rewards,
      message: `${quest.title} completa! Você ganhou ${quest.rewards.xp} XP e ${quest.rewards.item}!`
    };
  }

  getActiveQuests() {
    return Object.values(this.activeQuests);
  }

  getQuestProgress(questId) {
    const quest = this.activeQuests[questId];
    if (!quest) {
      return { success: false, error: "Quest não ativa" };
    }

    const completedSteps = quest.steps.filter(s => s.completed).length;
    const totalSteps = quest.steps.length;

    return {
      success: true,
      questId: questId,
      title: quest.title,
      completedSteps: completedSteps,
      totalSteps: totalSteps,
      progress: completedSteps / totalSteps,
      steps: quest.steps
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = QuestSystem;
}
