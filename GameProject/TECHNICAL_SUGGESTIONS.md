# ⚙️ SUGESTÕES TÉCNICAS & OPTIMIZATION GUIDE

## 🎯 MIGRAÇÃO: JAVASCRIPT → C++ / BLUEPRINTS

### Mapeamento Direto de Código

#### 1. Player.js → C++ Character Class

**ANTES (JavaScript):**
```javascript
class Player {
    constructor() {
        this.nivel = 1;
        this.xp = 0;
        this.health = 100;
        this.maxHealth = 100;
        this.inventario = [];
    }

    ganharXP(amount) {
        this.xp += amount;
        if (this.xp >= this.xpParaProxLevel()) {
            this.levelUp();
        }
    }

    levelUp() {
        this.nivel++;
        this.maxHealth += 10;
        this.health = this.maxHealth;
    }

    tomarDano(damage) {
        this.health = Math.max(0, this.health - damage);
        if (this.health <= 0) {
            this.morrer();
        }
    }
}
```

**DEPOIS (C++):**
```cpp
// FolcloreRPG/Source/FolcloreRPG/Public/Character/FolcloreCharacter.h
#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "InputActionValue.h"
#include "Data/CharacterData.h"
#include "FolcloreCharacter.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FOnHealthChanged, float, NewHealth, float, MaxHealth);
DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FOnLevelUp, int32, NewLevel, int32, NewMaxHealth);

UCLASS()
class FOLCLORE_API AFolcloreCharacter : public ACharacter
{
    GENERATED_BODY()

public:
    AFolcloreCharacter();

    virtual void BeginPlay() override;
    virtual void Tick(float DeltaTime) override;

    // Properties
    UPROPERTY(BlueprintReadWrite, VisibleAnywhere, Category = "Stats")
    FPlayerStats PlayerStats;

    UPROPERTY(BlueprintAssignable, Category = "Events")
    FOnHealthChanged OnHealthChanged;

    UPROPERTY(BlueprintAssignable, Category = "Events")
    FOnLevelUp OnLevelUp;

    // Methods
    UFUNCTION(BlueprintCallable, Category = "Player")
    void GainXP(float Amount);

    UFUNCTION(BlueprintCallable, Category = "Player")
    void LevelUp();

    UFUNCTION(BlueprintCallable, Category = "Player")
    void TakeDamage(float Damage);

    UFUNCTION(BlueprintCallable, Category = "Player")
    void Heal(float Amount);

    UFUNCTION(BlueprintCallable, Category = "Player")
    void Die();

    UFUNCTION(BlueprintCallable, Category = "Inventory")
    void AddItemToInventory(class AItem* Item);

    UFUNCTION(BlueprintCallable, Category = "Inventory")
    void RemoveItemFromInventory(class AItem* Item);

private:
    UPROPERTY(EditAnywhere, Category = "Player|XP")
    float XPPerLevel = 100.0f;

    UFUNCTION()
    void OnHealthChanged_Internal();

    UFUNCTION()
    void OnDeath();
};
```

