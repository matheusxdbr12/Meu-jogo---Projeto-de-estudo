Claro! Você quer **converter o prompt original** (aquele enviado ao Gemini) em algo que possa ser usado diretamente **dentro do VSCode** (ou qualquer outra IDE/plataforma de desenvolvimento) para **auxiliar a programar o jogo** – não mais como um pedido para o Gemini, mas como um **guia, template ou conjunto de arquivos** que estruturem o desenvolvimento no seu editor.

Abaixo, forneço essa conversão prática. Você pode salvar estes conteúdos como arquivos no seu projeto.

---

## 1. Arquivo principal: `DEVELOPMENT_GUIDE.md` (para VSCode)

Coloque este arquivo na raiz do seu projeto. Ele serve como **documentação viva** e **checklist de desenvolvimento** integrado ao VSCode (use a extensão `Markdown Preview` ou `Todo Tree`).

```markdown
# 🎮 Jogo Folclore Brasileiro - Guia de Desenvolvimento Multi-motor

**Início:** Antigravity (low-code)  
**Migração futura:** Unity → Unreal Engine

## 📁 Estrutura de pastas recomendada (já pensando na migração)

```
/folclore-rpg/
├── antigravity/          # Código fonte para Antigravity
│   ├── scenes/           # Blocos de cena (.agscene ou similar)
│   ├── logic/            # Lógica visual exportada como JS (Antigravity permite JS customizado)
│   │   ├── player.js
│   │   ├── combat.js
│   │   ├── questSystem.js
│   │   └── saveSystem.js
│   ├── assets/           # Sprites, sons, JSONs
│   └── config.json       # Configurações do mundo (biomas, clima, etc.)
├── shared/               # Dados independentes de motor (reutilizáveis)
│   ├── quests/           # Arquivos .json de missões
│   ├── items/            # Itens e crafting
│   ├── npcs/             # Diálogos, stats de criaturas
│   └── worldMap/         # Layout do mundo aberto (tiles, coordenadas)
├── unity/                # (futuro) Projeto Unity
└── unreal/               # (futuro) Projeto Unreal
```

## ✅ Tarefas organizadas por fase (use `Ctrl+Shift+P` → "Todo Tree: List Todos")

### FASE 0 - Configuração do VSCode
- [X] Instalar extensões: `Todo Tree`, `JSON Tools`, `Live Server`, `Unity Tools`, `Unreal Engine Snippets`
- [X] Adicionar validação de JSON para quests e itens (criar schemas na pasta `.vscode/schemas/`)

### FASE 1 - Antigravity (MVP)
- [ ] Criar bioma inicial: Amazônia (10x10 chunks)
- [ ] Implementar 3 criaturas: Saci, Iara, Curupira (ver `shared/npcs/`)
- [ ] Sistema de combate básico (ataque/defesa/magia)
- [ ] Save/Load usando `localStorage` (simular nuvem depois)
- [ ] **Ver otimização**: streaming de chunks a cada 2 células

### FASE 2 - Refatoração para portabilidade
- [ ] Toda lógica de negócio em JS puro (sem APIs específicas do Antigravity)
- [ ] Criar wrapper `gameBridge.js` com funções como `renderizar()`, `playSound()`, `inputHandler()`
- [ ] Exportar todas as quests para JSON conforme schema abaixo

### FASE 3 - Migração para Unity
- [ ] Importar assets e JSONs da pasta `shared/`
- [ ] Reimplementar `gameBridge.js` como C# `GameManager`
- [ ] Usar ScriptableObjects para itens e diálogos

### FASE 4 - Migração para Unreal
- [ ] Converter dados via Python script (fornecido em `tools/`)
- [ ] Blueprints principais: `BP_Player`, `BP_QuestManager`, `BP_WorldStreaming`

---

## 🧩 Exemplo de schema JSON para quest (validação automática no VSCode)

Crie `.vscode/settings.json`:

```json
{
  "json.schemas": [
    {
      "fileMatch": ["/shared/quests/*.json"],
      "url": "./.vscode/schemas/questSchema.json"
    }
  ]
}
```

Arquivo `.vscode/schemas/questSchema.json`:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "id": { "type": "string" },
    "title": { "type": "string" },
    "biome": { "enum": ["Amazônia", "Cerrado", "Caatinga"] },
    "steps": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "description": { "type": "string" },
          "type": { "enum": ["combate", "coleta", "dialogo", "entrega"] },
          "targetId": { "type": "string" },
          "amount": { "type": "integer" }
        }
      }
    },
    "rewards": {
      "type": "object",
      "properties": {
        "xp": { "type": "integer" },
        "item": { "type": "string" }
      }
    }
  }
}
```

