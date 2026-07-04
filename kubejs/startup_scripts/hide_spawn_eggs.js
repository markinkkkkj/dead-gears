// kubejs/startup_scripts/hide_spawn_eggs.js
// Esconde do criativo os spawn eggs das criaturas de fantasia bloqueadas.
// (Custo zero em runtime: roda so na inicializacao.)

const OVOS_BLOQUEADOS = [
    'alexsmobs:sunbird_spawn_egg',
    'alexsmobs:bone_serpent_spawn_egg',
    'alexsmobs:bunfungus_spawn_egg',
    'alexsmobs:cosmaw_spawn_egg',
    'alexsmobs:cosmic_cod_spawn_egg',
    'alexsmobs:endergrade_spawn_egg',
    'alexsmobs:enderiophage_spawn_egg',
    'alexsmobs:farseer_spawn_egg',
    'alexsmobs:flutter_spawn_egg',
    'alexsmobs:froststalker_spawn_egg',
    'alexsmobs:gust_spawn_egg',
    'alexsmobs:guster_spawn_egg',
    'alexsmobs:laviathan_spawn_egg',
    'alexsmobs:mimicube_spawn_egg',
    'alexsmobs:mungus_spawn_egg',
    'alexsmobs:murmur_spawn_egg',
    'alexsmobs:rocky_roller_spawn_egg',
    'alexsmobs:sea_bear_spawn_egg',
    'alexsmobs:skelewag_spawn_egg',
    'alexsmobs:skreecher_spawn_egg',
    'alexsmobs:soul_vulture_spawn_egg',
    'alexsmobs:spectre_spawn_egg',
    'alexsmobs:straddler_spawn_egg',
    'alexsmobs:stradpole_spawn_egg',
    'alexsmobs:tusklin_spawn_egg',
    'alexsmobs:void_worm_spawn_egg',
    'alexsmobs:warped_mosco_spawn_egg',
    'alexsmobs:warped_toad_spawn_egg',
]

// Abas onde os spawn eggs aparecem: a vanilla (Forge injeta ovos modados nela)
// e a aba propria do Alex's Mobs. IDs inexistentes sao ignorados sem erro.
const ABAS = ['minecraft:spawn_eggs', 'alexsmobs:alexsmobs']

ABAS.forEach(aba => {
    StartupEvents.modifyCreativeTab(aba, event => {
        OVOS_BLOQUEADOS.forEach(egg => event.remove(egg))
    })
})
