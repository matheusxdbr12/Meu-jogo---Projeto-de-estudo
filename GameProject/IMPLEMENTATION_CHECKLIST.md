# ✅ UNREAL MIGRATION - DAILY IMPLEMENTATION CHECKLIST

## 📋 HOW TO USE THIS CHECKLIST

Each week, print or copy relevant section and mark items done.  
Use this to:
- Track daily progress
- Identify blockers
- Update team on status
- Maintain momentum

---

## 🟦 WEEK 1: PROJECT SETUP & PLANNING

### Monday - Environment Setup
- [ ] Download Unreal Engine 5.3+, install latest version
- [ ] Install Visual Studio Community (C++ workload)
- [ ] Install Git and GitHub Desktop
- [ ] Create GitHub repository: `FolcloreRPG-Unreal`
- [ ] Write down team member roles
- [ ] Create shared project roadmap document
- [ ] Setup Discord channel for team communication
- [ ] Test that Unreal launches without errors

**Daily Notes:**
```
What went well:

What didn't:

Blockers:
```

### Tuesday - Unreal Project Creation
- [ ] Create new C++ Unreal project (name: FolcloreRPG)
- [ ] Choose Target Platform: Windows/Mac/Linux
- [ ] Select Quality: High
- [ ] Setup Git with .gitignore
- [ ] First commit: "Initial Unreal project"
- [ ] Create folder structure in Content browser
  - [ ] Blueprints/Characters/
  - [ ] Blueprints/Systems/
  - [ ] Blueprints/UI/
  - [ ] C++/Character/
  - [ ] C++/Combat/
  - [ ] C++/Systems/
  - [ ] C++/Data/
  - [ ] Data/Quests/
  - [ ] Data/NPCs/
  - [ ] Data/Items/
  - [ ] Levels/
  - [ ] Materials/
  - [ ] Particles/
  - [ ] Sounds/
- [ ] Create README.md with setup instructions
- [ ] Document folder naming conventions
- [ ] Second commit: "Setup project structure"

**Daily Notes:**
```
What went well:

What didn't:

Issues to fix:
```

### Wednesday - Documentation & Architecture Planning
- [ ] Review existing JS systems (Player.js, Combat.js, etc)
- [ ] Create mapping document (JS → C++ → Blueprints)
- [ ] Design data structures for C++
  - [ ] FPlayerStats layout
  - [ ] FNPCData struct
  - [ ] FCombatResult struct
  - [ ] FQuestData struct
- [ ] Document Unreal naming conventions
  - [ ] Classes start with A (Actors) or C (Components)
  - [ ] Blueprints start with BP_
  - [ ] Data assets start with DA_
  - [ ] etc.
- [ ] Create class diagram (Lucidchart or draw.io)
- [ ] Setup CI/CD pipeline (optional but recommended)
- [ ] Write architecture document
- [ ] Third commit: "Documentation & architecture design"

**Daily Notes:**
```
Design decisions made:

Questions for team:

Architectural concerns:
```

### Thursday - Base Classes Setup
- [ ] Create FolcloreCharacter.h (base player)
- [ ] Create NPCCharacter.h (base NPC)
- [ ] Create CharacterData.h (structs & enums)
- [ ] Define all needed structs:
  - [ ] FPlayerStats (level, xp, health, mana, attack, defense)
  - [ ] FItemData
  - [ ] FQuestData
  - [ ] FNPCData
- [ ] Create header-only data files
- [ ] Create basic .cpp implementations (empty methods)
- [ ] Compile without errors
- [ ] Setup forward declarations correctly
- [ ] Add useful comments for future reference
- [ ] Fourth commit: "Base classes and data structures"

**Daily Notes:**
```
Compilation issues:

Missing dependencies:

Next blockers:
```

### Friday - Testing Framework & Documentation
- [ ] Create TestSuite.cpp (basic test framework)
- [ ] Create first unit test (dummy test that passes)
- [ ] Document how to run tests
- [ ] Create DEVELOPMENT_GUIDE.md
  - [ ] How to setup environment
  - [ ] How to compile C++
  - [ ] How to run tests
  - [ ] Naming conventions
  - [ ] Workflow (feature branches, PRs)
- [ ] Create CODE_STYLE.md
  - [ ] Formatting rules
  - [ ] Comment standards
  - [ ] Variable naming
  - [ ] Function documentation
- [ ] Setup automated builds (optional GitHub Actions)
- [ ] Update README with links to all docs
- [ ] Fifth commit: "Testing framework and documentation"
- [ ] Week 1 Summary: Document what was learned

