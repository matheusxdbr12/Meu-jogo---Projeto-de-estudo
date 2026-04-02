# 🎬 PLANO DE MIGRAÇÃO PARA UNREAL ENGINE v5.x

## 📋 Visão Geral

**Objetivo**: Migrar Folclore RPG de Web (JavaScript/HTML5) para Unreal Engine 5.x  
**Escopo**: C++ + Blueprints + Pixel Streaming (multiplataforma)  
**Duração Estimada**: 8-12 semanas  
**Equipe Mínima**: 2 desenvolvedores

---

## 🎯 FASE 4 - PARTE 1: PLANEJAMENTO & SETUP (Semana 1-2)

### 4.1 Análise de Requisitos

#### Mapeamento de Funcionalidades

```
Web (JS)                          Unreal (C++/BP)
──────────────────────────────────────────────────
Player.js                    →    Character + Inventory
  - nivel                        - Level (int)
  - xp                           - Experience (float)
  - health                       - Health (float)
  - inventario                   - InventoryComponent

Combat.js                    →    CombatSystem + Damage
  - calculateDamage()            - CalculateDamage(FGameplayEffectContextHandle)
  - playerAttack()               - PerformAttack()
  - enemyAttack()                - AI AttackTarget()

QuestSystem.js               →    Quest Management System
  - registerQuest()              - AddQuestToLog()
  - startQuest()                 - StartQuest(UQuest*)
  - completeStep()               - ProgressQuest()

ReputationSystem.js          →    Faction System + Relationships
  - addReputation()              - ModifyReputation(EFaction, int)
  - getRank()                    - GetFactionRank()

SaveSystem.js                →    Save Game System + Slots
  - save()                       - SaveGame(FName Slot)
  - load()                       - LoadGame(FName Slot)

GameBridge.js                →    Game Mode + Event Dispatcher
  - on()                         - Event Bindings
  - emit()                       - Broadcast()
```

#### Dependências & Requerimentos

```
Unreal Engine 5.x (Latest)
├─ C++ Project (Game Type)
├─ Pixel Streaming Plugin (multiplataforma)
├─ UI Plugin (UMG)
├─ Niagara Particle System (partículas avançadas)
├─ Enhanced Input System
├─ Save Game System
├─ Blueprint Runtime Library
└─ Networking (Replication para multiplayer futuro)
```

### 4.2 Setup do Projeto Unreal

#### Passos de Configuração

```bash
# 1. Criar novo projeto
Unreal Engine Launcher
  → New Project
  → C++ Project
  → Name: FolcloreRPG
  → Target Platform: Windows/Mac/Linux
  → Project Format: C++

# 2. Estrutura de Pastas (Content Browser)
FolcloreRPG/
├── Blueprints/
│   ├── Characters/
│   │   ├── BP_Player
│   │   ├── BP_Saci
│   │   ├── BP_Iara
│   │   └── ... (6 NPCs)
│   ├── Systems/
│   │   ├── BP_GameMode
│   │   ├── BP_CombatSystem
│   │   └── BP_QuestSystem
│   └── UI/
│       ├── WBP_MainHUD
│       ├── WBP_Combat
│       └── WBP_Inventory
├── C++/
│   ├── Character/
│   │   ├── FolcloreCharacter.h/cpp
│   │   └── NPCCharacter.h/cpp
│   ├── Combat/
│   │   ├── CombatSystem.h/cpp
│   │   └── DamageType.h/cpp
│   ├── Systems/
│   │   ├── QuestSystem.h/cpp
│   │   ├── ReputationSystem.h/cpp
│   │   └── SaveGameSystem.h/cpp
│   └── Data/
│       ├── QuestData.h/cpp
│       └── NPCData.h/cpp
├── Data/
│   ├── Quests/ (JSON → Unreal Data Assets)
│   ├── NPCs/ (JSON → Data Tables)
│   ├── Items/ (JSON → Item Definitions)
│   └── Maps/
│       ├── Amazonia/
│       ├── Mata_Atlantica/
│       ├── Cerrado/
│       ├── Caatinga/
│       └── Pantanal/
├── Materials/
│   ├── MI_Character_Saci
│   └── ... (materiais para NPCs)
├── Particles/
│   ├── P_DamageHit
│   ├── P_CriticalStrike
│   └── P_Healing
├── UI/
│   ├── Fonts/
│   └── Textures/
└── Sounds/
    ├── Music/
    ├── SFX/
    └── Voice/ (futuro)
```

