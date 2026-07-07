// kubejs/server_scripts/spawn_control.js

const MOBS_BLOQUEADOS = [
    'minecraft:zombie',
    'minecraft:zombie_villager',
    'minecraft:husk',
    'minecraft:drowned',
    'minecraft:skeleton',
    'minecraft:stray',
    'minecraft:spider',
    'minecraft:cave_spider',
    'minecraft:creeper',
    'minecraft:witch',
    'minecraft:enderman',
    'minecraft:phantom',
]

MOBS_BLOQUEADOS.forEach(mob => {
    EntityEvents.checkSpawn(mob, event => { event.cancel() })
})

ServerEvents.tick(event => {
    // Phantom não spawna por bioma e sim por insônia — desliga na regra do jogo.
    if (event.server.tickCount === 100) {
        event.server.runCommandSilent('gamerule doInsomnia false')
    }
    if (event.server.tickCount % 20 !== 0) return
    const level = event.server.overworld()
    MOBS_BLOQUEADOS.forEach(mob => {
        level.entities.filter(e => e.type === mob).forEach(e => e.discard())
    })
})

console.info('[apocpack] spawn_control.js — ' + MOBS_BLOQUEADOS.length + ' mobs bloqueados')
