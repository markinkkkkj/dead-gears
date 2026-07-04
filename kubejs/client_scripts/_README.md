# client_scripts/

Scripts que rodam **só no client**. Use pra:
- Customizar tooltips (`ItemEvents.tooltip`)
- Esconder itens do JEI
- Eventos de UI

Recarrega com **F3 + T** (igual recurso de pack).

Exemplo: marcar todas as armas TaCZ com uma tag visual no tooltip.

```js
ItemEvents.tooltip(event => {
  event.addAdvanced(/^tacz:.*/, (item, advanced, tooltip) => {
    tooltip.add(Text.darkRed('⚔ Apocalipse Loadout'))
  })
})
```
