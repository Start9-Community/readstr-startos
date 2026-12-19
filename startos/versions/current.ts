import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.0:16',
  releaseNotes: {
    en_US:
      'A newer synced subscription list can no longer be overwritten by an older one arriving later. Tag and category views are now filtered on the server, and a view that no feed matches shows nothing. Filter rules, search and saved views now ignore soft hyphens and invisible characters, match text in its NFKC form, decode Latin-1 named entities and Windows-1252 characters as browsers do, and can search for emoji and symbols. OPML import and export now keep category tags.',
    es_ES:
      'Una lista de suscripciones sincronizada más reciente ya no puede ser sobrescrita por otra más antigua que llegue después. Las vistas de etiquetas y categorías ahora se filtran en el servidor, y una vista que no coincide con ningún feed no muestra nada. Las reglas de filtro, la búsqueda y las vistas guardadas ahora ignoran los guiones suaves y los caracteres invisibles, comparan el texto en su forma NFKC, decodifican las entidades con nombre Latin-1 y los caracteres Windows-1252 como los navegadores, y permiten buscar emojis y símbolos. La importación y exportación OPML ahora conservan las etiquetas de categoría.',
    de_DE:
      'Eine neuere synchronisierte Abo-Liste kann nicht mehr von einer älteren überschrieben werden, die später eintrifft. Tag- und Kategorieansichten werden jetzt auf dem Server gefiltert, und eine Ansicht, zu der kein Feed passt, zeigt nichts an. Filterregeln, Suche und gespeicherte Ansichten ignorieren jetzt weiche Trennstriche und unsichtbare Zeichen, vergleichen Text in seiner NFKC-Form, dekodieren benannte Latin-1-Entitäten und Windows-1252-Zeichen wie Browser und können nach Emojis und Symbolen suchen. OPML-Import und -Export behalten jetzt Kategorie-Tags bei.',
    pl_PL:
      'Nowsza zsynchronizowana lista subskrypcji nie może już zostać nadpisana przez starszą, która dotrze później. Widoki tagów i kategorii są teraz filtrowane na serwerze, a widok, do którego nie pasuje żaden kanał, nic nie pokazuje. Reguły filtrów, wyszukiwanie i zapisane widoki ignorują teraz miękkie łączniki i niewidoczne znaki, porównują tekst w postaci NFKC, dekodują nazwane encje Latin-1 i znaki Windows-1252 tak jak przeglądarki oraz pozwalają wyszukiwać emoji i symbole. Import i eksport OPML zachowują teraz tagi kategorii.',
    fr_FR:
      'Une liste d’abonnements synchronisée plus récente ne peut plus être écrasée par une plus ancienne arrivée ensuite. Les vues par tag et par catégorie sont désormais filtrées sur le serveur, et une vue à laquelle aucun flux ne correspond n’affiche rien. Les règles de filtre, la recherche et les vues enregistrées ignorent désormais les traits d’union conditionnels et les caractères invisibles, comparent le texte sous sa forme NFKC, décodent les entités nommées Latin-1 et les caractères Windows-1252 comme les navigateurs, et permettent de rechercher des emojis et des symboles. L’import et l’export OPML conservent désormais les tags de catégorie.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