#### Configurações do Projeto

```ini
# DefaultGame.ini
[/Script/EngineSettings.GeneralProjectSettings]
ProjectName=Folclore RPG
CompanyName=Folclore RPG Team
CompanyDistinguishedName=
Homepage=https://github.com/yourgame

# DefaultEngine.ini
[/Script/Engine.Engine]
MaxCharacters=4
NetworkActorChannelFrameTimeout=15

[/Script/Engine.CollisionProfile]
DefaultChannelResponse=(Channel=Pawn,DefaultResponse=Ignore)

# DefaultInput.ini
[/Script/Engine.InputSettings]
bUseMouseForTouch=True
```

---

## 🎬 FASE 4 - PARTE 2: ARQUITETURA C++ (Semana 3-4)

### 4.3 Sistema de Dados

#### C++ - Data Structures

```cpp
// FolcloreRPG/Source/FolcloreRPG/Public/Data/CharacterData.h
#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "CharacterData.generated.h"

UENUM(BlueprintType)
enum class EBiome : uint8
{
    Amazonia = 0        UMETA(DisplayName = "Amazônia"),
    MataAtlantica = 1   UMETA(DisplayName = "Mata Atlântica"),
    Cerrado = 2         UMETA(DisplayName = "Cerrado"),
    Caatinga = 3        UMETA(DisplayName = "Caatinga"),
    Pantanal = 4        UMETA(DisplayName = "Pantanal")
};

UENUM(BlueprintType)
enum class EFaction : uint8
{
    FlorestProtector = 0    UMETA(DisplayName = "Protetor da Floresta"),
    WaterGuardian = 1       UMETA(DisplayName = "Guardião das Águas"),
    NightCreature = 2       UMETA(DisplayName = "Criatura das Noites"),
    SerradoSpirit = 3       UMETA(DisplayName = "Espírito do Sertão")
};

USTRUCT(BlueprintType)
struct FPlayerStats
{
    GENERATED_USTRUCT_BODY()

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    int32 Level = 1;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    float Experience = 0.0f;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    float Health = 100.0f;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    float MaxHealth = 100.0f;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    float Mana = 50.0f;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    float MaxMana = 50.0f;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    int32 Attack = 10;

    UPROPERTY(BlueprintReadWrite, Category = "Player")
    int32 Defense = 5;
};

USTRUCT(BlueprintType)
struct FNPCData
{
    GENERATED_USTRUCT_BODY()

    UPROPERTY(BlueprintReadWrite, Category = "NPC")
    FString NPCName;

    UPROPERTY(BlueprintReadWrite, Category = "NPC")
    EBiome BiomeLocation;

    UPROPERTY(BlueprintReadWrite, Category = "NPC")
    int32 Level;

    UPROPERTY(BlueprintReadWrite, Category = "NPC")
    float Health;

    UPROPERTY(BlueprintReadWrite, Category = "NPC")
    TArray<FString> Dialogues;

    UPROPERTY(BlueprintReadWrite, Category = "NPC")
    EFaction FactionAffinity;
};

UCLASS()
class FOLCLORE_API UCharacterData : public UDataAsset
{
    GENERATED_BODY()

public:
    UPROPERTY(BlueprintReadWrite, EditAnywhere, Category = "Character")
    FPlayerStats Stats;

    UPROPERTY(BlueprintReadWrite, EditAnywhere, Category = "Character")
    EBiome CurrentBiome;

    UPROPERTY(BlueprintReadWrite, EditAnywhere, Category = "Character")
    TMap<EFaction, int32> Reputation;
};
```

#### C++ - Quest System

