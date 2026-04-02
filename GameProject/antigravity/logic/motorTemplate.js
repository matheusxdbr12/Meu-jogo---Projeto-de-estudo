/**
 * TemplateMotor - Exemplo de como integrar em qualquer motor
 * Use este arquivo como base para Unity, Unreal, ou outro engine
 */

class MotorAdapter {
  constructor() {
    // Estado compartilhado
    this.player = null;
    this.questSystem = null;
    this.repSystem = null;
    this.saveSystem = null;
    this.gameBridge = null;

    // Estado específico do motor
    this.motorSpecificData = {};
  }

  /**
   * PASSO 1: Inicializar o jogo
   * Execute isto quando o motor carregar
   */
  inicializarJogo() {
    // Carregar sistemas core (independentes de motor)
    this.player = new Player("Aventureiro", "Amazônia");
    this.questSystem = new QuestSystem();
    this.repSystem = new ReputationSystem();
    this.saveSystem = new SaveSystem();
    this.gameBridge = new GameBridge();

    // Conectar listeners
    this._setupEventListeners();

    console.log("✅ Jogo inicializado!");
  }

  /**
   * PASSO 2: Configurar listeners de eventos
   * O GameBridge emite eventos que O MOTOR implementa
   */
  _setupEventListeners() {
    this.gameBridge.on("scene_loaded", (data) => {
      this._renderScene(data.biome);
    });

    this.gameBridge.on("player_move", (data) => {
      this._handlePlayerMove(data.x, data.y);
    });

    this.gameBridge.on("player_attack", () => {
      this._handlePlayerAttack();
    });

    this.gameBridge.on("dialog_shown", (data) => {
      this._showDialogUI(data.npcId, data.dialogKey);
    });

    this.gameBridge.on("sound_played", (data) => {
      this._playSoundEffect(data.soundId);
    });

    this.gameBridge.on("game_saved", (data) => {
      this._onGameSaved(data);
    });
  }

  /**
   * PASSO 3: Implementar métodos específicos do MOTOR
   * Estes são chamados pelo GameBridge
   */

  _renderScene(biome) {
    /**
     * Motor específico:
     * 
     * ❌ NÃO FAÇA: this.player.render()
     *    (A lógica não sabe renderizar)
     * 
     * ✅ FAÇA: Chamar seu sistema de renderização
     *    - Unity: Instancia prefabs, carrega assets
     *    - Unreal: Spawna atores, carrega blueprints
     *    - Web: Atualiza canvas/DOM
     */
    console.log(`[MOTOR] Renderizando bioma: ${biome}`);
    // TODO: Implementar renderização específica do motor
  }

  _handlePlayerMove(x, y) {
    /**
     * 1. Lógica pura (motor-independente)
     *    Já feita em Player.js!
     */
    const result = this.player.move(x, y);

    /**
     * 2. Renderização específica do motor
     *    Você implementa aqui
     */
    console.log(`[MOTOR] Jogador moveu para (${x}, ${y})`);
    // TODO: Atualizar sprite/modelo do jogador
    // TODO: Animar movimento
    // TODO: Atualizar câmera
  }

  _handlePlayerAttack() {
    console.log(`[MOTOR] Player atacando...`);
    // TODO: Iniciar animação de ataque
    // TODO: Efeito de partícula
    // TODO: Som
  }

  _showDialogUI(npcId, dialogKey) {
    console.log(`[MOTOR] Mostrando diálogo: ${npcId} - ${dialogKey}`);
    // TODO: Abrir caixa de diálogo UI
    // TODO: Animar entrada
    // TODO: Processar escolhas
  }

  _playSoundEffect(soundId) {
    console.log(`[MOTOR] Tocando som: ${soundId}`);
    // TODO: Chamar sistema de áudio
  }

  _onGameSaved(data) {
    console.log(`[MOTOR] Jogo salvo!`);
    // TODO: Mostrar notificação "Jogo Salvo"
    // TODO: Atualizar UI de save
  }

  /**
   * PASSO 4: Métodos principais do motor
   */

  atualizarUI() {
    /**
     * Sincronizar UI com estado do jogo
     * Chamado a cada frame ou quando estado muda
     */
    const playerData = {
      name: this.player.name,
      level: this.player.level,
      xp: this.player.xp,
      health: this.player.health,
      maxHealth: this.player.maxHealth,
      biome: this.player.biome,
      inventory: this.player.inventory
    };

    const repData = this.repSystem.getAllReputation();
    const questsData = this.questSystem.getActiveQuests();

    console.log("[MOTOR] Atualizando UI", { playerData, repData, questsData });
    // TODO: Atualizar elementos UI da engine
  }

  executarRodada() {
    /**
     * Lógica principal do jogo (Game Loop)
     */
    // Processar input
    // Atualizar lógica
    // Renderizar
  }

  procesarInput(input) {
    /**
     * Converter input do motor para eventos do jogo
     * 
     * Motor pode vir com diferentes APIs:
     * - Web: DOM events
     * - Unity: GetKeyDown()
     * - Unreal: PlayerInput
     */
    this.gameBridge.inputHandler({
      type: input.type,      // "move", "attack", "interact"
      x: input.x,            // Posição ou direção
      y: input.y,
      targetId: input.target // NPC/item alvo
    });
  }

