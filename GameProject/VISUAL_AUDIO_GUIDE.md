# 🎨 Guia Completo - Sistema Visual e Áudio Avançado v0.4.0

## 📊 Versões Disponíveis do Jogo

### 1️⃣ **index.html** - Interface Original
- **Propósito**: MVP inicial, interface tri-painel funcional
- **Recursos**: Stats em tempo real, combate por texto, sistema de missões
- **Quando usar**: Testes rápidos, desenvolvimento de lógica
- **Performance**: Excelente em conexões lentas
- **Arquivo**: `antigravity/index.html`

### 2️⃣ **test.html** - Suite de Testes
- **Propósito**: Validação de sistemas e testes unitários
- **Recursos**: 20+ testes automáticos, verificação de carregamento
- **Quando usar**: Debugging, validação de mudanças no código
- **Performance**: Otimizado para testes
- **Arquivo**: `antigravity/test.html`

### 3️⃣ **diagnostic.html** - Ferramenta de Diagnóstico
- **Propósito**: Verificação de integridade dos sistemas
- **Recursos**: Testes de sistema, verificação de localStorage, análise ambiental
- **Quando usar**: Solução de problemas, verificação de compatibilidade
- **Performance**: Leve, não impacta gameplay
- **Arquivo**: `antigravity/diagnostic.html`

### 4️⃣ **elite.html** - Interface 2.5D Isométrica (v0.3.0)
- **Propósito**: Experiência visual profissional com renderização 3D
- **Recursos**: 
  - Projeção isométrica em Canvas
  - Animações pulsantes de personagens
  - Minimap integrado
  - Iluminação dinâmica
  - Rendering otimizado com requestAnimationFrame
- **Quando usar**: Apresentação final, demonstração de gameplay
- **Performance**: 60 FPS stável em máquinas modernas
- **Arquivo**: `antigravity/elite.html`

### 5️⃣ **particles.html** - Sistema Avançado de Partículas (v0.4.0) ⭐ NOVO
- **Propósito**: Experiência ultra-imersiva com efeitos de partículas
- **Recursos**:
  - Emissão de partículas em combate
  - Dano crítico com efeitos visuais especiais
  - Curação com partículas verdes
  - Indicadores de dano flutuante (floating damage text)
  - Background animado com scanlines
  - Efeitos de glow nos personagens
  - Health bars com cores dinâmicas
  - Sistema de eventos em tempo real
  - Contador de FPS
  - Integração completa com todas as 6 sistemas de jogo
- **Quando usar**: Experiência máxima do jogo, showcases
- **Performance**: 60 FPS otimizado, partículas calculadas eficientemente
- **Arquivo**: `antigravity/particles.html`

---

## 🎵 Sistema de Áudio (audioEngine.js)

### Utilização Básica

```javascript
// Importar o motor de áudio
<script src="./logic/audioEngine.js"></script>

// Usar sons pré-definidos
audioEngine.playSoundEffect('attack');      // Som de ataque
audioEngine.playSoundEffect('crit');        // Som crítico
audioEngine.playSoundEffect('heal');        // Som de cura
audioEngine.playSoundEffect('level-up');    // Som de level up
audioEngine.playSoundEffect('victory');     // Som de vitória
audioEngine.playSoundEffect('death');       // Som de morte

// Tocar melodias personalizadas
audioEngine.playMelody(['C5', 'E5', 'G5', 'C5'], 500);

// Controlar volume
audioEngine.setMasterVolume(0.5);  // 50% de volume
audioEngine.toggleMute();           // Mutar/desmutar
```

### Padrões de Som Disponíveis

| Tipo | Frequência Base | Duração | Uso |
|-----|-----------------|---------|-----|
| `attack` | 440 Hz | 0.1s | Ataque normal |
| `hit` | 220 Hz | 0.2s | Impacto |
| `crit` | 880 Hz | 0.3s | Ataque crítico |
| `heal` | 600 Hz | 0.25s | Cura/vida |
| `level-up` | 800 Hz | 0.5s | Aumento de nível |
| `error` | 100 Hz | 0.2s | Erro/falha |
| `success` | 523 Hz | 0.3s | Sucesso/conclusão |
| `click` | 1000 Hz | 0.05s | Clique UI |
| `death` | 50 Hz | 0.8s | Morte do personagem |
| `victory` | 700 Hz | 0.5s | Vitória na batalha |