```cpp
// FolcloreRPG/Source/FolcloreRPG/Public/Systems/QuestSystem.h
#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "Data/CharacterData.h"
#include "QuestSystem.generated.h"

UENUM(BlueprintType)
enum class EQuestStep : uint8
{
    Collect = 0,
    Combat = 1,
    Dialogue = 2,
    Explore = 3
};

USTRUCT(BlueprintType)
struct FQuestStep
{
    GENERATED_USTRUCT_BODY()

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    EQuestStep StepType;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    FString Description;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    bool bCompleted = false;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    int32 TargetAmount = 1;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    int32 CurrentAmount = 0;
};

USTRUCT(BlueprintType)
struct FQuestData
{
    GENERATED_USTRUCT_BODY()

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    FString QuestID;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    FString Title;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    FString Description;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    TArray<FQuestStep> Steps;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    int32 RewardXP = 100;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    bool bIsActive = false;

    UPROPERTY(BlueprintReadWrite, EditAnywhere)
    bool bIsCompleted = false;
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FOnQuestUpdated, FString, QuestID, bool, bCompleted);

UCLASS()
class FOLCLORE_API UQuestSystem : public UWorldSubsystem
{
    GENERATED_BODY()

public:
    virtual void Initialize(FSubsystemCollectionBase& Collection) override;

    UPROPERTY(BlueprintAssignable, Category = "Quest")
    FOnQuestUpdated OnQuestUpdated;

    UFUNCTION(BlueprintCallable, Category = "Quest")
    void RegisterQuest(const FQuestData& NewQuest);

    UFUNCTION(BlueprintCallable, Category = "Quest")
    void StartQuest(const FString& QuestID);

    UFUNCTION(BlueprintCallable, Category = "Quest")
    void ProgressQuest(const FString& QuestID, int32 StepIndex);

    UFUNCTION(BlueprintCallable, Category = "Quest")
    void CompleteQuest(const FString& QuestID);

    UFUNCTION(BlueprintCallable, Category = "Quest")
    TArray<FQuestData> GetActiveQuests() const;

    UFUNCTION(BlueprintCallable, Category = "Quest")
    FQuestData GetQuestData(const FString& QuestID) const;

private:
    UPROPERTY()
    TMap<FString, FQuestData> QuestDatabase;

    UPROPERTY()
    TArray<FString> ActiveQuests;
};
```

#### C++ - Combat System

```cpp
// FolcloreRPG/Source/FolcloreRPG/Public/Systems/CombatSystem.h
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Data/CharacterData.h"
#include "CombatSystem.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_FourParams(FOnCombatDamage, 
    AActor*, Attacker, 
    AActor*, Target, 
    float, Damage, 
    bool, bIsCritical);

DECLARE_DYNAMIC_MULTICAST_DELEGATE_Two_Params(FOnCombatRound, AActor*, Attacker, AActor*, Defender);

UCLASS()
class FOLCLORE_API ACombatSystem : public AActor
{
    GENERATED_BODY()

public:
    ACombatSystem();

    UPROPERTY(BlueprintAssignable, Category = "Combat")
    FOnCombatDamage OnCombatDamage;

    UPROPERTY(BlueprintAssignable, Category = "Combat")
    FOnCombatRound OnCombatRound;

    UFUNCTION(BlueprintCallable, Category = "Combat")
    float CalculateDamage(AActor* Attacker, AActor* Defender, bool& bOutCritical);

    UFUNCTION(BlueprintCallable, Category = "Combat")
    void ExecuteAttack(AActor* Attacker, AActor* Defender);

    UFUNCTION(BlueprintCallable, Category = "Combat")
    void ExecuteCombatRound(AActor* Player, AActor* Enemy);

    UFUNCTION(BlueprintCallable, Category = "Combat")
    float GetAttackPower(AActor* Attacker) const;

    UFUNCTION(BlueprintCallable, Category = "Combat")
    float GetDefensePower(AActor* Defender) const;

private:
    // Combat mechanics
    const float CRITICAL_CHANCE = 0.20f;    // 20%
    const float CRITICAL_MULTIPLIER = 1.5f; // 1.5x damage
    const float BASE_DAMAGE = 15.0f;
};
```

---

## 🎮 FASE 4 - PARTE 3: BLUEPRINTS & UI (Semana 5-6)

### 4.4 Blueprint Architecture

#### Main Character Blueprint

