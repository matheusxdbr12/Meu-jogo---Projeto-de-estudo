# Game Design Document (GDD) - Folclore RPG

## 1. Visão Geral do Jogo

**Título:** Folclore RPG - Aventura Brasileira  
**Gênero:** RPG com Mundo Aberto  
**Plataforma:** Web (Antigravity) → Unity → Unreal  
**Estilo Visual:** Pixel Art / Low-Poly 3D (conforme migração)  
**Público-alvo:** 12+  

## 2. Narrativa e Tema

### História Principal
O jogador viaja pelo Brasil folclórico explorando três biomas principais:
- **Amazônia**: Habitat de Saci, Iara e Curupira
- **Cerrado**: Lar do Lobisomem e entidades do oculto
- **Caatinga**: Domínio do Boitatá e do Cangaceiro

### Contexto
O mundo está desequilibrado. As criaturas lendárias foram banidas de suas terras sagradas por humanos gananciosos. O jogador, um aventureiro especial, é chamado para restaurar o equilíbrio através de quests e combate.

## 3. Mecânicas de Jogo

### 3.1 Sistema de Reputação com Facções

Cada bioma tem uma **facção** associada:

```
┌─────────────────────────────────────┐
│ Protetor da Floresta (Amazônia)    │
│ ████████░░░░░░░░░░░░░  250/1000   │
│ Rank: Herói                         │
└─────────────────────────────────────┘

Ranks de Reputação:
- Desconhecido (0-99): Sem benefícios
- Visitante (100-249): Desconto em loja
- Amigo (250-499): Acesso a quests especiais
- Herói (500-749): Itens únicos
- Lenda (750+): Final especial
```

### 3.2 Combate
- **Sistema Turn-based**: Jogador ataca, inimigo ataca alternadamente
- **Atributos**: HP, Ataque, Defesa, Magia
- **Modificadores**: Reputação aumenta recompensas de combate
- **Drops**: Cada criatura larga itens específicos

### 3.3 Sistema de Quests
**Tipos de Etapas:**
- `coleta`: Coletar N itens
- `combate`: Derrotar N inimigos
- `dialogo`: Falar com NPCs
- `entrega`: Entregar itens

**Fluxo:**
```
Quest Iniciada → Etapas (progresso vs. total)
              → Recompensas (XP + Reputação + Item)
```

### 3.4 Progressão do Jogador
- **XP**: 100 XP = 1 Level
- **Level**: Aumenta Max HP (+20) e dano base (+2)
- **Inventário**: Limite de 20 itens
- **Bioma**: Jogador reside em um bioma por vez

## 4. Criaturas Lendárias

### Amazônia
| Criatura | HP | Atq | Def | XP | Reputação |
|----------|----|----|-----|----|----|
| Saci | 40 | 8 | 5 | 150 | Floresta +75 |
| Iara | 90 | 14 | 10 | 300 | Água +100 |
| Curupira | 80 | 12 | 8 | 250 | Floresta +100 |

### Cerrado
| Criatura | HP | Atq | Def | XP | Reputação |
|----------|----|----|-----|----|----|
| Lobisomem | 100 | 16 | 9 | 350 | Noites +85 |

### Caatinga
| Criatura | HP | Atq | Def | XP | Reputação |
|----------|----|----|-----|----|----|
| Boitatá | 120 | 18 | 12 | 400 | Caatinga +90 |
| Mula-Sem-Cabeça | 140 | 20 | 10 | 450 | Noites +100 |

## 5. Items e Crafting

### Items Especiais por Quest
```json
{
  "quest": "O Enigma do Curupira",
  "reward_item": "Fragmento da Floresta",
  "rarity": "raro",
  "effects": {
    "damage": +5,
    "water_affinity": +20
  }
}
```

### Sistema de Crafting (Fase 2)
- Combinar itens materiais para criar armas/armaduras
- Receitas desbloqueadas por reputação

