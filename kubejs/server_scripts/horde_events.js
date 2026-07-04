// kubejs/server_scripts/horde_events.js
// ---------------------------------------------------------------------------
// Eventos reativos durante hordas e combate. Aqui mora a parte criativa:
// é onde aquelas ideias ("tiro atrai zumbi", "infecção", etc.) viram código.
// Recarrega com /reload.
// ---------------------------------------------------------------------------

// --- 1) Aviso quando uma horda começa -------------------------------
// O mod The Hordes não expõe um evento custom direto. A forma simples é
// observar o tempo do mundo (dia/noite) e contar zumbis perto. Aqui um
// exemplo bem básico: se durante a noite o número de hostis perto do
// jogador passar de X, manda mensagem de alerta.

PlayerEvents.tick(event => {
  const { player, level } = event

  // Roda só 1x a cada 5s (40 ticks server). Tick puro é 20/s, custa caro.
  if (level.time % 100 !== 0) return
  if (level.isDay()) return

  const hostiles = level.getEntitiesWithin(
    player.boundingBox.inflate(32, 16, 32)
  ).filter(e => e.type === 'minecraft:zombie'
              || e.type.startsWith('mutantszombies:')
              || e.type === 'hordes:zombie')

  if (hostiles.length >= 15 && !player.persistentData.contains('horde_warned')) {
    player.tell(Text.red('⚠ Você ouve passos vindo de todos os lados...'))
    player.persistentData.putLong('horde_warned', level.time)
  }

  // Reseta o aviso depois de 30s
  if (player.persistentData.contains('horde_warned')) {
    const last = player.persistentData.getLong('horde_warned')
    if (level.time - last > 600) {
      player.persistentData.remove('horde_warned')
    }
  }
})

// --- 2) Tiro atrai zumbis (a ideia que comentamos) ------------------
// IDEAL: hookar o evento de "shoot" do TaCZ. Como TaCZ não expõe esse evento
// pelo bridge KubeJS por padrão, uma versão "boa o suficiente" é detectar o
// USO de uma arma TaCZ — funciona pra ADS/fire em muitos casos. Pra controle
// preciso, vira mod Java (próximo passo).
//
// Esta versão é simplificada e tem latência de ~1 tick. Tem caveats; tratar
// como prova de conceito até virar mod Java.

ItemEvents.rightClicked(event => {
  const { player, item, level } = event
  if (!item.id.startsWith('tacz:')) return

  // Acorda zumbis num raio de 24 blocos e faz eles olharem pro player
  const nearby = level.getEntitiesWithin(
    player.boundingBox.inflate(24, 8, 24)
  ).filter(e => e.type === 'minecraft:zombie')

  nearby.forEach(z => {
    z.setTarget(player)
  })
})

// --- 3) Recompensa por sobreviver uma noite inteira -----------------
// Toda vez que amanhece, jogadores ganham um buff curto (regen + speed).

ServerEvents.tick(event => {
  const overworld = event.server.overworld()
  // Detectar transição 23999 -> 0 (amanhecer). 24000 = dia em ticks.
  if (overworld.time % 24000 === 0 && overworld.time > 0) {
    event.server.players.forEach(p => {
      p.tell(Text.gold('☀ Você sobreviveu a mais uma noite.'))
      p.potionEffects.add('minecraft:regeneration', 200, 1) // 10s, II
      p.potionEffects.add('minecraft:speed', 400, 0)        // 20s, I
    })
  }
})

console.info('[apocpack] horde_events.js carregado')
