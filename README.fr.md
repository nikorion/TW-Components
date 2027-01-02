# TW-Components

[English](README.md) · **Français**

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

Deux plugins TiddlyWiki pour le contenu d’une note, à installer ensemble ou l’un sans l’autre :

- **Components** : le callout (remarque encadrée), le badge, la fiche, l’exemple, le tableau et le bloc de code. Toutes les couleurs viennent de la palette du wiki.
- **Dynamic Table** : `<<dyntable>>`, un tableau modifiable, triable et paginé, construit depuis un filtre.

## Components

| Composant | Rôle | Exemple |
|---|---|---|
| `callout` | une remarque encadrée | `<<callout warning "Sauvegardez d’abord.">>` |
| `badge` | une courte étiquette dans le texte | `<<badge success "Testé">>` |
| `card` | une fiche, qui met un sujet à part | `<<card header:"OGG" text:"Un conteneur.">>` |
| `ex` | un texte qu’on étudie, distingué du commentaire qui en parle | `<<ex "Il pleut.">>` |
| `table` | un tableau triable, écrit au format CSV (valeurs séparées par des virgules) dans la note | `<<table class:"thead-blue">>` |
| bloc de code | un bloc de code avec son langage, son système, des onglets pour plusieurs systèmes et un bouton pour copier | ` ```sh Linux ` |

Des classes comme `table-lines` ou `thead-blue` changent aussi l’aspect de n’importe quel tableau, y compris en WikiText.

Le readme du plugin décrit tous les paramètres, tous les types et toutes les classes.

Une adresse de Wikipédia seule entre crochets, `[[https://fr.wikipedia.org/wiki/Alphabet_latin]]`, affiche le nom de l’article.

`<<mailto "nom@exemple.fr" "Écrivez-nous">>` crée un lien vers une adresse électronique.

Deux classes disposent le contenu d’une note : `columns` met une liste sur 3 colonnes au plus, et `side-by-side` place des tableaux ou des sections côte à côte tant qu’ils tiennent.

## Dans l’interface

- **Onglets** : un lien à côté de l’onglet sélectionné ouvre le tiddler que l’onglet affiche. Il est là pour tous les onglets, y compris ceux de la barre latérale et du panneau de contrôle.
- **Boutons de la page** : quand la barre latérale est fermée, ses boutons s’affichent en haut à droite, avec la recherche avancée. Un réglage permet de s’en passer.
- **Éditeur** : un bouton change la casse du texte sélectionné, et le bouton tampon propose un callout, un badge, une fiche et un tableau. Dans un wiki en français, il propose aussi les espaces insécables et les guillemets français.

## La règle sur la couleur

Chaque type de callout a sa couleur, et un badge prend celle d’un des 4 états : `info`, `success`, `warning` ou `danger`. Seuls `note` et `todo` partagent la leur, le gris. Une couleur n’est jamais seule : une icône l’accompagne toujours. Une fiche n’a ni type ni état, donc pas de couleur.

Une exception : les en-têtes d’un tableau peuvent prendre une des 8 teintes pâles, au choix de l’auteur. Cette teinte n’a pas de sens.

Aucune couleur n’est écrite dans les feuilles de style. Elles viennent toutes de la palette, dans cet ordre :

1. les clés de la palette, si elle les a (c’est le cas de celles de Gamut, de Folio et de Kern) : `nk-<genre>-head` pour le titre d’un callout et pour un badge, `nk-<genre>-body` pour le reste d’un callout, `nk-<genre>-line` pour le filet à son début, `nk-<genre>-icon` pour l’icône ;
2. sinon, les 4 clés `stability-*` de TiddlyWiki, seules ou par deux, mélangées à la couleur du texte. Sans ce mélange, certaines se voient mal sur un fond sombre. Les fonds d’un callout prennent alors un peu de la couleur, sur le fond de la note.

Les teintes des en-têtes suivent le même ordre : `nk-thead-<teinte>`, si la palette la fournit, sinon un peu des couleurs ci-dessus sur le fond de la note. Une palette peut aussi donner la couleur du texte sur le titre d’un callout et sur ces en-têtes : `nk-tint-tx`, et celle des traits d’un tel tableau : `nk-thead-<teinte>-line`. `nk-thead-strong` est le fond des en-têtes du tableau renforcé, sans teinte (`thead-strong`) ; avec `-row`, `-foot` et `-tx` après le nom, ceux des lignes et du total, et le texte. Sans elles, les gris viennent du fond de la note.

Un bloc de code prend les couleurs du plugin officiel Highlight, ou celles du thème. `nk-code-mark` est le fond des lignes mises en valeur.

La couleur de chaque type et de chaque état atteint un contraste d’au moins 3:1 avec les palettes de TiddlyWiki 5.4.1. Le contraste du texte lui-même dépend de la palette.

## Dynamic Table

`<<dyntable>>` dessine un tableau depuis un filtre : une ligne par tiddler, une colonne par champ ou par index.

```
<<dyntable filter:"[tag[task]]" fields:"title status tags modified"/>>
```

Un tableau écrit dans la note relève de `<<table>>`, de Components. `<<dyntable>>` montre des tiddlers et permet de les modifier.

Il vient du tableau dynamique de [Shiraz](https://github.com/kookma/TW-Shiraz), de Mohammad Rahmani. Il n’a pas besoin de Shiraz, et les deux peuvent être installés dans le même wiki.

Le readme du plugin décrit les paramètres, les modèles de colonnes et les réglages.

## Installation

**Démo en ligne** : [nikorion.github.io/TW-Components](https://nikorion.github.io/TW-Components/), pour essayer les plugins avant de les installer.

**Depuis la bibliothèque de plugins nikorion** (TiddlyWiki propose ensuite chaque nouvelle version en mise à jour) :

1. Sur [nikorion.github.io/TW-Plugin-Library](https://nikorion.github.io/TW-Plugin-Library/), glissez le bouton **Bibliothèque de plugins nikorion** sur votre wiki (une fois par wiki).
2. Ouvrez *Panneau de configuration → Plugins → Obtenir d’autres plugins → Ouvrir la bibliothèque de plugins*, choisissez l’onglet nikorion et installez **Components**, **Dynamic Table** ou les deux.

**À la main** : téléchargez [`TW-Components-Plugin.json`](https://nikorion.github.io/TW-Components/TW-Components-Plugin.json) ou [`TW-Dynamic-Table-Plugin.json`](https://nikorion.github.io/TW-Components/TW-Dynamic-Table-Plugin.json) et glissez-le sur votre wiki, puis rechargez la page.

Components nécessite TiddlyWiki 5.4.0 ou plus récent, Dynamic Table 5.3.5 ou plus récent.

Components remplace l’ancien plugin Table (`$:/plugins/nikorion/table`), qui n’est plus publié : `<<table>>` et les classes gardent leurs noms.

## Développement

Clonez [tw-dev](https://github.com/nikorion/tw-dev) à côté de ce dépôt : la commande `pnpm dev` l’exécute.

```sh
pnpm install
pnpm lint     # contrôle les modules JavaScript
pnpm dev      # wiki de dev avec rechargement à chaud ; l'URL s'affiche au démarrage
pnpm build    # dist/ (un fichier JSON par plugin) et docs/ (wiki de démo)
```

La commande `pnpm build` seule a besoin de la variable `TIDDLYWIKI_PLUGIN_PATH` : faites-la pointer sur `../tw-dev/.state/TW-Components/plugins`, créé par `pnpm dev`.

Le wiki de dev prend le thème Folio dans les sources locales de [TW-Themes](https://github.com/nikorion/TW-Themes). La démo ne le contient pas : elle charge le thème publié à son ouverture (`demo/online-theme.tid`), et s’ouvre avec Vanilla si elle n’y parvient pas.

## Structure

Chaque plugin a son dossier : `src/components/` et `src/dyntable/`. Ils partagent le wiki de dev et la démo, et aucun n’a besoin de l’autre. Les classes de tableau (`table-*`, `thead-*`) sont donc dans les deux : `components/table/styles/variants.css` et `dyntable/styles/table-variants.css`. Corrigez l’un, puis l’autre.

Dans Components, chaque composant a son dossier, avec sa procédure et sa feuille de style dans des fichiers séparés. `styles/kinds.css` contient la seule chose qu’ils partagent : les couleurs.

**Ajouter un type de callout** : créez un tiddler dans `callout/types/`, avec l’icône pour texte, et ajoutez son nom au fichier `callout.multids` de chaque langue. Son champ `kind` (genre) nomme sa couleur : une qui existe, ou une nouvelle à ajouter dans `styles/kinds.css`.

**Bloc de code** : son JavaScript est dans `modules/`. `code-rule.js` lit les trois accents graves, à la place de la règle du cœur ; `code-block.widget.js` met un cadre autour du bloc que font le cœur et Highlight ; `code-tabs.widget.js` dessine les onglets. Hors d’un navigateur, seul le bloc du cœur est dessiné : TiddlyWiki lit ses feuilles de style par le même widget.

**Retours à la ligne dans les tableaux** : `modules/table-breaks.js` étend le widget de texte. Dans une case, il entoure chaque date ou nom avec un chiffre d’un élément `nk-nobreak`, et place un `<wbr>` après les barres obliques d’un chemin. TiddlyWiki 5.5.0 apporte un point d’extension pour cela, `th-rendering-text`.

**Liens sélectionnés** : `modules/selected-links.js` donne la classe `nk-link-selected` à chaque lien dont la fin est dans le texte sélectionné. Un thème peut alors colorer son icône, que les navigateurs laissent hors de la sélection. Il donne aussi `nk-code-selected-start` et `nk-code-selected-end` à chaque code en ligne dont le début ou la fin est sélectionné, pour l’espace qu’un thème laisse dans son cadre.

**Suivre TiddlyWiki** : à chaque nouvelle version, comparez `overrides/stamp-dropdown.tid`, `modules/code-rule.js` et `tabs/tab-link.tid` avec les originaux. Ils remplacent un tiddler, une règle et une macro (`tabs-tab`) du cœur, qui n’offre pas de point d’accroche pour cela.

**Changer le style depuis un thème** : visez les classes `nk-*` et l’attribut `data-nk-kind`. La police de `ex` est la variable `--nk-heading-font`, si le thème la définit. Le plugin n’a besoin d’aucun thème, et aucun thème n’a besoin de lui.

## Étendre Dynamic Table depuis un autre plugin

Dynamic Table ne connaît aucun champ hormis ceux du core. Un autre plugin lui fait connaître ses propres champs en taguant des tiddlers, que le tableau collecte avec `[all[shadows+tiddlers]tag[…]]` — rien à modifier ici, et rien ne se passe quand ce plugin est absent :

| Tag | Tiddler | Évalué avec |
|---|---|---|
| `$:/tags/nk-dyntable/BodyTemplate` + `nk-dyntable-column-filter` | un modèle de cellule, choisi quand le filtre renvoie quelque chose (un `nk-dyntable-column-list` qui nomme la colonne l’emporte sur lui) | `currentColumn` |
| `$:/tags/nk-dyntable/BodyTemplate` + `nk-dyntable-sort-filter` (+ `nk-dyntable-sort-type`) | la clé de tri d’une colonne calculée, utilisée quand le tableau est trié sur une colonne que nomme son `nk-dyntable-column-list` ; le type remplace le `sortType` du tableau ; `footer` calcule sur la même clé et affiche sommes/moyennes/extrêmes via la procédure nommée par un `nk-dyntable-value-format` facultatif (paramètre `value`) (exemple intégré : `templates/body/nk-size`) | l’enregistrement en entrée et `currentTiddler` |
| `$:/tags/nk-dyntable/RowClassFilter` | un filtre dont tous les résultats sont ajoutés aux classes de la ligne (`nk-dyntable-row-success` et `nk-dyntable-row-danger` sont stylées ici) | `currentRecord` |
| `$:/tags/nk-dyntable/ColumnLabelFilter` | un filtre qui donne l’en-tête de colonne ; le premier qui renvoie quelque chose l’emporte, donc ne rien renvoyer — pas une chaîne vide — pour une colonne inconnue | `currentTiddler` = `currentColumn` |
| `$:/tags/nk-dyntable/ColumnHintFilter` | un filtre qui donne l’infobulle de l’en-tête de colonne, même contrat que les filtres de libellé (le premier qui renvoie quelque chose l’emporte ; rien pour une colonne inconnue) ; pas d’infobulle si aucun ne répond | `currentTiddler` = `currentColumn` |
| `$:/tags/nk-dyntable/ColumnNoCalcFilter` | un filtre qui renvoie quelque chose pour une colonne que les lignes `footer` ne nommant aucune colonne (sans `@`) doivent ignorer — des codes d’allure numérique, pas des quantités ; une colonne nommée après `@` est tout de même calculée | `currentTiddler` = `currentColumn` |
| `$:/tags/nk-dyntable/Procedure` | procédures et fonctions importées dans chaque tableau (`\import`), à l’usage des modèles | — |

Un modèle de corps voit `currentRecord` (le tiddler de la ligne), `currentColumn` (le champ ou l’index), `tempTableEdit` (`getindex[mode]` vaut `edit` en mode édition) et `tempTableSort` (`getindex[sortIndex]` : la colonne de tri, verrouillée en mode édition), et peut utiliser les chaînes `dyntable-lingo`/`dyntable-lingo-text` (`Tables/Select`, `Tables/Format/Date`…) et les classes de cellule (`nk-dyntable-cell-left`, `nk-dyntable-col-fixedsize`, `nk-dyntable-date`, `nk-dyntable-overdue`, `nk-dyntable-locked-cell`). Ces noms constituent le contrat : [TW-PKM](https://github.com/nikorion/TW-PKM) s’appuie dessus pour les colonnes du plugin PKM (`src/pkm/fields/dyntable/`), donc un renommage ici le casse.

## Crédits

Les icônes viennent de [Lucide](https://lucide.dev). Les paramètres suivent ceux de [Shiraz](https://github.com/kookma/TW-Shiraz), de Mohammad Rahmani, pour que les appels existants marchent encore. Le tableau et ses classes en viennent. `mailto` et les boutons de la page viennent de [Tweaks](https://github.com/kookma/TW-Tweaks), du même auteur. L’idée du lien à côté d’un onglet vient de [Link to Tabs](https://wikilabs.github.io/editions/link-to-tabs/), de Mario Pietsch. Les logos des systèmes viennent de [Simple Icons](https://simpleicons.org) (CC0).

Développé avec l’aide d’Anthropic Claude pour le code, la relecture et la documentation.

## Licence

Licence MIT : voir `LICENSE`. Les icônes de Lucide sont sous licence ISC, gardée dans le plugin.