Exemplo de quest `shared/quests/curupira_ajuda.json`:

```json
{
  "id": "curupira_ajuda",
  "title": "O Enigma do Curupira",
  "biome": "Amazônia",
  "steps": [
    { "description": "Encontre a pegada virada para trás", "type": "coleta", "targetId": "pegada", "amount": 1 },
    { "description": "Derrote os caçadores ilegais", "type": "combate", "targetId": "cacador", "amount": 3 },
    { "description": "Ofereça cachaça ao Curupira", "type": "entrega", "targetId": "cachaca", "amount": 1 }
  ],
  "rewards": { "xp": 200, "item": "fragmento_floresta" }
}
```

---

## 🛠️ Script de automação para migração (Python – rode no VSCode com Code Runner)

Crie `tools/migrate_to_unity.py`:

```python
import json, os, shutil

# Converte pastas shared/ para estrutura da Unity
def convert_quests():
    os.makedirs("unity/Assets/Resources/Quests", exist_ok=True)
    for file in os.listdir("shared/quests"):
        if file.endswith(".json"):
            shutil.copy(f"shared/quests/{file}", f"unity/Assets/Resources/Quests/{file}")

# Gera um ScriptableObject C# para cada item
def generate_item_scriptable_objects():
    # ... (lógica para criar .cs baseado nos itens em shared/items)
    pass

if __name__ == "__main__":
    convert_quests()
    print("Migração preparada para Unity. Execute agora no Unity.")
```

---

## 🎨 Atalhos VSCode para produtividade

| Comando | Ação |
|---------|------|
| `Ctrl+Shift+B` | Executar tarefa de build (configurar em `.vscode/tasks.json`) |
| `F5` | Iniciar depuração (se tiver runtime do Antigravity via Live Server) |
| `Ctrl+Shift+P` "Create New Quest" | (Criar snippet customizado) |

Crie `.vscode/tasks.json`:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Antigravity Dev Server",
      "type": "shell",
      "command": "npx http-server antigravity/ -o",
      "group": "build",
      "problemMatcher": []
    }
  ]
}
```

---

## 🧠 Dicas para programação multi-motor dentro do VSCode

- Use **comentários com tags** para marcar código específico de cada motor:
  ```js
  // #ifdef ANTIGRAVITY
  //   código que só roda no Antigravity
  // #endif
  // #ifdef UNITY
  //   código para Unity (C# em mente)
  // #endif
  ```
- Mantenha a **lógica de jogo** (regras de combate, IA, progressão) completamente isolada em arquivos `.js` (ou `.cs` futuramente) que não tocam em renderização ou input.
- Use **eventos customizados** para desacoplar a engine do motor: `onPlayerMove`, `onDamageDealt`.

---

## 📚 Recursos úteis dentro do VSCode

- Extensão `Live Share` para trabalhar com equipe.
- `GitLens` para versionar cada fase da migração.
- `Draw.io Integration` para diagramar o fluxo de reputação (exigido no GDD original).

Agora você tem um **ambiente de desenvolvimento guiado** – não um prompt para IA, mas um **template executável** no VSCode. Basta seguir os checklists e preencher os JSONs.
```

---

## 2. Instrução de uso (para você, desenvolvedor)

1. Abra o VSCode na pasta raiz do seu projeto.
2. Crie os arquivos e pastas conforme a estrutura acima.
3. Copie o conteúdo de `DEVELOPMENT_GUIDE.md` para um arquivo de mesmo nome.
4. Siga os checklists (marque `[ ]` como `[x]` ao concluir).
5. Use os schemas JSON para validação automática das quests.
6. Rode os scripts de migração quando avançar de fase.

Se preferir outra IDE (WebStorm, Rider, VS Community), basta adaptar os caminhos e atalhos – a estrutura de pastas e os JSONs são universais.

---

Caso você quisesse na verdade **converter o prompt original em código executável** (ex: um gerador de projeto), me avise que posso criar um script Node.js que gere toda essa estrutura automaticamente. Mas pelo escopo, a conversão para um **guia de desenvolvimento integrado ao VSCode** é a mais prática.