```
BP_Player (Character)
├─ Components
│  ├─ Capsule Component (Root)
│  ├─ Skeletal Mesh (Character Model)
│  ├─ Inventory Component (Custom)
│  ├─ Stats Component (Custom)
│  └─ Particle System (Buffs Visual)
├─ Events
│  ├─ Event BeginPlay
│  │  └─ Initialize Player Stats
│  ├─ Event Take Damage
│  │  └─ Update Health / Check Death
│  └─ Event On Death
│     └─ Open Game Over Screen
├─ Functions
│  ├─ Move Forward/Right
│  ├─ TakeDamage (override)
│  ├─ Heal
│  ├─ GainExperience
│  └─ AddItemToInventory
└─ Variables
   ├─ PlayerStats (FPlayerStats)
   ├─ Inventory (TArray<FInventoryItem>)
   └─ CurrentBiome (EBiome)
```

#### NPC Blueprint (Reusable)

```
BP_NPCBase (Character)
├─ Components
│  ├─ Skeletal Mesh
│  ├─ Dialogue Widget
│  └─ Health Bar Widget
├─ Events
│  ├─ Event BeginPlay
│  │  └─ Load NPC Data from Data Table
│  └─ Event Interact
│     └─ Show Dialogue Options
├─ Functions
│  ├─ ShowDialogue
│  ├─ StartCombat
│  ├─ TakeDamage
│  └─ Die
└─ Variables
   ├─ NPCData (FNPCData)
   ├─ CurrentHealth (float)
   ├─ Faction (EFaction)
   └─ IsInCombat (bool)
```

#### UI - Main HUD

```
WBP_MainHUD (Widget)
├─ Canvas Panel
│  ├─ Left Panel (Stats)
│  │  ├─ Level Display
│  │  ├─ XP Bar
│  │  ├─ Health Bar
│  │  ├─ Mana Bar
│  │  └─ Inventory Button
│  ├─ Center Panel (Main Viewport)
│  │  └─ Game World
│  ├─ Right Panel (Info)
│  │  ├─ Reputation Display
│  │  ├─ Active Quest
│  │  ├─ Map
│  │  └─ Log
│  └─ Bottom Panel (Actions)
│     ├─ Movement Controls
│     ├─ Interaction Buttons
│     └─ System Menu
```

---

## 🌍 FASE 4 - PARTE 4: CONTEÚDO & MIGRAÇÃO DE DADOS (Semana 7)

### 4.5 Importação de Dados JSON

#### Python Migration Script (Atualizado)

