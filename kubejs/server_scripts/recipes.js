// kubejs/server_scripts/recipes.js
// ---------------------------------------------------------------------------
// Receitas. Recarrega com /reload no jogo.
// ---------------------------------------------------------------------------

ServerEvents.recipes(event => {

  // --- 1) Armas não são craftáveis: a graça é ACHAR nas Lost Cities ---------
  // Remove só as receitas de arma do gunpack padrão (ids tacz:gun/*).
  // Munição (tacz:ammo/*) e attachments (tacz:attachments/*) continuam
  // craftáveis na bancada. Os outros gunpacks (lostweapons, marbled) já
  // não têm receita de arma.
  event.remove({ id: /^tacz:gun\// })

  // --- 2) Bandagem craftável (First Aid) ------------------------------------
  event.shaped(
    'firstaid:bandage',
    [
      'PSP',
      ' P '
    ],
    { P: 'minecraft:paper', S: 'minecraft:string' }
  ).id('apocpack:bandage_easy')

  // --- 3) Pólvora automatizável na basin do Create --------------------------
  // Alimenta a linha de munição do tacz_c (pólvora -> gunpowder_grains).
  // Balanceamento: ajuste o count aqui se ficar barato demais.
  event.custom({
    type: 'create:mixing',
    ingredients: [
      { item: 'minecraft:coal' },
      { item: 'minecraft:redstone' },
      { item: 'minecraft:sand' }
    ],
    results: [
      { item: 'minecraft:gunpowder', count: 4 }
    ]
  }).id('apocpack:mixed_gunpowder')

  console.info('[apocpack] recipes.js carregado')
})