**IMPLEMENTAÇÃO (CPP):**
```cpp
// FolcloreRPG/Source/FolcloreRPG/Private/Character/FolcloreCharacter.cpp
#include "Character/FolcloreCharacter.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "Camera/CameraComponent.h"

AFolcloreCharacter::AFolcloreCharacter()
{
    PrimaryActorTick.TickInterval = 0.016f; // 60 FPS
    
    // Disable default spawning
    bUseControllerRotationPitch = false;
    bUseControllerRotationYaw = false;
    bUseControllerRotationRoll = false;

    // Configure character movement
    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->MaxWalkSpeed = 600.0f;
    GetCharacterMovement()->MaxAcceleration = 2048.0f;
}

void AFolcloreCharacter::BeginPlay()
{
    Super::BeginPlay();

    // Initialize player stats
    PlayerStats.Level = 1;
    PlayerStats.Experience = 0.0f;
    PlayerStats.Health = PlayerStats.MaxHealth;
    PlayerStats.Mana = PlayerStats.MaxMana;

    // Bind delegates
    OnHealthChanged.AddDynamic(this, &AFolcloreCharacter::OnHealthChanged_Internal);
}

void AFolcloreCharacter::GainXP(float Amount)
{
    PlayerStats.Experience += Amount;
    
    float XPRequired = PlayerStats.Level * XPPerLevel;
    
    while (PlayerStats.Experience >= XPRequired)
    {
        PlayerStats.Experience -= XPRequired;
        LevelUp();
        XPRequired = PlayerStats.Level * XPPerLevel;
    }
}

void AFolcloreCharacter::LevelUp()
{
    PlayerStats.Level++;
    PlayerStats.MaxHealth += 10.0f;
    PlayerStats.Health = PlayerStats.MaxHealth;
    PlayerStats.MaxMana += 5.0f;
    PlayerStats.Mana = PlayerStats.MaxMana;

    OnLevelUp.Broadcast(PlayerStats.Level, static_cast<int32>(PlayerStats.MaxHealth));
}

void AFolcloreCharacter::TakeDamage(float Damage)
{
    PlayerStats.Health = FMath::Max(0.0f, PlayerStats.Health - Damage);
    OnHealthChanged.Broadcast(PlayerStats.Health, PlayerStats.MaxHealth);

    if (PlayerStats.Health <= 0.0f)
    {
        Die();
    }
}

void AFolcloreCharacter::Heal(float Amount)
{
    PlayerStats.Health = FMath::Min(PlayerStats.MaxHealth, PlayerStats.Health + Amount);
    OnHealthChanged.Broadcast(PlayerStats.Health, PlayerStats.MaxHealth);
}

void AFolcloreCharacter::Die()
{
    UE_LOG(LogTemp, Warning, TEXT("Player died!"));
    OnDeath();
    // Show game over screen, respawn logic, etc.
}

void AFolcloreCharacter::AddItemToInventory(class AItem* Item)
{
    if (Item)
    {
        // Add to inventory array
        // Update UI
    }
}

void AFolcloreCharacter::OnHealthChanged_Internal()
{
    // Called when health changes - trigger UI updates
}
```

---

#### 2. Combat.js → Combat Component

**ANTES (JavaScript):**
```javascript
class Combat {
    calculateDamage(attacker, defender) {
        const baseDamage = attacker.attack;
        const isCritical = Math.random() < 0.20; // 20% crit chance
        const multiplier = isCritical ? 1.5 : 1.0;
        
        const variance = baseDamage * 0.1;
        const finalDamage = (baseDamage + 
                           Math.random() * variance - variance / 2) * multiplier;
        
        return { damage: finalDamage, isCritical };
    }

    playerAttack(player, enemy) {
        const { damage, isCritical } = this.calculateDamage(player, enemy);
        enemy.tomarDano(damage);
        return { damage, isCritical };
    }
}
```

**DEPOIS (C++):**
```cpp
// FolcloreRPG/Source/FolcloreRPG/Public/Systems/CombatComponent.h
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "CombatComponent.generated.h"

USTRUCT(BlueprintType)
struct FCombatResult
{
    GENERATED_USTRUCT_BODY()

    UPROPERTY(BlueprintReadWrite)
    float Damage = 0.0f;

    UPROPERTY(BlueprintReadWrite)
    bool bIsCritical = false;

    UPROPERTY(BlueprintReadWrite)
    FVector HitLocation = FVector::ZeroVector;
};

UCLASS(ClassGroup = (Custom), meta = (BlueprintSpawnableComponent))
class FOLCLORE_API UCombatComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UCombatComponent();

    virtual void BeginPlay() override;
    virtual void TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction) override;

    UFUNCTION(BlueprintCallable, Category = "Combat")
    FCombatResult CalculateDamage(AActor* Attacker, AActor* Defender);

    UFUNCTION(BlueprintCallable, Category = "Combat")
    void PerformAttack(AActor* Attacker, AActor* Target);

    UFUNCTION(BlueprintCallable, Category = "Combat")
    void PerformCombatRound(AActor* Player, AActor* Enemy);

private:
    UPROPERTY(EditAnywhere, Category = "Combat|Balance")
    float CriticalChance = 0.20f; // 20%

    UPROPERTY(EditAnywhere, Category = "Combat|Balance")
    float CriticalMultiplier = 1.5f;

    UPROPERTY(EditAnywhere, Category = "Combat|Balance")
    float DamageVariance = 0.1f;

    float GetAttackPower(AActor* Attacker) const;
    float GetDefensePower(AActor* Defender) const;
};
```