**Daily Notes:**
```
Learning highlights:

Team feedback:

Week 1 completion: __/5 days
```

---

## 🟩 WEEK 2-3: C++ CORE SYSTEMS

### Week 2, Day 1: Player Character System
- [ ] Implement FolcloreCharacter.h methods
- [ ] Add UProperty decorations for Blueprints
- [ ] Implement GainXP(float Amount)
- [ ] Implement LevelUp()
- [ ] Implement TakeDamage(float Damage) - override
- [ ] Implement Heal(float Amount)
- [ ] Implement Die()
- [ ] Create Event Delegates
  - [ ] FOnHealthChanged
  - [ ] FOnLevelUp
  - [ ] FOnDeath
- [ ] Write unit tests for XP/Level progression
- [ ] Test in PIE (Play In Editor)
- [ ] Compile without warnings
- [ ] Commit: "Implement Player character class"

**Daily Notes:**
```
Test results: ✓ / ✗

Performance notes:

What's working:

What needs fixing:
```

### Week 2, Day 2: Combat System
- [ ] Create CombatComponent.h
- [ ] Implement CalculateDamage(attacker, defender)
  - [ ] Base damage calculation
  - [ ] Variance/RNG
  - [ ] Critical hit calculation (20% chance)
- [ ] Implement PerformAttack(attacker, target)
- [ ] Implement AIAttack (for NPCs)
- [ ] Create DamageType.h for different damage types
- [ ] Write combat calculation tests
- [ ] Verify damage values match design (balance check)
- [ ] Test against sample NPCs
- [ ] Commit: "Implement combat system"

**Daily Notes:**
```
Balance feedback:

Damage values feel: (Too high/good/too low)

Test coverage: __/10 scenarios
```

### Week 2, Day 3: Quest System Subsystem
- [ ] Create QuestSystem.h (WorldSubsystem)
- [ ] Implement RegisterQuest(FQuestData)
- [ ] Implement StartQuest(FString QuestID)
- [ ] Implement ProgressQuest(FString QuestID, int32 Step)
- [ ] Implement CompleteQuest(FString QuestID)
- [ ] Create OnQuestUpdated event dispatcher
- [ ] Implement GetActiveQuests()
- [ ] Implement GetQuestData(ID)
- [ ] Create test quests (3 simple ones)
- [ ] Write quest progression tests
- [ ] Test all quest states (inactive→active→completed)
- [ ] Compile and test
- [ ] Commit: "Implement quest system subsystem"

**Daily Notes:**
```
Quest flow feels: (Natural/Clunky/Good)

Edge cases found:

Next: Data migration for real quests
```

### Week 2, Day 4: Reputation & Inventory Systems
- [ ] Create ReputationComponent.h
- [ ] Define ERepRank enum (Aliado, Amigo, Conhecido, Inimigo, Inimistaço)
- [ ] Implement AddReputation(EFaction, int32)
- [ ] Implement GetRank(EFaction)
- [ ] Implement GetReputation(EFaction)
- [ ] Create reputation thresholds (customizable)
- [ ] Create OnReputationChanged event
- [ ] Write reputation tests
- [ ] Create InventoryComponent.h
- [ ] Implement AddItem, RemoveItem, GetInventory
- [ ] Implement item rarity system
- [ ] Test inventory limits (if applicable)
- [ ] Commit: "Implement reputation and inventory"

**Daily Notes:**
```
Reputation system feels: (Good/Needs tweaking)

Inventory capacity: ____ items

Issues to address:
```

### Week 2, Day 5: Save Game System & Integration Test
- [ ] Create SaveGameSystem.h
- [ ] Implement SaveGame(FString SlotName)
- [ ] Implement LoadGame(FString SlotName)
- [ ] Create save data structs
- [ ] Test save/load cycle
- [ ] Verify all systems serialize correctly
- [ ] Create integration test (full game loop)
- [ ] Test: Create char → Gain XP → Save → Load → Verify data
- [ ] Compile full project
- [ ] Run all tests (should have 50+)
- [ ] Code review
- [ ] Commit: "Implement save system and integration tests"

**Daily Notes:**
```
Save/Load status: ✓

All systems integrated: ✓

Test pass rate: __/100%

Ready for Blueprint phase: ✓
```

---

## 🟨 WEEK 4-5: BLUEPRINTS & GAMEPLAY

### Week 4, Day 1: Player Blueprint Creation
- [ ] Create BP_Player (inherits AFolcloreCharacter)
- [ ] Setup Skeletal Mesh (or temp model)
- [ ] Configure movement (speed 600 cm/s)
- [ ] Setup default stats
- [ ] Create Death event (void when dead)
- [ ] Test movement in PIE
- [ ] Add inventory start items
- [ ] Setup level-up feedback (print string for now)
- [ ] Test health bar update
- [ ] Compile and verify
- [ ] Commit: "Create player blueprint"

