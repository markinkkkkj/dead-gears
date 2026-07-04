// kubejs/server_scripts/recipes.js
// ---------------------------------------------------------------------------
// Receitas. Recarrega com /reload no jogo.
// Documentação: https://kubejs.com/wiki/tutorials/recipes
// ---------------------------------------------------------------------------

ServerEvents.recipes(event => {

  // --- 1) REMOVER uma receita -----------------------------------------------
  // Use /kubejs hand pra pegar o ID do item, ou JEI pra pegar o recipe ID.
  //
  // Exemplo: TaCZ tem receitas de armas, mas em packs de apocalipse a graça
  // é ACHAR as armas nas Lost Cities, não craftar. Pra desabilitar craft de
  // uma arma específica:
  //
  // event.remove({ output: 'tacz:modern_kinetic_gun' })   // bloqueia output
  // event.remove({ id: 'tacz:some_recipe_id' })           // bloqueia por ID

  // --- 2) ADICIONAR uma receita simples (shaped) ----------------------------
  // Exemplo: receita de bandagem (item do First Aid, se existir) a partir
  // de papel + corda. Ajuste o ID 'firstaid:bandage' se for diferente.
  //
  // event.shaped(
  //   'firstaid:bandage',
  //   [
  //     'PSP',
  //     ' P '
  //   ],
  //   { P: 'minecraft:paper', S: 'minecraft:string' }
  // ).id('apocpack:bandage_easy')

  // --- 3) RECEITA DO CREATE: pressing (passar item na prensa) ---------------
  // Exemplo: prensar lingote de ferro pra virar placa (caso queira usar como
  // material intermediário pra armas). Sintaxe é específica do Create.
  //
  // event.recipes.create.pressing(
  //   'minecraft:iron_nugget',          // resultado
  //   'minecraft:iron_ingot'            // ingrediente
  // ).id('apocpack:pressed_iron_nugget')

  // --- 4) MIXING do Create (mistura na basin com fan/whisk) -----------------
  // event.recipes.create.mixing(
  //   '4x minecraft:gunpowder',
  //   ['minecraft:coal', 'minecraft:redstone', 'minecraft:sand']
  // ).id('apocpack:mixed_gunpowder')

  // --- 5) Receita de bala TaCZ via Create (exemplo conceitual) --------------
  // O mod tacz_c (Create: TaCZ) já adiciona receitas de bala automatizadas.
  // Se quiser barateá-las, primeiro REMOVA a original e ADICIONE a sua:
  //
  // event.remove({ id: 'tacz_c:9mm_ammo_recipe' })   // exemplo, confirme ID
  // event.recipes.create.pressing(
  //   '8x tacz:ammo/9mm',
  //   'minecraft:copper_ingot'
  // ).id('apocpack:9mm_cheaper')

  console.info('[apocpack] recipes.js carregado')
})