**IMPLEMENTAÇÃO:**
```cpp
#include "Systems/CombatComponent.h"
#include "Character/FolcloreCharacter.h"

UCombatComponent::UCombatComponent()
{
    PrimaryComponentTick.TickInterval = 0.1f;
    PrimaryComponentTick.bCanEverTick = true;
}

FCombatResult UCombatComponent::CalculateDamage(AActor* Attacker, AActor* Defender)
{
    FCombatResult Result;

    if (!Attacker || !Defender)
    {
        return Result;
    }

    // Get base attack power
    float AttackerPower = GetAttackPower(Attacker);
    float DefenderPower = GetDefensePower(Defender);

    // Calculate base damage
    float BaseDamage = AttackerPower - (DefenderPower * 0.5f);
    BaseDamage = FMath::Max(1.0f, BaseDamage); // Minimum 1 damage

    // Check for critical hit
    Result.bIsCritical = FMath::FRand() < CriticalChance;

    // Apply variance
    float VarianceAmount = BaseDamage * DamageVariance;
    float RandomVariance = FMath::FRandRange(-VarianceAmount, VarianceAmount);

    // Final damage calculation
    Result.Damage = BaseDamage + RandomVariance;
    
    if (Result.bIsCritical)
    {
        Result.Damage *= CriticalMultiplier;
    }

    return Result;
}

void UCombatComponent::PerformAttack(AActor* Attacker, AActor* Target)
{
    if (!Attacker || !Target)
    {
        return;
    }

    FCombatResult CombatResult = CalculateDamage(Attacker, Target);

    // Apply damage to target
    if (AFolcloreCharacter* TargetCharacter = Cast<AFolcloreCharacter>(Target))
    {
        TargetCharacter->TakeDamage(CombatResult.Damage);
    }

    // Play visual/audio effects
    // Trigger particle systems
    // Update UI indicators
}
```

---

#### 3. ReputationSystem.js → Reputation Component

**ANTES (JavaScript):**
```javascript
class ReputationSystem {
    constructor() {
        this.reputacoes = {
            "protetor": 0,
            "guardiao": 0,
            "criatura": 0,
            "sertao": 0
        };
    }

    addReputation(faction, amount) {
        if (this.reputacoes[faction] !== undefined) {
            this.reputacoes[faction] += amount;
        }
    }

    getRank(faction) {
        const rep = this.reputacoes[faction];
        if (rep >= 500) return "Aliado";
        if (rep >= 250) return "Amigo";
        if (rep >= 1) return "Conhecido";
        if (rep >= -250) return "Inimigo";
        return "Inimistaço";
    }
}
```

**DEPOIS (C++):**
```cpp
// FolcloreRPG/Source/FolcloreRPG/Public/Systems/ReputationComponent.h
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "Data/CharacterData.h"
#include "ReputationComponent.generated.h"

UENUM(BlueprintType)
enum class ERepRank : uint8
{
    Aliado = 0          UMETA(DisplayName = "Aliado"),
    Amigo = 1           UMETA(DisplayName = "Amigo"),
    Conhecido = 2       UMETA(DisplayName = "Conhecido"),
    Inimigo = 3         UMETA(DisplayName = "Inimigo"),
    Inimistaço = 4      UMETA(DisplayName = "Inimistaço")
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_ThreeParams(FOnReputationChanged, 
    EFaction, Faction, 
    int32, NewReputation, 
    ERepRank, NewRank);

UCLASS(ClassGroup = (Custom), meta = (BlueprintSpawnableComponent))
class FOLCLORE_API UReputationComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UReputationComponent();

    virtual void BeginPlay() override;

    UPROPERTY(BlueprintAssignable, Category = "Reputation")
    FOnReputationChanged OnReputationChanged;

    UFUNCTION(BlueprintCallable, Category = "Reputation")
    void AddReputation(EFaction Faction, int32 Amount);

    UFUNCTION(BlueprintCallable, Category = "Reputation")
    int32 GetReputation(EFaction Faction) const;

    UFUNCTION(BlueprintCallable, Category = "Reputation")
    ERepRank GetRank(EFaction Faction) const;

    UFUNCTION(BlueprintCallable, Category = "Reputation")
    void ResetReputation(EFaction Faction);

    UFUNCTION(BlueprintCallable, Category = "Reputation")
    TMap<EFaction, int32> GetAllReputations() const { return Reputations; }

private:
    UPROPERTY(SaveGame, EditAnywhere, Category = "Reputation")
    TMap<EFaction, int32> Reputations;

    UPROPERTY(EditAnywhere, Category = "Reputation|Thresholds")
    int32 AliadoThreshold = 500;

    UPROPERTY(EditAnywhere, Category = "Reputation|Thresholds")
    int32 AmigoThreshold = 250;

    UPROPERTY(EditAnywhere, Category = "Reputation|Thresholds")
    int32 ConhecidoThreshold = 1;

    UPROPERTY(EditAnywhere, Category = "Reputation|Thresholds")
    int32 InimigoThreshold = -250;
};
```

