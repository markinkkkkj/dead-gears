// kubejs/server_scripts/loot_drops.js
function rng(min, max) { return min + Math.random() * (max - min) }
function chance(p) { return Math.random() < p }

// Munição TaCZ com o NBT certo. A chave é "AmmoId", o valor é o ID do calibre.
function ammo(calibre, count) {
  return Item.of('tacz:ammo', count, `{AmmoId:"tacz:${calibre}"}`)
}

EntityEvents.death('minecraft:zombie', event => {
  const { entity, source } = event
  if (!source.player) return
  if (chance(0.60)) entity.block.popItem(ammo('9mm', Math.floor(rng(1, 4))))
  if (chance(0.05)) entity.block.popItem('firstaid:bandage')
})

EntityEvents.death('mutantszombies:mutant_zombie', event => {
  if (!event.source.player) return
  event.entity.block.popItem(ammo('556x45', 16))   // mutant solta calibre de rifle
  if (chance(0.30)) event.entity.block.popItem('minecraft:iron_ingot')
})

console.info('[apocpack] loot_drops.js carregado')
