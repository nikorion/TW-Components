# TW-Components

**English** · [Français](README.fr.md)

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

A TiddlyWiki plugin with three components for the content of a note: callout, badge and card. Colour only tells a state; it never decorates.

## Overview

| Component | Role | Example |
|---|---|---|
| `callout` | a framed remark | `<<callout warning "Back up first.">>` |
| `badge` | a short label in the text | `<<badge success "Tested">>` |
| `card` | one subject, set apart | `<<card header:"OGG" text:"A container.">>` |

The plugin’s readme lists every parameter and type.

## The rule on colour

Four states have a colour: `info`, `success`, `warning` and `danger`. Everything else keeps the colours of the text, and is told apart by its icon and title. A state is never shown by colour alone: its icon always comes with it.

No colour is written in the stylesheets. They all come from the palette, in this order:

1. `nk-<state>-line`, `nk-<state>` and `nk-<state>-bg`, if the palette and the theme provide them (Folio does);
2. otherwise the `stability-*` keys of TiddlyWiki, mixed with the text colour. Used alone, some of them are hard to see on a dark background.

The colour of a state reaches a contrast of at least 3:1 with the palettes of TiddlyWiki 5.4.1. The contrast of the text itself depends on the palette.

## Installation

The plugin is not published yet. Build it, then drag `dist/TW-Components-Plugin.json` onto your wiki. It requires TiddlyWiki 5.4.0 or later.

## Development

Clone [tw-dev](https://github.com/nikorion/tw-dev) next to this repository: `pnpm dev` runs it.

```sh
pnpm install
pnpm dev      # dev wiki with hot reload; the URL is printed on start
pnpm build    # dist/TW-Components-Plugin.json and docs/ (demo wiki)
```

`pnpm build` alone needs `TIDDLYWIKI_PLUGIN_PATH`: point it to `../tw-dev/.state/TW-Components/plugins`, created by `pnpm dev`.

## Structure

Each component has its own folder in `src/components/`, with its procedure and its stylesheet in separate files. `styles/states.css` holds the only thing they share: the colours of the states.

**Add a type of callout**: create a tiddler in `callout/types/`, with the icon as its text, and its name in the `callout.multids` file of each language. Give it a `state` field only if it tells one of the four states.

**Restyle a component from a theme**: target its `nk-*` classes and the `data-nk-state` attribute. The plugin needs no theme, and no theme needs the plugin.

## Credits

The icons come from [Lucide](https://lucide.dev). The parameters follow those of [Shiraz](https://github.com/kookma/TW-Shiraz) by Mohammad Rahmani, so that existing calls still work.

Developed with assistance from Anthropic Claude for code, review and documentation.

## License

MIT License: see `LICENSE`. The Lucide icons are under the ISC licence, kept in the plugin.