**IMPLEMENTAÇÃO:**
```cpp
#include "Systems/ReputationComponent.h"

UReputationComponent::UReputationComponent()
{
    PrimaryComponentTick.bCanEverTick = false;
}

void UReputationComponent::BeginPlay()
{
    Super::BeginPlay();

    // Initialize reputations
    Reputations.Add(EFaction::FlorestProtector, 0);
    Reputations.Add(EFaction::WaterGuardian, 0);
    Reputations.Add(EFaction::NightCreature, 0);
    Reputations.Add(EFaction::SerradoSpirit, 0);
}

void UReputationComponent::AddReputation(EFaction Faction, int32 Amount)
{
    if (Reputations.Contains(Faction))
    {
        Reputations[Faction] += Amount;
        
        ERepRank NewRank = GetRank(Faction);
        OnReputationChanged.Broadcast(Faction, Reputations[Faction], NewRank);
        
        UE_LOG(LogTemp, Warning, TEXT("Faction %d reputation changed to %d"), 
            static_cast<int32>(Faction), Reputations[Faction]);
    }
}

ERepRank UReputationComponent::GetRank(EFaction Faction) const
{
    if (!Reputations.Contains(Faction))
    {
        return ERepRank::Conhecido;
    }

    int32 RepAmount = Reputations[Faction];

    if (RepAmount >= AliadoThreshold)        return ERepRank::Aliado;
    if (RepAmount >= AmigoThreshold)         return ERepRank::Amigo;
    if (RepAmount >= ConhecidoThreshold)     return ERepRank::Conhecido;
    if (RepAmount >= InimigoThreshold)       return ERepRank::Inimigo;
    
    return ERepRank::Inimistaço;
}
```

---

### Performance Optimization Tips

#### 1. Memory Management

```cpp
// ✅ DO: Use smart pointers
class UMySystem : public UActorComponent
{
private:
    TUniquePtr<FData> MyData;
    TSharedPtr<FHandler> SharedHandler;
};

// ❌ DON'T: Manual new/delete
class UBadSystem : public UActorComponent
{
private:
    FData* MyData = new FData(); // Memory leak risk!
};
```

#### 2. Caching & Lookups

```cpp
// ✅ DO: Cache expensive lookups
class ACombatSystem : public AActor
{
private:
    UPROPERTY()
    class AFolcloreCharacter* PlayerCharacter = nullptr;

    virtual void BeginPlay() override
    {
        // Cache the player once
        PlayerCharacter = GetWorld()->SpawnActor<AFolcloreCharacter>();
    }
};

// ❌ DON'T: Lookup every frame
void AEnemy::Tick(float DeltaTime)
{
    // FindObject is SLOW!
    AFolcloreCharacter* Player = GetWorld()->SpawnActor<AFolcloreCharacter>();
}
```

#### 3. Async Loading

```cpp
// Load assets asynchronously to prevent frame drops
FStreamableManager& StreamableManager = UAssetManager::GetStreamableManager();
StreamableManager.RequestAsyncLoad(
    AssetsToLoad,
    FStreamableDelegate::CreateUObject(this, &UActor::OnAssetsLoaded)
);
```

---

### Replication for Networking (Multiplayer)

```cpp
// Prepare for future multiplayer with network replication

class AFolcloreCharacter : public ACharacter
{
public:
    virtual void GetLifetimeReplicatedProps(TArray<FLifetimeProperty>& OutLifetimeProps) const override;

private:
    UPROPERTY(Replicated)
    FPlayerStats PlayerStats;

    UPROPERTY(Replicated)
    float Health;
};

void AFolcloreCharacter::GetLifetimeReplicatedProps(TArray<FLifetimeProperty>& OutLifetimeProps) const
{
    Super::GetLifetimeReplicatedProps(OutLifetimeProps);
    
    DOREPLIFETIME(AFolcloreCharacter, PlayerStats);
    DOREPLIFETIME(AFolcloreCharacter, Health);
}
```

---

## 🎨 UI MAPPING: Web → Unreal

### HUD Layout Conversion

