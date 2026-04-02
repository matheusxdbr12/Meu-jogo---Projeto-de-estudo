```
╔═══════════════════════════════════════════════════════════════════════════════╗
║              📊 ROADMAP - Folclore RPG Multi-Motor Development                ║
╚═══════════════════════════════════════════════════════════════════════════════╝

FASE 0: SETUP ✅ (Completo)
━━━━━━━━━━━━━━━━━━━━━━━━
[████████████████████] 100%

✓ Estrutura de pastas
✓ VSCode configurado com schemas
✓ Git setup
✓ Extensões recomendadas listadas


FASE 1: ANTIGRAVITY MVP 🔄 (90% - Em Andamento)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[██████████████████░] 90%

6 Sistemas de Jogo Implementados:
  ✓ Player (nível, XP, inventário, movimento)
  ✓ Combat (turn-based, dano/defesa)
  ✓ QuestSystem (etapas, progressão, rewards)
  ✓ SaveSystem (localStorage, cloud-ready)
  ✓ ReputationSystem (facções, ranks) ⭐ NOVO
  ✓ GameBridge (interface multi-motor)

Conteúdo Criado:
  ✓ 6 NPCs folclóricos
  ✓ 5 Quests narrativas
  ✓ 7 Items especiais (consumível a lendário)
  ✓ Mapa do mundo (3x3 tiles)
  ✓ 20+ Testes unitários

Interface Web:
  ✓ index.html (jogo interativo)
  ✓ test.html (testes com UI)

[ ] Fase 1.5: Expansão (±2 semanas)
    - +6 NPCs
    - +10 Quests
    - Sistema de crafting básico
    - +2 Biomas


FASE 2: REFATORAÇÃO PARA PORTABILIDADE ⏰ (0% - Futura)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[░░░░░░░░░░░░░░░░░░] 0%

[ ] Separar lógica pura de renderização
[ ] Criar abstração completa no GameBridge
[ ] Testes de integração
[ ] Documentação de API


FASE 3: MIGRAÇÃO UNITY 🎮 (0% - Futura)
━━━━━━━━━━━━━━━━━━━━━━
[░░░░░░░░░░░░░░░░░░] 0%

[ ] Novo projeto Unity
[ ] Adaptar C# (Player, Combat, etc)
[ ] Importar JSONs de shared/
[ ] ScriptableObjects para dados
[ ] UI em Canvas
[ ] Testes em Unity


FASE 4: MIGRAÇÃO UNREAL 🎬 (0% - Futura)
━━━━━━━━━━━━━━━━━━━━━━━━
[░░░░░░░░░░░░░░░░░░] 0%

Objetivo: Portar Folclore RPG para Unreal Engine 5.x com C++/Blueprints
Duração: 10-12 semanas (4 devs) ou 18-24 semanas (2 devs)
Resultado: Alpha release multiplataforma (PC, Web via Pixel Streaming)

4.1 - Planejamento & Setup (Semanas 1-2)
┌─────────────────────────────────────
├─ [ ] Versão Unreal 5.3+ instalada
├─ [ ] Novo projeto C++ criado
├─ [ ] Repo Git configurado
├─ [ ] Estrutura de pastas do projeto
├─ [ ] Pipeline CI/CD básico
├─ [ ] Documentação técnica
└─ [ ] Team workflow definido

4.2 - Arquitetura & C++ Core (Semanas 3-4)
┌─────────────────────────────────────
├─ [ ] Character class (FolcloreCharacter.h/cpp)
│   └─ Stats, Inventory, Input handling
├─ [ ] NPC base class (NPCCharacter.h/cpp)
├─ [ ] Combat system (CombatSystem.h/cpp)
│   └─ Damage calculation, Attack execution
├─ [ ] Quest system subsystem (QuestSystem.h/cpp)
│   └─ Quest registration, progression, completion
├─ [ ] Reputation system (ReputationComponent.h/cpp)
│   └─ 4 factions, 5 rank tiers
├─ [ ] Inventory system (InventoryComponent.h/cpp)
├─ [ ] Save game system (SaveGameSystem.h/cpp)
└─ [ ] Data structures (FPlayerStats, FNPCData, etc)

4.3 - Blueprints & Gameplay (Semanas 5-6)
┌─────────────────────────────────────
├─ [ ] BP_Player character refined
├─ [ ] BP_NPCBase reusable template
├─ [ ] 6 NPC Blueprints (Saci, Iara, Curupira, etc)
├─ [ ] BP_GameMode with systems setup
├─ [ ] BP_CombatController
├─ [ ] Combat UI (WBP_CombatHUD)
├─ [ ] Main HUD (WBP_MainHUD) - 3 panel layout
├─ [ ] Inventory UI (WBP_InventoryScreen)
├─ [ ] Dialogue system (WBP_DialogueBox)
└─ [ ] Game state management

4.4 - Data Migration (Semana 7)
┌─────────────────────────────────────
├─ [ ] Python migration script executado
├─ [ ] Quests convertidas (5 JSON → Data Assets)
├─ [ ] NPCs importadas (6 JSON → Data Tables)
├─ [ ] Items definidas
├─ [ ] Biome data estruturada
└─ [ ] Validação de integridade dos dados

4.5 - Level Design & Content (Semanas 8-9)
┌─────────────────────────────────────
├─ Level_MainMenu
│   ├─ [ ] Menu buttons (New Game, Load, Settings)
│   └─ [ ] Animated background
├─ Level_Amazonia (Principal quest hub)
│   ├─ [ ] Terrain modelado
│   ├─ [ ] 3 NPCs: Saci, Iara, Curupira
│   ├─ [ ] 2-3 Quests availáveis
│   └─ [ ] Interactive elements
├─ Level_Caatinga
│   ├─ [ ] Bioma seco modelado
│   ├─ [ ] 2 NPCs: Boitatá, Mula-Sem-Cabeça
│   └─ [ ] Environmental hazards
├─ Level_Cerrado
│   ├─ [ ] Savana landscape
│   ├─ [ ] 1 NPC: Lobisomem
│   └─ [ ] Animal encounters
├─ Level_MataAtlantica
│   └─ [ ] Prepare for future content
└─ Level_Pantanal
    └─ [ ] Prepare for future content

4.6 - Advanced Features & Polish (Semanas 10-11)
┌─────────────────────────────────────
├─ Audio System
│   ├─ [ ] Background music (exploration, combat, boss themes)
│   ├─ [ ] Sound effects (attack, heal, levelup, etc)
│   ├─ [ ] 3D spatial audio
│   └─ [ ] Master audio controls
├─ Visual Effects
│   ├─ [ ] Niagara particle systems
│   ├─ [ ] Floating damage text
│   ├─ [ ] Dynamic health bars
│   ├─ [ ] Character animations
│   └─ [ ] Environmental effects
├─ Performance Optimization
│   ├─ [ ] Profiling & bottleneck identification
│   ├─ [ ] Memory optimization
│   ├─ [ ] LOD implementation
│   └─ [ ] Loading times < 5 seconds
├─ Advanced Gameplay (2.5D)
│   ├─ [ ] Isometric camera system
│   ├─ [ ] Dynamic depth rendering
│   ├─ [ ] Fog of war (optional)
│   └─ [ ] Environmental interactions
└─ Pixel Streaming Setup
    ├─ [ ] Plugin configured
    ├─ [ ] Signaling server ready
    └─ [ ] Web client available

4.7 - Quality Assurance & Testing (Semana 12)
┌─────────────────────────────────────
├─ [ ] Unit tests (Combat, Quests, Reputation)
├─ [ ] Integration tests (Full gameplay loop)
├─ [ ] Gameplay scenarios (10+ manual tests)
├─ [ ] Balance testing
├─ [ ] Cross-platform testing
├─ [ ] Bug fixes & stability
├─ [ ] Documentation complete
└─ [ ] Release candidate built

ADVANCED FEATURES (Post-Alpha):
├─ [ ] Co-op multiplayer (2-4 players)
├─ [ ] PvP arena system
├─ [ ] Guild system
├─ [ ] Talent tree customization
├─ [ ] Dynamic dialogue system
├─ [ ] Achievement system
├─ [ ] Weather & time cycle
├─ [ ] NPC daily routines
├─ [ ] Crafting system
└─ [ ] Character customization


FASE 4 Unreal Checklist (Detalhado):
───────────────────────────────────
Core Systems:
[ ] Player character implementado (stats, movement, inventory)
[ ] Combat system com cálculo de dano
[ ] Quest system funcional
[ ] Reputation com 4 fações
[ ] Save/Load completo
[ ] Inventário com slots
[ ] Equipment system
[ ] Level progression

Blueprints:
[ ] 17+ blueprints (player, 6 NPCs, systems, UI)
[ ] Event system funcionando
[ ] Input handling correto
[ ] UI responsiva

Conteúdo:
[ ] 5 quests balanceadas
[ ] 6 NPCs únicos
[ ] 7+ items
[ ] 3 biomas completos
[ ] 50+ interactables

Tecnologia:
[ ] 60 FPS stável
[ ] < 2GB RAM usage
[ ] Pixel Streaming configurado
[ ] Windows/Mac build funcionando

Documentação:
[ ] Technical docs
[ ] Blueprint guides
[ ] Data format docs
[ ] Troubleshooting guide
[ ] Performance guide


╔═══════════════════════════════════════════════════════════════════════════════╗
║                        📈 TIMELINE ESTIMADA                                   ║
╚═══════════════════════════════════════════════════════════════════════════════╝

┌─ HOJE
│   Folclore RPG - Fase 1 MVP (95%)
│   ├─ Sistema de reputação ✅
│   ├─ 6 NPCs ✅
│   ├─ 5 Quests ✅
│   ├─ Particle system (v0.4.0) ✅
│   ├─ Audio engine (v0.4.0) ✅
│   ├─ Interfaces avançadas ✅
│   └─ 20+ Testes ✅
│
├─ SEMANA 1 (Fase 1.5)
│   Expansão de Conteúdo
│   ├─ +6 NPCs
│   ├─ +10 Quests
│   ├─ Sistema de crafting
│   └─ +2 Biomas
│
├─ SEMANA 2-3 (Fase 2)
│   Refatoração & Portabilidade
│   ├─ Limpar código
│   ├─ Melhorar GameBridge
│   └─ Testes de integração
│
├─ SEMANA 4-6 (Fase 3)
│   Migração Unity
│   ├─ Novo projeto C#
│   ├─ Adaptar sistemas
│   └─ UI Canvas
│
└─ SEMANA 7-18 (Fase 4) ⭐ UNREAL
    Migração Unreal Engine 5.x
    ├─ Semanas 1-2: Planning & Setup
    ├─ Semanas 3-4: C++ Core Systems
    ├─ Semanas 5-6: Blueprints & Gameplay
    ├─ Semana 7: Data Migration (Python)
    ├─ Semanas 8-9: Level Design & Content
    ├─ Semanas 10-11: Advanced Features & Polish
    └─ Semana 12: QA & Release


╔═══════════════════════════════════════════════════════════════════════════════╗
║              🎯 CHECKPOINTS POR FASE (Use para marcar progresso)              ║
╚═══════════════════════════════════════════════════════════════════════════════╝

FASE 1 MVP Checklist:
─────────────────────
✅ Sistemas de jogo funcionando (6/6)
✅ Contéudo do jogo adicionado (6 NPCs, 5 Quests)
✅ Interface web criada
✅ Testes passando (20+)
✅ Documentação completa
✅ Jogo é jogável
[ ] Performance otimizada
[ ] Sons e música básicos
[ ] Balanceamento de dificuldade


FASE 1.5 Expansão Checklist:
───────────────────────────
[ ] Novos NPCs (3/6)
[ ] Novas Quests (5/10)
[ ] Sistema de crafting β
[ ] Novo bioma: Pantanal
[ ] Novo bioma: Mata Atlântica
[ ] Testes expandidos
[ ] Performance review


FASE 2 Refatoração Checklist:
────────────────────────────
[ ] Code review completo
[ ] Remover duplicatas
[ ] Implementar padrões
[ ] Melhorar GameBridge
[ ] Documentação de API
[ ] Testes de integração (100%)
[ ] Pre-migração validado


FASE 3 Unity Checklist:
──────────────────────
[ ] Projeto Unity criado
[ ] GameManager implementado
[ ] Sistemas JS → C#
[ ] JSONs sendo carregados
[ ] UI Canvas criada
[ ] Testes básicos
[ ] Jogável em Unity


FASE 4 Unreal Checklist:
───────────────────────
[ ] Projeto Unreal criado
[ ] Blueprints principais
[ ] Sistema de dados
[ ] Gráficos 3D básicos
[ ] Controles configurados
[ ] Performance aceitável
[ ] Pronto para release


╔═══════════════════════════════════════════════════════════════════════════════╗
║              📊 MÉTRICAS DE PROGRESSO DO PROJETO                              ║
╚═══════════════════════════════════════════════════════════════════════════════╝

Arquivos Criados:    20+
Linhas de Código:    ~3000
Testes Unitários:    20+
Taxa de Cobertura:   ~80%
NPCs Implementados:  6
Quests Disponíveis:  5
Items no Jogo:       7
Documentação:        5 arquivos


╔═══════════════════════════════════════════════════════════════════════════════╗
║                      🚀 COMO ACOMPANHAR PROGRESSO                             ║
╚═══════════════════════════════════════════════════════════════════════════════╝

1. Git Commits
   ✓ Tag cada fase: v0.1.0 (FASE 0), v1.0.0 (FASE 1), etc

2. Updated Documents
   ✓ Atualize README.md com novo conteúdo
   ✓ Atualize GDD.md com mecânicas novas
   ✓ Mantenha SETUP_GUIDE.md sincronizado

3. Teste Sempre
   ✓ Rode test.html após cada mudança
   ✓ Teste manualmente no index.html
   ✓ Verifique schemas JSON

4. Video Demos
   ✓ Grave gifs das novas features
   ✓ Documente bugs/fixes


╔═══════════════════════════════════════════════════════════════════════════════╗
║                      💡 TIPS PARA MANTER RITMO                                ║
╚═══════════════════════════════════════════════════════════════════════════════╝

✓ Code em pequenos commits
✓ Testes sempre que possível
✓ Documente mudanças significativas
✓ Revise dados JSON regularmente
✓ Balanceie conteúdo vs programação
✓ Teste fases de migração cedo
✓ Mantenha clean code em mente


Last Updated: 2 de Abril de 2026 | Status: MVP 95% Complete ✅ | v0.4.0 Released

```
