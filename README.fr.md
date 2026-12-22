# TW-Components

[English](README.md) · **Français**

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

Un plugin TiddlyWiki qui apporte trois composants au contenu d’une note : le callout (remarque encadrée), le badge et la fiche. La couleur ne dit qu’un état ; elle ne décore jamais.

## Présentation

| Composant | Rôle | Exemple |
|---|---|---|
| `callout` | une remarque encadrée | `<<callout warning "Sauvegardez d’abord.">>` |
| `badge` | une courte étiquette dans le texte | `<<badge success "Testé">>` |
| `card` | une fiche, qui met un sujet à part | `<<card header:"OGG" text:"Un conteneur.">>` |

Le readme du plugin décrit tous les paramètres et tous les types.

## La règle sur la couleur

Quatre états ont une couleur : `info`, `success`, `warning` et `danger`. Tout le reste garde les couleurs du texte et se distingue par son icône et son titre. La couleur n’est jamais seule à dire un état : son icône l’accompagne toujours.

Aucune couleur n’est écrite dans les feuilles de style. Elles viennent toutes de la palette, dans cet ordre :

1. `nk-<état>-line`, `nk-<état>` et `nk-<état>-bg`, si la palette et le thème les fournissent (c’est le cas de Folio) ;
2. sinon, les clés `stability-*` de TiddlyWiki, mélangées à la couleur du texte. Seules, certaines se voient mal sur un fond sombre.

La couleur d’un état atteint un contraste d’au moins 3:1 avec les palettes de TiddlyWiki 5.4.1. Le contraste du texte lui-même dépend de la palette.

## Installation

Le plugin n’est pas encore publié. Construisez-le, puis glissez `dist/TW-Components-Plugin.json` sur votre wiki. Il nécessite TiddlyWiki 5.4.0 ou plus récent.

## Développement

Clonez [tw-dev](https://github.com/nikorion/tw-dev) à côté de ce dépôt : la commande `pnpm dev` l’exécute.

```sh
pnpm install
pnpm dev      # wiki de dev avec rechargement à chaud ; l'URL s'affiche au démarrage
pnpm build    # dist/TW-Components-Plugin.json et docs/ (wiki de démo)
```

La commande `pnpm build` seule a besoin de la variable `TIDDLYWIKI_PLUGIN_PATH` : faites-la pointer sur `../tw-dev/.state/TW-Components/plugins`, créé par `pnpm dev`.

## Structure

Chaque composant a son dossier dans `src/components/`, avec sa procédure et sa feuille de style dans des fichiers séparés. `styles/states.css` contient la seule chose qu’ils partagent : les couleurs des états.

**Ajouter un type de callout** : créez un tiddler dans `callout/types/`, avec l’icône pour texte, et ajoutez son nom au fichier `callout.multids` de chaque langue. Donnez-lui un champ `state` seulement s’il exprime un des quatre états.

**Changer le style depuis un thème** : visez les classes `nk-*` et l’attribut `data-nk-state`. Le plugin n’a besoin d’aucun thème, et aucun thème n’a besoin de lui.

## Crédits

Les icônes viennent de [Lucide](https://lucide.dev). Les paramètres suivent ceux de [Shiraz](https://github.com/kookma/TW-Shiraz), de Mohammad Rahmani, pour que les appels existants marchent encore.

Développé avec l’aide d’Anthropic Claude pour le code, la relecture et la documentation.

## Licence

Licence MIT : voir `LICENSE`. Les icônes de Lucide sont sous licence ISC, gardée dans le plugin.