---

## 🎮 Funcionalidades do particles.html

### Interface Visual

#### Painel Esquerdo (Stats)
- **Nível do Jogador**: Exibição em tempo real
- **Saúde (HP)**: Barra com gradiente dinâmico
- **Experiência (XP)**: Barra de progresso percentual
- **Botões de Ação**:
  - ⚔️ Iniciar Combate
  - 💚 Curar (restaura 20 HP)
  - ⭐ +XP (adiciona 50 XP)
  - 💾 Salvar
  - 📂 Carregar

#### Painel Central (Viewport de Combate)
- **Canvas de Renderização**: Onde os efeitos de combate ocorrem
- **Fundo Animado**: Gradiente dinâmico com scanlines
- **Personagens Animados**: Com glow e barra de saúde
- **Partículas**: Emitidas durante dano/cura
- **Painel de Combate**: Informações da batalha ativa
  - HP do jogador vs HP do inimigo
  - Botões de ataque e fuga

#### Painel Direito (Info)
- **Reputação**: 4 facções com barras de progresso
- **Último Evento**: Registro das últimas ações
- **Estatísticas**: Combates travados e tempo jogado
- **Contador FPS**: Monitoramento de performance

### Mecânicas de Combate

#### 1. **Dano Normal**
```
Dano = [10-20] base damage
Partículas: 20 laranja/vermelho
Efeito: Floating damage text "-XX"
Som: playSoundEffect('hit')
```

#### 2. **Dano Crítico (20% chance)**
```
Dano = Base Damage × 1.5
Partículas: 25 amarelas extras
Efeito: "🎯 CRÍTICO!" em amarelo
Som: audioEngine.playCritical()
```

#### 3. **Cura**
```
Recupera: +20 HP
Partículas: 15 verdes
Efeito: Floating text "+XX" em verde
Som: playSoundEffect('heal')
```

#### 4. **Derrota**
```
Trigger: HP do jogador ≤ 0
Partículas: Vermelhas explosivas
Som: audioEngine.playDefeat()
```

#### 5. **Vitória**
```
Trigger: Inimigo HP ≤ 0
Recompensa: +100 XP, +50 Reputação (Floresta)
Partículas: 50 verdes
Som: audioEngine.playVictory()
```

---

## 🚀 Como Executar

### Opção 1: Local Server (Recomendado)

```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (http-server)
npx http-server

# Com npm (se instalado)
npm run server
```

Então acesse no navegador:
```
http://localhost:8000/antigravity/particles.html
```

### Opção 2: Extensão Live Server (VSCode)
1. Clique com botão direito em `particles.html`
2. Selecione "Open with Live Server"
3. Navegador abre automaticamente

### Opção 3: Arrastar para Navegador
- Arraste `particles.html` para uma aba do navegador
- ⚠️ Nota: Sem server local, há limitações de CORS para alguns recursos

---

## 📈 Estatísticas de Performance

### Requisitos Mínimos
- **Navegador**: Chrome, Firefox, Safari, Edge (últimas 3 versões)
- **RAM**: 256 MB
- **CPU**: Processador dual-core
- **Conexão**: Qualquer (sem requisitos de rede)

### Performance Esperada

| Métrica | Valor |
|---------|-------|
| FPS Estável | 60 FPS |
| Tempo de Carregamento | < 2s |
| Uso de Memória | ~50 MB |
| Tamanho Total | ~150 KB |
| Partículas Simultâneas | Até 200 |

### Otimizações Aplicadas

1. **Rendering**
   - Canvas 2D (mais rápido que WebGL para 2.5D)
   - requestAnimationFrame para sincronização com refresh
   - Culling de partículas inativas

2. **Lógica**
   - Class-based organização
   - Event-driven architecture
   - Lazy loading de recursos

3. **Memória**
   - Reuso de objetos quando possível
   - Limpeza automática de partículas

---

## 🔧 Integrando com Seus Sistemas

### Adicionar Som ao Combate (index.html)

```javascript
// No arquivo de combate
function executeCombatRound() {
    // ... código existente ...
    audioEngine.playSoundEffect('attack');
}

// Em caso de crítico
if (isCritical) {
    audioEngine.playCritical();
}

// Ao vencer
audioEngine.playVictory();
```