**Daily Notes:**
```
Player movement feels: (Good/Sluggish/Too fast)

Visual feedback needs: (None/Particle/Audio)

Next: NPC blueprint
```

### Week 4, Day 2: NPC Blueprint & Population
- [ ] Create BP_NPCBase (inherits ANPCCharacter)
- [ ] Setup reusable NPC template
- [ ] Create BP_Saci, BP_Iara, BP_Curupira (override in BP)
- [ ] Setup NPC data loading from data tables
- [ ] Test NPC spawning (3 in scene)
- [ ] Verify NPC stats display
- [ ] Setup interaction trigger
- [ ] Test NPC death handling
- [ ] Commit: "Create NPC blueprints"

**Daily Notes:**
```
NPC variety looks: ✓

Interaction system works: ✓

Issues: (List any)
```

### Week 4, Day 3: Combat UI & Battle System
- [ ] Create WBP_CombatHUD widget
- [ ] Add attack button
- [ ] Add defend button (stub for now)
- [ ] Create damage popup system (floating numbers)
- [ ] Setup HP bar visual update
- [ ] Implement battle flow (player → enemy → repeat)
- [ ] Add victory/defeat screens
- [ ] Test full combat sequence
- [ ] Polish feedback (colors, sounds, text)
- [ ] Commit: "Implement combat UI and battle flow"

**Daily Notes:**
```
Combat feels: (Engaging/Needs tuning/Good)

Battle duration: __ seconds (average)

Balance notes:
```

### Week 4, Day 4: Main HUD Implementation
- [ ] Create WBP_MainHUD (3-panel layout)
- [ ] Left panel: Stats (level, XP, HP, Mana)
- [ ] Center: Game viewport
- [ ] Right panel: Active quest, reputation, map
- [ ] Test panel responsiveness
- [ ] Verify stats update in real-time
- [ ] Polish visuals and layout
- [ ] Test on different resolutions
- [ ] Commit: "Implement main HUD"

**Daily Notes:**
```
HUD layout feels: (Comfortable/Crowded/Good)

Panel visibility: (All visible/Adjustments needed)

Next: Quest UI
```

### Week 4, Day 5: Quest & Dialogue UI
- [ ] Create WBP_QuestPanel
- [ ] Display active quest title + description
- [ ] Show quest progress (steps completed)
- [ ] Add quest log list
- [ ] Create WBP_DialogueBox
- [ ] Setup dialogue option selection
- [ ] Test dialogue flow
- [ ] Test quest completion notification
- [ ] Compile all widgets
- [ ] Run full integration test
- [ ] Commit: "Implement quest and dialogue UI"

**Daily Notes:**
```
UI responsiveness: Good / Needs optimization

All widgets working: ✓

Performance impact: __% CPU, __% GPU

Week 4 complete: ✓
```

### Week 5, Day 1-5: Game Mode & Level Setup
- [ ] Create BP_GameMode
- [ ] Setup player spawn point
- [ ] Setup NPC spawn points
- [ ] Verify all systems initialize
- [ ] Create test level
- [ ] Populate with sample NPCs
- [ ] Test game loop (spawn → play → win/lose)
- [ ] Optimize game mode transitions
- [ ] Commit: "Setup game mode and test levels"

---

## 🟧 WEEK 6-7: CONTENT MIGRATION

### Week 6, Day 1-2: Python Migration Script Execution
- [ ] Review migration script syntax
- [ ] Configure paths correctly
- [ ] Run migration script for quests
- [ ] Validate quest import
- [ ] Run migration for NPCs
- [ ] Validate NPC import
- [ ] Run migration for items
- [ ] Verify all data imported correctly
- [ ] Fix any JSON parsing errors
- [ ] Commit: "Import migrated quest/NPC/item data"

**Daily Notes:**
```
Migration script status: ✓

Items imported: Quests __/5, NPCs __/6, Items __/7

Data validation issues:

Next: Level design
```

### Week 6, Day 3-5: Level Design - Amazonia
- [ ] Create Level_Amazonia
- [ ] Landscape terrain setup
- [ ] Add foliage (trees, vegetation)
- [ ] Place 3 NPCs (Saci, Iara, Curupira)
- [ ] Setup quest markers (for 3 quests)
- [ ] Add environmental details
- [ ] Test navigation
- [ ] Optimize level performance
- [ ] Commit: "Create Amazonia level"

