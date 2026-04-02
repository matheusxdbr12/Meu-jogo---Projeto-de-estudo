# 🎮 Folclore RPG - Jogo de Aventura Brasileiro

## 🚀 Início Rápido

Bem-vindo ao projeto **Folclore RPG**, um jogo de aventura que explora o folclore brasileiro com criaturas como Saci, Iara e Curupira.

### Estrutura do Projeto

```
GameProject/
├── .vscode/              # Configurações e schemas VSCode
│   ├── settings.json         # Validação JSON automática
│   ├── tasks.json            # Tarefas de desenvolvimento
│   └── schemas/              # Schemas de validação
├── antigravity/          # Código Antigravity (MVP)
│   ├── logic/            # Lógica de jogo em JS puro
│   ├── assets/           # Recursos (sprites, sons)
│   └── config.json       # Configuração do mundo
├── shared/               # Assets compartilhados (reutilizáveis)
│   ├── quests/           # Definições de missões (JSON)
│   ├── items/            # Itens do jogo (JSON)
│   ├── npcs/             # NPCs e criaturas (JSON)
│   └── worldMap/         # Mapa do mundo
├── unity/                # (Futuro) Projeto Unity
├── unreal/               # (Futuro) Projeto Unreal
└── tools/                # Scripts de automação
```

## 📋 Checklist de Desenvolvimento

### FASE 0 - Configuração ✅
- [x] Estrutura de pastas criada
- [x] Schemas JSON de validação
- [x] Tasks do VSCode configuradas
- [ ] Instalar extensões: `Todo Tree`, `Markdown Preview`, `Live Server`

### FASE 1 - Antigravity MVP 🔄
- [ ] Criar cenas iniciais em Antigravity
- [ ] Implementar 3 criaturas: Saci, Iara, Curupira
- [ ] Sistema de combate básico
- [ ] Sistema de save/load com localStorage
- [ ] Otimização de streaming de chunks

### FASE 2 - Refatoração 📦
- [ ] Toda lógica em JS puro (independente de motor)
- [ ] Criar wrapper `gameBridge.js`
- [ ] Exportar quests para JSON

### FASE 3 - Migração Unity 🎮
- [ ] Importar assets compartilhados
- [ ] Adaptar lógica para C#
- [ ] Criar ScriptableObjects

### FASE 4 - Migração Unreal 🎬
- [ ] Converter dados com Python
- [ ] Criar Blueprints principais

## 🛠️ Como Usar

### Rodando o Servidor de Desenvolvimento
```bash
# Via task VSCode
Ctrl+Shift+B > "Start Antigravity Dev Server"

# Ou via terminal
npx http-server antigravity/ -o
```

### Testando a Migração para Unity
```bash
# Via task VSCode
Ctrl+Shift+B > "Run Migration to Unity"

# Ou via terminal
python tools/migrate_to_unity.py
```

### Criando uma Nova Quest

1. Crie um arquivo `shared/quests/sua_quest.json`
2. Siga o schema em `.vscode/schemas/questSchema.json`
3. VSCode validará automaticamente

**Exemplo:**
```json
{
  "id": "sua_quest",
  "title": "Uma Aventura",
  "biome": "Amazônia",
  "steps": [
    { "description": "Um passo", "type": "coleta", "targetId": "item", "amount": 1 }
  ],
  "rewards": { "xp": 100, "item": "recompensa" }
}
```

### Criando um Novo Item

1. Crie um arquivo `shared/items/seu_item.json`
2. Siga o schema em `.vscode/schemas/itemSchema.json`

**Exemplo:**
```json
{
  "id": "meu_item",
  "name": "Item Especial",
  "type": "quest",
  "rarity": "raro",
  "description": "Um item bem legal",
  "stats": { "damage": 5 }
}
```

## 🧠 Dicas de Desenvolvimento

### Código Multi-Motor

Use comentários para marcar código específico de cada motor:

```js
// #ifdef ANTIGRAVITY
//   código específico do Antigravity
// #endif

// #ifdef UNITY
//   código para C# (futura migração)
// #endif
```

### Manter Lógica Pura

A lógica de jogo (combate, quests, progressão) está em JS puro sem dependências de motor:

- `Player.js` - Stats e movimento do jogador
- `Combat.js` - Sistema de combate
- `QuestSystem.js` - Gerenciamento de missões
- `SaveSystem.js` - Save/load

### Usar Eventos

Desacople a lógica do motor:

```js
// Em vez de chamar renderização diretamente
onPlayerMove({ x: 10, y: 20 });
onDamageDealt({ damage: 25, target: enemy });
```

## 📚 Recursos

- [Documentação Antigravity](https://antigravity.io)
- [Documentação Unity](https://docs.unity3d.com)
- [Documentação Unreal](https://docs.unrealengine.com)
- [JSON Schema](https://json-schema.org)

## 🔗 Próximos Passos

1. **Instale as extensões VS Code recomendadas:**
   - `Todo Tree` - para gerenciar checklist
   - `Markdown Preview` - para visualizar guias
   - `Live Server` - para testar servidor dev

2. **Crie seu primeiro NPC:**
   - Veja exemplos em `shared/npcs/`

3. **Implemente a primeira quest:**
   - Use `shared/quests/curupira_ajuda.json` como referência

4. **Configure Git:**
   - `git init && git add . && git commit -m "Inicial"`

---

**Desenvolvido com ❤️ para explorar o folclore brasileiro através de games**
