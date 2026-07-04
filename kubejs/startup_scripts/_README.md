# startup_scripts/

Scripts aqui rodam **uma vez** quando o jogo abre. Use pra:
- Registrar itens/blocos customizados (`StartupEvents.registry`)
- Configurar fluidos
- Mudar atributos globais (combust time de itens, tier de ferramentas)

**Não recarrega com /reload — precisa fechar e reabrir o Minecraft.**

Para o pack inicial, deixe vazio. Quando quiser criar um item custom
(ex: "Frasco de Vacina"), volte aqui.

Exemplo mínimo:

```js
StartupEvents.registry('item', event => {
  event.create('apocpack:vaccine_vial')
    .displayName('Frasco de Vacina')
    .tooltip('Cura infecção zumbi')
})
```

Textura deve ir em `kubejs/assets/apocpack/textures/item/vaccine_vial.png`.