**Daily Notes:**
```
Level design status: In progress

Performance FPS: ____ (target 60)

Next: Additional biomes
```

---

## 🟦 WEEK 8-9: ADVANCED FEATURES

### Audio System Setup
- [ ] Import background music tracks
- [ ] Import sound effects (100+ needed)
- [ ] Setup audio manager
- [ ] Implement music crossfading
- [ ] Setup spatial audio (3D positioning)
- [ ] Test audio balance
- [ ] Commit: "Implement audio system"

### Visual Effects & Particles
- [ ] Create Niagara particle systems
- [ ] Impact effects (hit/crit/heal)
- [ ] Movement trails
- [ ] Environmental effects (rain, fog)
- [ ] Test performance with 200+ particles
- [ ] Optimize for target FPS
- [ ] Commit: "Create Niagara particle effects"

### Performance & Optimization
- [ ] Profile CPU usage
- [ ] Profile GPU usage
- [ ] Optimize draw calls
- [ ] Implement LOD systems
- [ ] Test on min-spec hardware
- [ ] Achieve 60 FPS target
- [ ] Commit: "Performance optimization pass"

---

## 🟪 WEEK 10-11: QA & TESTING

### Comprehensive Testing
- [ ] Unit tests: All 80+ pass
- [ ] Integration tests: All scenarios work
- [ ] Gameplay tests:
  - [ ] Create character → complete quest
  - [ ] Combat: Win, Lose, Draw scenarios
  - [ ] Reputation: Test all 4 factions
  - [ ] Inventory: Add/Remove items
  - [ ] Save/Load: Persistence check
- [ ] Performance tests: 60 FPS maintained
- [ ] Balance tests: Difficulty feels right
- [ ] Cross-platform tests: Windows/Mac/Linux

### Bug Fixing
- [ ] Critical bugs: Fix immediately
- [ ] Major bugs: Fix before release
- [ ] Minor bugs: Document for patch
- [ ] User-facing issues: Priority 1

### Balance & Polish
- [ ] XP per level feels fair
- [ ] Combat difficulty scales correctly
- [ ] Rewards motivate progression
- [ ] UI feels polished
- [ ] Sounds/music mix well

---

## 🟥 WEEK 12: RELEASE PREPARATION

### Pre-Release Checklist
- [ ] All systems functional ✓
- [ ] All quests completable ✓
- [ ] Performance optimal ✓
- [ ] No memory leaks ✓
- [ ] Sound/music working ✓
- [ ] UI polished ✓
- [ ] Documentation complete ✓

### Release Build Preparation
- [ ] Create release branch
- [ ] Build final executable
- [ ] Test final build
- [ ] Create install package
- [ ] Write release notes
- [ ] Prepare marketing materials
- [ ] Setup store pages (Steam, Epic, etc) - optional
- [ ] Final documentation pass
- [ ] Tag v2.0.0 release
- [ ] Push to production

### Post-Release
- [ ] Monitor for critical bugs
- [ ] Gather user feedback
- [ ] Plan hotfixes
- [ ] Schedule patch 2.0.1
- [ ] Celebrate with team! 🎉

---

## 📊 WEEKLY SUMMARY TEMPLATE

```
WEEK: __

COMPLETED THIS WEEK:
- [ ] 

BLOCKERS ENCOUNTERED:
- 

TEAM VELOCITY: ____ story points completed
BURN RATE: On track / Ahead / Behind

NEXT WEEK GOALS:
1. 
2. 
3. 

NOTES:
```

---

## 🎯 METRICS TO TRACK

Track these daily/weekly:

| Metric | Week 1 | Week 2 | Week 3 | Week 4 | Week 5 | Target |
|--------|--------|--------|--------|--------|--------|---------|
| Systems Complete | 0% | 50% | 100% | 100% | 100% | ✓ |
| Unit Tests Pass | 0% | 40% | 75% | 90% | 100% | ✓ |
| Blueprints Done | 0% | 10% | 20% | 50% | 100% | ✓ |
| Content Imported | 0% | 0% | 0% | 40% | 100% | ✓ |
| FPS Stable | - | 40fps | 50fps | 55fps | 60fps | ✓ |
| Bugs Fixed | 0 | 12 | 25 | 40 | 50+ | ✓ |
| Documentation % | 50% | 70% | 85% | 95% | 100% | ✓ |

---

**Use this checklist to:**
1. ✓ Track daily progress
2. ✓ Identify blockers early
3. ✓ Maintain team accountability
4. ✓ Stay on schedule
5. ✓ Document decisions

**Print weekly, mark as you complete items, celebrate milestones! 🎉**