```python
# tools/migrate_to_unreal.py

import json
import os
import subprocess
from pathlib import Path

class UnrealMigrator:
    def __init__(self, unreal_project_path):
        self.project_path = Path(unreal_project_path)
        self.content_path = self.project_path / "Content"
        self.shared_data_path = Path("../../shared")
    
    def migrate_quests(self):
        """Convert shared/quests/ JSONs to Unreal Data Assets"""
        quests_dir = self.shared_data_path / "quests"
        output_dir = self.content_path / "Data" / "Quests"
        
        for quest_file in quests_dir.glob("*.json"):
            with open(quest_file, 'r', encoding='utf-8') as f:
                quest_data = json.load(f)
            
            # Generate Unreal Data Asset format
            unreal_format = self._convert_quest_to_unreal(quest_data)
            
            output_file = output_dir / f"{quest_file.stem}.json"
            with open(output_file, 'w', encoding='utf-8') as f:
                json.dump(unreal_format, f, indent=2, ensure_ascii=False)
            
            print(f"✓ Migrated quest: {quest_file.stem}")
    
    def migrate_npcs(self):
        """Convert shared/npcs/ JSONs to Unreal Data Tables"""
        npcs_dir = self.shared_data_path / "npcs"
        output_dir = self.content_path / "Data" / "NPCs"
        
        for npc_file in npcs_dir.glob("*.json"):
            with open(npc_file, 'r', encoding='utf-8') as f:
                npc_data = json.load(f)
            
            unreal_format = self._convert_npc_to_unreal(npc_data)
            
            output_file = output_dir / f"{npc_file.stem}.json"
            with open(output_file, 'w', encoding='utf-8') as f:
                json.dump(unreal_format, f, indent=2, ensure_ascii=False)
            
            print(f"✓ Migrated NPC: {npc_file.stem}")
    
    def migrate_items(self):
        """Convert shared/items/ to Unreal Item Definitions"""
        items_dir = self.shared_data_path / "items"
        output_dir = self.content_path / "Data" / "Items"
        
        for item_file in items_dir.glob("*.json"):
            with open(item_file, 'r', encoding='utf-8') as f:
                item_data = json.load(f)
            
            unreal_format = self._convert_item_to_unreal(item_data)
            
            output_file = output_dir / f"{item_file.stem}.json"
            with open(output_file, 'w', encoding='utf-8') as f:
                json.dump(unreal_format, f, indent=2, ensure_ascii=False)
            
            print(f"✓ Migrated item: {item_file.stem}")
    
    def _convert_quest_to_unreal(self, web_format):
        """Convert web quest format to Unreal"""
        return {
            "QuestID": web_format.get("id"),
            "Title": web_format.get("title"),
            "Description": web_format.get("description"),
            "Biome": web_format.get("biome"),
            "Steps": [
                {
                    "StepType": step.get("type").upper(),
                    "Description": step.get("description"),
                    "TargetAmount": step.get("amount", 1)
                }
                for step in web_format.get("steps", [])
            ],
            "RewardXP": web_format.get("rewards", {}).get("xp", 100),
            "RewardItem": web_format.get("rewards", {}).get("item"),
        }
    
    def _convert_npc_to_unreal(self, web_format):
        """Convert web NPC format to Unreal"""
        return {
            "NPCName": web_format.get("name"),
            "Level": web_format.get("level"),
            "Health": web_format.get("health"),
            "MaxHealth": web_format.get("health"),
            "Attack": web_format.get("attack", 10),
            "Defense": web_format.get("defense", 5),
            "Biome": web_format.get("biome"),
            "Faction": web_format.get("faction"),
            "Dialogues": web_format.get("dialogues", []),
            "Drops": web_format.get("drops", [])
        }
    
    def _convert_item_to_unreal(self, web_format):
        """Convert web item format to Unreal"""
        rarity_map = {
            "comum": "Common",
            "raro": "Rare",
            "epico": "Epic",
            "lendario": "Legendary"
        }
        
        return {
            "ItemID": web_format.get("id"),
            "DisplayName": web_format.get("name"),
            "Description": web_format.get("description"),
            "Type": web_format.get("type").upper(),
            "Rarity": rarity_map.get(web_format.get("rarity", "comum")),
            "Value": web_format.get("value", 0)
        }
    
    def run_all_migrations(self):
        """Execute all migrations"""
        print("🚀 Starting Unreal Migration...")
        self.migrate_quests()
        self.migrate_npcs()
        self.migrate_items()
        print("✅ Migration complete!")

if __name__ == "__main__":
    unreal_path = "C:\\Users\\MATHEUS\\Documents\\UnrealProjects\\FolcloreRPG"
    migrator = UnrealMigrator(unreal_path)
    migrator.run_all_migrations()
```

### 4.6 Mapa das Biomas

```
Level_Amazonia
├─ Landscape (Terreno)
├─ Foliage (Vegetação)
├─ NPCs (Saci, Iara, Curupira)
├─ Spawn Points
└─ Interactables

Level_CaatingaFloresta
├─ Landscape (Seco)
├─ NPCs (Boitatá, Mula-Sem-Cabeça)
└─ Environmental Hazards

Level_Cerrado
├─ Landscape (Savana)
├─ NPCs (Lobisomem)
└─ Dynamic Weather

Level_MataAtlantica / Level_Pantanal
├─ New Environments
├─ New NPCs (futuro)
└─ Unique Mechanics
```

---

## 🎬 FASE 4 - PARTE 5: FEATURES AVANÇADAS (Semana 8-10)

### 4.7 Novas Features Sugeridas para Unreal

#### 🎥 A. Sistema de Câmera Dinâmica

```cpp
// TPS (Third Person) + Strategic Camera
// - Câmera segue player com lag suave
// - Zoom dinâmico baseado em combate
// - Câmera fixa em pontos de interesse estratégicos
// - Boss fights com câmera cinemática

UCLASS()
class ACombatCamera : public AActor
{
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    float CameraLagSpeed = 5.0f;

    UFUNCTION(BlueprintCallable)
    void SetCombatMode(AActor* Enemy);

    UFUNCTION(BlueprintCallable)
    void ZoomIn(float ZoomSpeed);

    UFUNCTION(BlueprintCallable)
    void PlayCinematic(ESequenceType SequenceType);
};
```

#### ⚔️ B. Sistema de Combate Avançado

