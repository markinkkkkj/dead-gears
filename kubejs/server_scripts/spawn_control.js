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
]

MOBS_BLOQUEADOS.forEach(mob => {
    EntityEvents.checkSpawn(mob, event => { event.cancel() })
})

ServerEvents.tick(event => {
    if (event.server.tickCount % 20 !== 0) return
    const level = event.server.overworld()
    MOBS_BLOQUEADOS.forEach(mob => {
        level.entities.filter(e => e.type === mob).forEach(e => e.discard())
    })
})

console.info('[apocpack] spawn_control.js — ' + MOBS_BLOQUEADOS.length + ' mobs bloqueados')