```
Web (3-Panel Layout)              Unreal (UMG - Canvas)
────────────────────────────────────────────────────

LEFT STATS PANEL:
├─ Level/XP                    →   WBP_StatsPanel
├─ Health Bar                  →   UProgressBar Widget
├─ Mana Bar                    →   UProgressBar Widget
└─ Inventory Button            →   UButton Widget

CENTER VIEWPORT:
└─ Game Canvas                 →   Game World View (Default)

RIGHT INFO PANEL:
├─ Active Quest                →   WBP_QuestPanel
├─ Reputation Display          →   WBP_ReputationPanel
├─ Map                         →   WBP_MiniMap
└─ Combat Log                  →   WBP_CombatLog

BOTTOM ACTION BAR:
├─ Movement Controls           →   Input System
├─ Ability Buttons             →   WBP_AbilityBar
└─ System Menu                 →   WBP_PauseMenu

FLOATING ELEMENTS:
├─ Damage Numbers              →   Floating Widget (Dissipates)
├─ Status Notifications        →   Toast Notifications
└─ Particle Effects            →   Niagara Emitters
```

### Blueprint Widget Creation

```
WBP_MainHUD (User Widget)
├─ Canvas Panel (Root)
│  ├─ C_LeftPanel (Vertical Box)
│  │  ├─ T_LevelDisplay (Text)
│  │  ├─ PB_XP (Progress Bar)
│  │  ├─ PB_Health (Progress Bar)
│  │  └─ BTN_Inventory (Button)
│  ├─ C_GameWorld (Overlay)
│  ├─ C_RightPanel (Vertical Box)
│  │  ├─ T_QuestTitle (Text)
│  │  ├─ PB_Reputation (Progress Bar)
│  │  └─ WBP_MiniMap (Widget)
│  └─ C_ActionBar (Horizontal Box)
│     ├─ BTN_Attack (Button)
│     ├─ BTN_Defend (Button)
│     └─ BTN_Menu (Button)
```

---

## 📊 BLUEPRINT DEBUGGING & PROFILING

### Performance Monitoring

```cpp
// Built-in Stat tracking
DECLARE_STATS_GROUP(TEXT("Folclore"), STATGROUP_Folclore, STATGROUP_Advanced);

DECLARE_DWORD_COUNTER_STAT(TEXT("Combat Calculations"), 
    STAT_CombatCalcs, STATGROUP_Folclore);

DECLARE_CYCLE_STAT(TEXT("Quest Processing"), 
    STAT_QuestProc, STATGROUP_Folclore);

// Usage
{
    SCOPE_CYCLE_COUNTER(STAT_QuestProc);
    ProcessQuest();
}
```

### Blueprint Debugging Tools

```
Available in Editor:
├─ Output Log (View → Output Log)
├─ Stat FPS (Console: stat fps)
├─ Stat Unit (Console: stat unit)
├─ Blueprint Debugger (Debug → Blueprint Debugger)
├─ Visual Logger (Tools → Visual Logger)
└─ Profiler (Window → Profiles)
```

---

## ⚡ QUICK WIN OPTIMIZATIONS

| Optimization | Impact | Effort |
|---|---|---|
| Use object pooling for particles | High | Medium |
| Implement LOD for characters | High | High |
| Reduce draw calls (batching) | High | Low |
| Cache calculations | Medium | Low |
| Use data-driven design | Medium | High |
| Implement streaming levels | Medium | High |
| Optimize audio sources | Low | Low |
| Reduce UI update frequency | Medium | Low |

---

## 🔧 DEVELOPMENT WORKFLOW

### Version Control Best Practices

```bash
# Initialize
git init
git remote add origin <your-repo>

# Feature Branch Workflow
git checkout -b feature/combat-system
git add .
git commit -m "feat(combat): Implement damage calculation"
git push origin feature/combat-system

# Create Pull Request
# → Code Review → Merge

# Commit Convention
feat:      New feature
fix:       Bug fix
docs:      Documentation
refactor:  Code structure changes
perf:      Performance improvements
test:      Test additions
chore:     Maintenance tasks
```

### Iterative Development
```
Week 1-2: MVP Features   → Test & Fix
Week 3-4: Content Pass   → Polish
Week 5-6: Features Pass  → Optimize
Week 7-8: Polish Pass    → QA
Week 9-10: Release Prep  → Marketing
```

---

**Próximos Passos:**
1. Criar novo projeto C++ no Unreal v5.3+
2. Executar Python migration script para dados
3. Começar com sistemas basics (Player, Combat)
4. Implementar UMG widgets iterativamente
5. Profile & optimize regularmente

🚀 **Hora de começar a migração!**