```
Ataque Especial (Skill System)
├─ Golpe Básico (Auto)
├─ Golpe Especial (Cooldown)
├─ Magia/Encantamento (Mana)
├─ Defesa/Esquiva (Stance)
└─ Item Especial (Consumível)

Stats Dinâmicos
├─ Buff/Debuff System
├─ Equipment System (Armas, Armaduras)
├─ Level Scaling (Difficulty Ajustado)
└─ Elemental Weakness (Fogo, Água, Natureza)
```

#### 🌟 C. Sistema de Progressão Épico

```
Leveling Tiers
├─ Level 1-10: Novato
├─ Level 11-25: Aventureiro
├─ Level 26-50: Herói
└─ Level 51-100: Lenda

Classe System (Futuro)
├─ Guerreiro (Defesa Alta)
├─ Mago (Magia Alta)
├─ Criminoso (Velocidade Alta)
└─ Xamã (Reputação Alta)

Talent Tree (Customização)
├─ Ramo de Força
├─ Ramo de Magia
└─ Ramo de Sabedoria
```

#### 🎭 D. Sistema de Diálogos Ramificados

```cpp
USTRUCT(BlueprintType)
struct FDialogueNode
{
    GENERATED_USTRUCT_BODY()

    UPROPERTY(BlueprintReadWrite)
    FString DialogueText;

    UPROPERTY(BlueprintReadWrite)
    TArray<FString> ResponseOptions;

    UPROPERTY(BlueprintReadWrite)
    TArray<int32> NextNodeIndices;

    UPROPERTY(BlueprintReadWrite)
    EFaction ReputationImpact;

    UPROPERTY(BlueprintReadWrite)
    int32 ReputationAmount;
};

UCLASS()
class UDialogueSystem : public UWorldSubsystem
{
    UFUNCTION(BlueprintCallable)
    void StartDialogue(AActor* NPC, const FString& DialogueID);

    UFUNCTION(BlueprintCallable)
    void SelectResponse(int32 ResponseIndex);

    UFUNCTION(BlueprintCallable)
    FDialogueNode GetCurrentNode() const;
};
```

#### 🏆 E. Sistema de Achievements & Milestones

```
Achievements
├─ Story Achievements (Quests completadas)
├─ Combat Achievements (Kills, Crits)
├─ Exploration Achievements (Locais visitados)
├─ Social Achievements (Reputação)
└─ Challenge Achievements (Dificuldade customizada)

Rewards
├─ XP Bonus
├─ Special Items
├─ Cosmetics (Skins, Emotes)
└─ Leaderboard Ranking
```

#### 🎮 F. Pixel Streaming (Multiplataforma)

```
Servidor Unreal com Streaming
├─ Cliente Web (Chrome/Firefox)
├─ Cliente Mobile (iOS/Android via Browser)
├─ Cliente Desktop (Standalone)
└─ Xbox Cloud Gaming (Futuro)

Setup
1. Pixel Streaming Plugin (Unreal)
2. Signaling Server (Node.js)
3. TURN Server (Video Call Integration)
4. CDN para Deploy Global
```

#### 🌐 G. Multiplayer & Social

```
Co-op Questing
├─ 2-4 Players em missões
├─ Loot sharing
└─ Cross-faction cooperation

PvP Arena
├─ 1v1 Duels
├─ 2v2 Battles
└─ Leaderboards

Guild System
├─ Player Clãs
├─ Guild Headquarters
├─ Guild Wars (Futuro)
└─ Treasury & Perks
```

#### 🎨 H. Visual Enhancements

```
Gráficos 3D Avançados
├─ Character Models (High-Poly)
├─ Skeletal Animations (Combat, Emotes)
├─ Cloth Simulation (Roupa dinâmica)
├─ Hair Dynamics
└─ Particle Effects (Niagara)

Lighting & Post-Processing
├─ Real-time Global Illumination
├─ Dynamic Shadows
├─ Bloom & Tone Mapping
├─ Depth of Field (Cinemático)
└─ Color Grading (Bioma-specific)
```

#### 🔊 I. Áudio Imersivo