  salvarJogo() {
    const gameData = {
      version: "0.1.0",
      playerData: this.player.serialize(),
      questData: this.questSystem.getActiveQuests(),
      reputationData: this.repSystem.serialize(),
      inventoryData: this.player.inventory,
      motorSpecificData: this.motorSpecificData  // Dados do motor
    };

    this.saveSystem.save(gameData);
  }

  carregarJogo() {
    const result = this.saveSystem.load();
    if (result.success) {
      const gameState = result.gameState;
      
      this.player = Player.deserialize(gameState.playerData);
      this.repSystem = ReputationSystem.deserialize(gameState.reputationData);
      // TODO: Restaurar quests, inventário, etc
      
      console.log("✅ Jogo carregado!");
      this.atualizarUI();
    }
  }
}


/**
 * EXEMPLO: Implementação para UNITY
 * ==================================
 */
class UnityMotorAdapter extends MotorAdapter {
  constructor() {
    super();
    this.uiManager = null;        // Referência ao UIManager do Unity
    this.audioManager = null;     // Referência ao AudioManager
    this.animator = null;         // Animator do player
  }

  _renderScene(biome) {
    // Unity: LoadScene + posicionar câmera
    // UnityEngine.SceneManagement.SceneManager.LoadScene(biome);
  }

  _handlePlayerMove(x, y) {
    // Unity: Usar NavMeshAgent ou Rigidbody
    // this.playerRigidbody.velocity = new Vector3(x, 0, y);
  }

  _playSoundEffect(soundId) {
    // Unity: AudioSource.PlayClipAtPoint
    // this.audioManager.PlaySFX(soundId);
  }

  _showDialogUI(npcId, dialogKey) {
    // Unity: Ativar Canvas + carregar texto
    // this.uiManager.ShowDialog(npcId, dialogKey);
  }

  atualizarUI() {
    super.atualizarUI();
    // Unity: Atualizar Image components, Text, HealthBar, etc
    // this.uiManager.SetPlayerLevel(this.player.level);
    // this.uiManager.SetHealthBar(this.player.health, this.player.maxHealth);
  }
}


/**
 * EXEMPLO: Implementação para UNREAL
 * ===================================
 */
class UnrealMotorAdapter extends MotorAdapter {
  constructor() {
    super();
    this.playerPawn = null;       // Referência ao APawn do player
    this.uiHud = null;            // Referência ao HUD
    this.audioComponent = null;   // AudioComponent
  }

  _renderScene(biome) {
    // Unreal: GetWorld()->ServerTravel(biome);
  }

  _handlePlayerMove(x, y) {
    // Unreal: AddMovementInput ou SetActorLocation
    // this.playerPawn.AddMovementInput(FVector(x, y, 0), 1.0f);
  }

  _playSoundEffect(soundId) {
    // Unreal: UGameplayStatics::PlaySound2D
  }

  _showDialogUI(npcId, dialogKey) {
    // Unreal: Criar widget e adicionar ao viewport
    // this.uiHud.ShowDialogWidget(npcId, dialogKey);
  }
}


/**
 * EXEMPLO: Implementação para WEB
 * ================================
 */
class WebMotorAdapter extends MotorAdapter {
  constructor() {
    super();
    this.canvas = null;
    this.ctx = null;
  }

  _renderScene(biome) {
    // Web: Render canvas, atualizar background
    this.ctx.fillStyle = this._getBiomeColor(biome);
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  _handlePlayerMove(x, y) {
    // Web: Animar posição no canvas
    // requestAnimationFrame(() => { ... });
  }

  _playSoundEffect(soundId) {
    // Web: new Audio(soundId).play();
  }

  _getBiomeColor(biome) {
    const colors = {
      "Amazônia": "#2ecc71",
      "Cerrado": "#f39c12",
      "Caatinga": "#e74c3c"
    };
    return colors[biome] || "#34495e";
  }
}


/**
 * COMO USAR ESTE TEMPLATE
 * =======================
 * 
 * 1. ESCOLHA SEU MOTOR:
 *    - Unity:   estender UnityMotorAdapter
 *    - Unreal:  estender UnrealMotorAdapter
 *    - Web:     estender WebMotorAdapter
 * 
 * 2. IMPLEMENTE OS MÉTODOS:
 *    - _renderScene()
 *    - _handlePlayerMove()
 *    - _playSoundEffect()
 *    - atualizarUI()
 * 
 * 3. USE EM SEU MOTOR:
 *    const game = new UnityMotorAdapter();
 *    game.inicializarJogo();
 *    game.atualizarUI();
 * 
 * 4. CONECTE AO LOOP:
 *    // No Update() ou Game Loop:
 *    game.procesarInput(input);
 *    game.executarRodada();
 *    game.atualizarUI();
 * 
 * ✅ Agora você pode usar a mesma lógica em qualquer motor!
 */