## 6. NPCs e Diálogos

Cada criatura tem 4 estados de diálogo:
- `first_meeting`: Primeiro encontro
- `in_combat`: Durante combate
- `defeated`: Após derrota
- `quest_complete`: Após completar quest

Exemplo (Curupira):
```
first_meeting: "Quem invade a floresta?"
in_combat: "Você não escapará!"
defeated: "Você... você é mais forte..."
quest_complete: "Por proteger meu lar, aceita minha bênção."
```

## 7. Mapas e Exploração

### Mundo 3x3 (9 tiles)
```
[Forest] [River] [Grassland]
[Waterc] [Village] [Savanna]
[Desert] [Oasis] [Cave]
```

### Custo de Viagem
Cada movimento entre tiles custa 1 turno (exceto rápidas viagens em vilas).

## 8. Sistema de Save/Load

**Dados Salvos:**
- Player: nível, XP, HP, posição, inventário
- Quests: ativas e completadas
- Reputação: estado de cada facção
- Configurações: idioma, dificuldade

**Suporte:**
- localStorage (fase 1)
- Cloud (fase 2)

## 9. Dificuldades e Balanceamento

### Modo Fácil
- -30% dano recebido
- +50% XP ganho
- -50% custo de itens

### Modo Normal (Padrão)
- Valores base

### Modo Difícil
- +30% dano recebido
- -30% XP ganho
- +100% custo de itens
- NPCs mais fortes

## 10. Finais do Jogo

### Final A: "Herói Lendário" (Reputação Total > 3000)
- Derrota final boss
- Restaura equilíbrio permanente
- Novo Game+

### Final B: "Bênção das Terras" (Reputação Total 1500-3000)
- Paz temporária
- Convite para voltar

### Final C: "Exilado" (Reputação Total < 1500)
- Criatura não reconhece jogador
- Game Over

## 11. Roadmap de Desenvolvimento

### Sprint 1: MVP (FASE 1)
- [x] Estrutura base de jogo
- [x] Sistema de reputação
- [x] 3 NPCs principais
- [x] 4 quests
- [x] Combate básico
- [ ] Interface HTML/CSS
- [ ] Sonoros (SFX)

### Sprint 2: Expansão Conteúdo (FASE 1.5)
- [ ] +6 NPCs
- [ ] +10 quests
- [ ] Sistema de crafting básico
- [ ] Mais biomas

### Sprint 3: Otimização (FASE 2)
- [ ] Refatorar para portabilidade
- [ ] GameBridge completo
- [ ] Testes automatizados

### Sprint 4: Migração Unity (FASE 3)
- [ ] Importar assets
- [ ] Adaptar código C#
- [ ] Testes em Unity

### Sprint 5: Migração Unreal (FASE 4)
- [ ] Blueprints
- [ ] Adaptações gráficas
- [ ] Performance

## 12. Controles (Antigravity/Web)

| Ação | Controle |
|------|----------|
| Mover | Setas / WASD |
| Interagir | E / Espaço |
| Atacar | Click / X |
| Menu | ESC |
| Inventário | I |
| Quests | Q |
| Mapa | M |

## 13. Arte e Estética

### Paleta de Cores
- **Amazônia**: Verdes (#2ecc71) e Azuis (#3498db)
- **Cerrado**: Laranjas (#f39c12) e Amarelos (#f1c40f)
- **Caatinga**: Vermelhos (#e74c3c) e Marrons (#8b4513)

### Estilo
- Pixel Art 16px (fase 1)
- Low-Poly 3D (fase 3+)

## 14. Acessibilidade

- [ ] Suporte a leitores de tela
- [ ] Controles remapeáveis
- [ ] Subtítulos
- [ ] Modo colorblind-friendly

---

**Documento atualizado:** 2 de Abril de 2026  
**Versão:** 0.2.0  
**Status:** Em Desenvolvimento (FASE 1)