```
Music System
├─ Tema Principal (Menu)
├─ Exploration Themes (Bioma-specific)
├─ Combat Theme (Intensity Scaling)
├─ Boss Themes (Épico & Dinâmico)
└─ Victory/Defeat Stings

Sound Effects
├─ Footsteps (Surface-dependent)
├─ Combat Sounds (Impact, Swing)
├─ Ambiente (Wind, Water, Creatures)
├─ Voice Acting (NPCs)
└─ UI Sounds (Buttons, Notifications)

Audio 3D
├─ Spatial Audio (HRTF)
├─ Echo & Reverb (Environment)
└─ Doppler Effect
```

#### 🌍 J. Mundo Dinâmico

```
Weather System
├─ Dynamic Rain / Thunder
├─ Temperature Affects Player
├─ Visibility Changes
└─ Monster Spawning Patterns

Time Cycle
├─ Day/Night (24 min = 1 day)
├─ Different Creatures (Nocturnal)
├─ Quest Availability (Time-locked)
└─ NPC Schedules (Daily Routines)

NPC AI Melhorado
├─ Daily Routines (Wake, Work, Sleep)
├─ Relationship Memory (Quest History)
├─ Faction Hostility (Dynamic)
├─ Patrol Patterns (Investigation)
└─ Gossip System (Information Spread)
```

---

## ✅ FASE 4 - PARTE 6: CHECKLIST & TESTING

### 4.8 Checklist de Implementação

```
SETUP & INFRASTRUCTURE
├─ [ ] Unreal Project criado (v5.3+)
├─ [ ] Directory structure configurada
├─ [ ] Git repository inicializado
├─ [ ] CI/CD pipeline configurado
└─ [ ] Documentation repository

C++ SYSTEMS
├─ [ ] Character class implementada
├─ [ ] NPC base class implementada
├─ [ ] Combat system (CalculateDamage, Attack)
├─ [ ] Quest system (Start, Progress, Complete)
├─ [ ] Reputation system (Add/Get)
├─ [ ] Inventory system
├─ [ ] Save game system
└─ [ ] Game mode & controller

BLUEPRINTS
├─ [ ] BP_Player criado e testado
├─ [ ] BP_NPC_Base criado (reutilizável)
├─ [ ] BP_Saci-BP_MulaSemCabeca (6 NPCs)
├─ [ ] BP_CombatController
├─ [ ] BP_GameMode
├─ [ ] BP_HUD
└─ [ ] Todas com eventos testados

LEVEL DESIGN
├─ [ ] Level_MainMenu criado
├─ [ ] Level_Amazonia completa
├─ [ ] Level_Caatinga completa
├─ [ ] Level_Cerrado completa
├─ [ ] Level_MataAtlantica completa
├─ [ ] Level_Pantanal completa
└─ [ ] Teleportation system entre maps

DATA MIGRATION
├─ [ ] Migration script converso quests
├─ [ ] NPCs importadas como data tables
├─ [ ] Items definidas corretamente
├─ [ ] World map estruturada
└─ [ ] Biome data importada

UI/UX
├─ [ ] Main HUD (WBP_MainHUD)
├─ [ ] Combat UI (WBP_CombatHUD)
├─ [ ] Inventory UI (WBP_InventoryScreen)
├─ [ ] Menu Screen (WBP_MainMenu)
├─ [ ] Dialogue UI (WBP_DialogueBox)
├─ [ ] Pause Menu (WBP_PauseMenu)
├─ [ ] Settings Menu (WBP_SettingsMenu)
└─ [ ] HUD Animation/Feedback

GAMEPLAY SYSTEMS
├─ [ ] Quest system fully functional
├─ [ ] Combat mechanics working
├─ [ ] Reputation tracking
├─ [ ] Inventory management
├─ [ ] Save/Load system
├─ [ ] Level progression
├─ [ ] XP system with leveling
└─ [ ] Death/Respawn mechanics

AUDIO
├─ [ ] Background music looping
├─ [ ] Combat SFX integrated
├─ [ ] UI sounds implemented
├─ [ ] NPC voice lines (placeholder)
└─ [ ] Audio 3D positioning

POLISH & OPTIMIZATION
├─ [ ] Performance profiling
├─ [ ] Memory optimization
├─ [ ] Loading time < 5 seconds
├─ [ ] 60 FPS target (min 30)
├─ [ ] Resolution scaling
├─ [ ] Graphics settings menu
└─ [ ] Platform-specific optimization

TESTING
├─ [ ] Unit tests para sistemas
├─ [ ] Integration tests
├─ [ ] Gameplay scenarios
├─ [ ] Combat balancing QA
├─ [ ] Edge case testing
├─ [ ] Cross-platform testing
├─ [ ] Performance benchmarks
└─ [ ] User acceptance testing

MULTIPLAYER/STREAMING
├─ [ ] Pixel Streaming plugin configured
├─ [ ] Signaling server setup
├─ [ ] Testing via web browser
├─ [ ] Mobile compatibility check
├─ [ ] Cloud gaming integration (optional)
└─ [ ] Latency optimization
```

