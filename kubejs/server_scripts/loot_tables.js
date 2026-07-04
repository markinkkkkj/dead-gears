// kubejs/server_scripts/loot_tables.js
// Injeta drops essenciais dos mobs vanilla removidos nos baús do LootCities.
// gunpowder e string já existem em zombiekit:chests/material — não duplicar.

LootJS.modifiers(event => {
    // Baú de monstros — bone, arrow, spider_eye (os que faltavam)
    event.addLootTableModifier('zombiekit:chests/monster')
        .pool(pool => {
            pool.rolls([1, 2])
            pool.addWeightedLoot(30, Item.of('minecraft:bone', 3))
            pool.addWeightedLoot(25, Item.of('minecraft:arrow', 8))
            pool.addWeightedLoot(20, Item.of('minecraft:spider_eye', 2))
        })

    // Baú de projéteis — arrows extras (faz sentido temático)
    event.addLootTableModifier('zombiekit:chests/projectile')
        .pool(pool => {
            pool.rolls(1)
            pool.addWeightedLoot(35, Item.of('minecraft:arrow', 12))
        })
})

console.info('[apocpack] loot_tables.js carregado')
