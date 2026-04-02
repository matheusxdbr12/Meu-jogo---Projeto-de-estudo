# 🚀 Como Rodar o Projeto Folclore RPG

## ⚡ Quick Start (5 minutos)

### 1. **Abrir o Jogo no Navegador**
```bash
# Opção A: VSCode Live Server (recomendado)
- Instale extensão: "Live Server" (Five Server)
- Clique direito em: antigravity/index.html
- Selecione: "Open with Live Server"

# Opção B: Terminal simples
cd antigravity/
npx http-server
# Acesse: http://localhost:8080/index.html
```

### 2. **Rodar Testes Unitários**
```bash
# Abra em navegador:
antigravity/test.html

# Veja testes passando em tempo real ✅
```

### 3. **Arquivos Importantes para Explorar**
- 📖 [GDD.md](GDD.md) - Documento de design completo
- 📚 [README.md](README.md) - Guia de desenvolvimento
- 🎮 [antigravity/index.html](antigravity/index.html) - Interface do jogo
- 🧪 [antigravity/test.html](antigravity/test.html) - Testes

---

## 📁 Estrutura de Arquivos

### Lógica de Jogo (JS Puro - Motor Independente)
```
antigravity/logic/
├── player.js           # Sistema de jogador
├── combat.js           # Sistema de combate turn-based
├── questSystem.js      # Gerenciador de quests
├── saveSystem.js       # Save/load com localStorage
├── reputationSystem.js # Facções e reputação ⭐
└── gameBridge.js       # Interface para multi-motor
```

### Dados Compartilhados (JSON)
```
shared/
├── quests/
│   ├── curupira_ajuda.json      # Coletando itens + combate
│   ├── saci_brincadeira.json
│   ├── iara_sangue_rio.json
│   ├── boitatá_caatinga.json
│   └── lobisomem_cerrado.json
├── items/
│   ├── cachaca.json             # Item consumível
│   ├── fragmento_floresta.json  # Reward raro
│   ├── perola_iara.json         # Épico
│   ├── escama_boitatá.json
│   ├── pelo_lobisomem.json
│   └── crin_mula_magica.json    # Lendário
├── npcs/
│   ├── curupira.json
│   ├── saci.json
│   ├── iara.json
│   ├── boitatá.json
│   ├── lobisomem.json
│   └── mula_sem_cabeca.json
└── worldMap/
    └── worldMap.json            # Mapa 3x3 do mundo
```

---

## 🎮 Como Jogar (Interface Web)

### Painel Esquerdo: Seu Personagem
1. Clique **"Novo Jogo"** para começar
2. Veja seu Status (Nível, XP, Vida, Inventário)
3. Use botões para **Curar** (+20 HP) ou **Ganhar XP** (+50)

### Painel Central: Ação
1. **Iniciar Quest**: Clique no botão ou gerenciar ativas
2. **Lutar**: Escolha uma criatura (Curupira, Saci, Iara)
3. **Explorar Mundo**: Clique nos biomas (Amazônia, Cerrado, Caatinga)

### Painel Direito: Reputação e Criaturas
1. Veja sua **Reputação** com cada facção (progresso em %)
2. Conheça as **Criaturas** disponíveis para lutar
3. Rastreie seu **Rank** (Desconhecido → Visitante → Amigo → Herói → Lenda)

### Log de Sessão
Veja tudo que acontece em tempo real com timestamps!

---

## ✅ Testes Unitários

### O que é Testado?
```
✓ Player: criar, tomar dano, curar, ganhar XP, nível up, itens
✓ Combat: calcular dano, rodadas, vencer/perder
✓ QuestSystem: registrar, iniciar, completar steps, quests
✓ ReputationSystem: adicionar rep, ranks, acessar conteúdo
✓ SaveSystem: salvar/carregar jogo
✓ GameBridge: eventos customizados
```

### Rodando Testes
```bash
# 1. Abra antigravity/test.html no navegador
# 2. Clique "▶️ Rodar Todos os Testes"
# 3. Veja resultados em tempo real
# 4. Resumo com % de sucesso no final
```

**Esperado:** 20+ testes passando ✅

---

## 🔧 Scripts de Automação

### Migração para Unity
```bash
# No VSCode:
Ctrl+Shift+B → "Run Migration to Unity"

# Ou terminal:
python tools/migrate_to_unity.py

# Resultado: Copia JSON para unity/Assets/Resources/
```

---

## 🧾 Validação de Dados

### Schemas JSON Automáticos
VSCode valida automaticamente:

```json
// ✅ Válido
{
  "id": "quest_1",
  "title": "Uma Quest",
  "biome": "Amazônia",  // Enum: Amazônia | Cerrado | Caatinga
  "steps": [
    {
      "description": "Colete itens",
      "type": "coleta",  // Enum esperado
      "targetId": "item",
      "amount": 5
    }
  ],
  "rewards": { "xp": 100, "item": "item_id" }
}

// ❌ Inválido - VSCode marca erro
{
  "id": 123,  // ❌ Deve ser string
  "biome": "Marte"  // ❌ Não está em enum
}
```

---

## 📊 Dados Que Você Pode Modificar

### Criar Novo Item
```bash
# 1. Crie: shared/items/seu_item.json
# 2. Copie estrutura de outro item
# 3. VSCode valida automaticamente!

{
  "id": "poção_magica",
  "name": "Poção Mágica",
  "type": "consumable",
  "rarity": "raro",
  "description": "Restaura vida com magia",
  "stats": { "hp": 50, "magic": 10 }
}
```

### Criar Nova Quest
```bash
# 1. Crie: shared/quests/sua_quest.json
# 2. Defina steps (coleta, combate, dialogo, entrega)
# 3. Adicione facção e recompensas

{
  "id": "nova_aventura",
  "title": "Uma Nova Aventura",
  "biome": "Amazônia",
  "rewardFaction": "floresta",
  "rewardFactionAmount": 75,
  "steps": [ ... ],
  "rewards": { "xp": 150, "item": "seu_item" }
}
```

### Criar Novo NPC
```bash
# 1. Crie: shared/npcs/seu_npc.json
# 2. Defina stats e diálogos

{
  "id": "novo_npc",
  "name": "Nome",
  "type": "creature",
  "biome": "Amazônia",
  "description": "...",
  "level": 5,
  "stats": { "health": 100, "damage": 15, "defense": 8 },
  "dialogue": { ... },
  "drops": [ "item_id" ]
}
```

---

## 🐛 Debugging

### Console do Navegador
Abra DevTools: **F12 → Console**

```javascript
// Acessar estado do jogo
gameState.player          // Ver jogador atual
gameState.repSystem       // System de reputação
gameState.combat          // Combate ativo

// Executar ações
gameState.player.addXp(1000)  // Ganhar XP
gameState.repSystem.addReputation("floresta", 100)
```

### Ver Logs
Botão **"Log da Sessão"** no painel central mostra tudo em tempo real.

---

## 🔄 Fluxo de Desenvolvimento Recomendado

### Para Adicionar Conteúdo:
1. ✏️ Edite JSON em `shared/`
2. 🧪 Valide com VSCode (schema automático)
3. 🎮 Teste em `index.html`
4. ✅ Rode `test.html` para verificar
5. 💾 Salve e commite no Git

### Para Adicionar Lógica:
1. ✏️ Edite `.js` em `antigravity/logic/`
2. 🧪 Adicione teste em `test.html`
3. ▶️ Rode: "▶️ Rodar Todos os Testes"
4. 🎮 Teste manualmente em `index.html`
5. 💾 Commit

---

## 🚨 Troubleshooting

### Questão: "Http-server não funciona"
```bash
# Instale Node.js primeiro
# Depois:
npm install -g http-server
http-server antigravity/
```

### Questão: "Não aparecem erros no VSCode"
```bash
# Abra .vscode/settings.json
# Confirme que paths estão corretos (use "/" não "\")
```

### Questão: "Testes não aparecem em test.html"
```bash
# Recarregue a página (Ctrl+R ou F5)
# Abra console (F12) para ver erros
# Confirme que todos os .js estão carregados
```

---

## 📺 Extensões VSCode Recomendadas

```
Install:
[ ] Todo Tree - Visualizar checklist
[ ] Markdown Preview - Ver GDD e README
[ ] Live Server - Rodar projeto localmente
[ ] JSON Tools - Validação JSON melhorada
[ ] GitLens - Versionar fases do projeto
```

---

## 🎯 Próximos Passos

- [ ] Expandir para 10+ NPCs
- [ ] Criar sistema de crafting
- [ ] Adicionar sons e música
- [ ] Interface melhorada com animações
- [ ] Suporte mobile (touch controls)
- [ ] Migrar para Unity

---

**Last Updated:** 2 de Abril de 2026  
**Versão:** 0.2.0  
**Status:** MVP Completo ✅

Para dúvidas, consulte [GDD.md](GDD.md) ou [README.md](README.md)