### 4.9 Testing Plan

```
Unit Tests
├─ Combat calculations
├─ Damage formula verification
├─ XP gain calculation
├─ Reputation changes
└─ Inventory logic

Integration Tests
├─ Quest progression
├─ NPC combat encounters
├─ Saving/Loading gameplay state
├─ UI responsiveness
└─ Data loading from JSON

QA Testing
├─ Balancing (Difficulty progression)
├─ Bug hunting (Edge cases)
├─ Performance testing (Profiling)
├─ Gameplay scenarios
└─ Cross-platform compatibility

Performance Targets
├─ 60 FPS (Target) / 30 FPS (Min)
├─ < 2GB RAM usage
├─ < 5s loading time
├─ < 50MB package size
└─ Network latency < 100ms
```

---

## 📅 LINHA DO TEMPO DETALHADA

```
WEEK 1-2: Planning & Setup
├─ Analyze Web Code Architecture
├─ Create Unreal Project Structure
├─ Setup C++ framework
└─ Version control setup

WEEK 3-4: Core Systems C++
├─ Implement Character classes
├─ Build Combat System
├─ Create Quest System
├─ Develop Reputation tracker
└─ Set up Save System

WEEK 5-6: Blueprints & UI
├─ Character blueprints
├─ NPC blueprints (reusable)
├─ UI framework (UMG)
├─ HUD elements
└─ Dialogue system

WEEK 7: Data Migration
├─ Python migration script
├─ Import quests
├─ Import NPCs
├─ Import items
└─ Validate data integrity

WEEK 8-9: Levels & Content
├─ Build 5 biome levels
├─ Place NPCs & spawns
├─ Create quest markers
├─ Setup travel system
└─ Add environmental detail

WEEK 10: Features & Polish
├─ Implement advanced features
├─ Audio integration
├─ Visual effects
├─ Optimization pass
└─ Balance gameplay

WEEK 11-12: Testing & Release
├─ QA testing
├─ Bug fixing
├─ Performance optimization
├─ Documentation
└─ Release Alpha 1.0
```

---

## 💡 DICAS & MELHORES PRÁTICAS

### Evitar Mistakes Comuns

```
DON'T ❌
- Usar Blueprint puro (Slower iterations)
- Misturar C++ e Blueprint sem padrão claro
- Não usar source control adequadamente
- Ignorar performance desde o início

DO ✅
- Use C++ para systems, BP para tweaking
- Seguir padrão naming (BP_, APawn_, etc)
- Commit frequentemente com mensagens claras
- Profile early and often
```

### Recursos Recomendados

```
Documentação
├─ Unreal Engine Official Docs
├─ Community Resources (YouTube tutorials)
├─ GitHub repositories (Open source UE games)
└─ Marketplace (Code samples)

Editor Setup
├─ Visual Studio Community (Free C++ IDE)
├─ VS Code Extension (UE4/UE5 support)
├─ Rider (JetBrains IDE - Paid)
└─ Git integration

Plugins Úteis
├─ Pixel Streaming
├─ Enhanced Input System
├─ Niagara (Particles)
├─ UMG (UI)
└─ MetaHuman (Character creation)
```

---

## 🚀 CONCLUSÃO

Este plano oferece:

✅ **Arquitetura clara** - C++ systems + Blueprint tweaking  
✅ **Data migration automática** - Python script pronto  
✅ **Advanced features** - Multiplayer, streaming, AI  
✅ **Timeline realista** - 10-12 semanas para Alpha  
✅ **Quality assurance** - Testing strategy incluída  

**Próximo passo:** Execute semanas 1-2 (Planning & Setup) ✨

---

**Versão**: 4.0 - Unreal Migration Plan  
**Status**: Pronto para Iniciar  
**Data**: Abril 2026