### Criar Novas Partículas

```javascript
// No particles.html, adicionar novas emissões
case 'quest-complete':
    battleScene.emitParticles(x, y, 30, '#2ecc71');
    audioEngine.playVictory();
    break;

case 'level-up':
    battleScene.emitParticles(x, y, 50, '#f39c12');
    audioEngine.playLevelUp();
    break;
```

---

## 🎓 Arquitetura de Código

### Classe: Particle
```javascript
class Particle {
    constructor(x, y, vx, vy, color, life) {
        // Posição, velocidade, cor, tempo de vida
    }
    
    update()  // Atualiza física (gravidade, movimento)
    draw()    // Renderiza no canvas
}
```

### Classe: BattleScene
```javascript
class BattleScene {
    constructor(canvas)
    emitParticles(x, y, count, color)
    emitDamage(x, y)
    emitHeal(x, y)
    update()
    drawCharacter(x, y, emoji, health, maxHealth)
    render()
}
```

### Classe: AudioEngine
```javascript
class AudioEngine {
    playSoundEffect(type, duration)
    playMelody(notes, tempo)
    playNoteAtTime(noteStr, time, freq)
    noteToFreq(note)
    // Padrões pré-definidos
    playCombatHit()
    playCritical()
    playLevelUp()
    playVictory()
    playDefeat()
}
```

---

## ⚠️ Troubleshooting

### Problema: Áudio não funciona
**Solução**: 
1. Verificar se o navegador permite contexto de áudio
2. Clicar em algum elemento da página (alguns navegadores exigem interação do usuário)
3. Verificar volume do sistema

### Problema: FPS baixo
**Solução**:
1. Fechar abas desnecessárias
2. Reduzir qualidade de gráficos do sistema operacional
3. Usar navegador mais moderno

### Problema: Partículas não aparecem
**Solução**:
1. Verificar console do navegador (F12)
2. Confirmar que Canvas está visível (sem CSS overflow hidden)
3. Testar em outro navegador

### Problema: Sons muito altos/baixos
**Solução**:
```javascript
// Ajustar volume global
audioEngine.setMasterVolume(0.3);  // 30% de volume
```

---

## 📝 Checklist de Teste

- [ ] Carregar particles.html sem erros
- [ ] Personagem renderiza corretamente
- [ ] Barra de saúde mostra valores corretos
- [ ] Combate pode ser iniciado
- [ ] Dano é aplicado visualmente
- [ ] Partículas são emitidas
- [ ] Sons são reproduzidos
- [ ] Curação funciona
- [ ] XP aumenta
- [ ] FPS mantém ~60
- [ ] Game salva/carrega estado
- [ ] Responsivo em diferentes tamanhos de tela

---

## 🎯 Próximos Passos

### FASE 1.5 - Expansão de Conteúdo
- [ ] +6 NPCs adicionais
- [ ] +10 novas missões
- [ ] Sistema de crafting
- [ ] Expansão do mapa World (5×5)
- [ ] Variações de inimigos por bioma

### FASE 2 - Refatoração para Multi-Motor
- [ ] Validação de compatibilidade C#
- [ ] Validação de compatibilidade C++
- [ ] Abstração da camada gráfica
- [ ] Sistema de plugins para motores

### FASE 3 - Migração Unity
- [ ] Converter lógica para C#
- [ ] Adaptar AudioEngine para Unity FMOD/Wwise
- [ ] Criar renderizador 3D

### FASE 4 - Migração Unreal Engine
- [ ] Converter lógica para C++
- [ ] Integração com Unreal Audio
- [ ] Renderização Pixel Streaming

---

## 📚 Referências

- **Canvas API**: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **Web Audio API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- **requestAnimationFrame**: https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
- **Isometric Projection**: https://en.wikipedia.org/wiki/Isometric_projection

---

## 👨‍💻 Suporte e Contribuições

Para reportar bugs ou sugerir melhorias:
1. Verificar `test.html` para validar sistemas
2. Abrir DevTools (F12) para ver erros
3. Documentar o comportamento inesperado
4. Sugerir melhorias

**Versão**: 0.4.0  
**Data**: 2024  
**Autor**: Folclore RPG Development Team
