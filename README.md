# TW-Components

**English** · [Français](README.fr.md)

![Status](https://img.shields.io/badge/status-experimental-orange)
![TiddlyWiki](https://img.shields.io/badge/TiddlyWiki-%E2%89%A55.4.0-blue)

A TiddlyWiki plugin with six components for the content of a note: callout, badge, card, example, table and code block. All the colours come from the palette of the wiki.

## Overview

| Component | Role | Example |
|---|---|---|
| `callout` | a framed remark | `<<callout warning "Back up first.">>` |
| `badge` | a short label in the text | `<<badge success "Tested">>` |
| `card` | one subject, set apart | `<<card header:"OGG" text:"A container.">>` |
| `ex` | a text under study, told apart from the comment about it | `<<ex "It is raining.">>` |
| `table` | a sortable table, written as CSV (comma-separated values) in the note | `<<table class:"thead-blue">>` |
| code block | a block of code with its language, its system, tabs for several systems, and a copy button | ` ```sh Linux ` |

Classes such as `table-lines` or `thead-blue` also change the look of any table, those in WikiText included.

The plugin’s readme lists every parameter, type and class.

An address of Wikipedia alone between brackets, `[[https://en.wikipedia.org/wiki/Latin_alphabet]]`, shows the name of the article.

`<<mailto "name@example.com" "Write to us">>` makes a link to an email address.

Two classes place things in a note: `columns` puts a list in up to 3 columns, and `side-by-side` sets tables or sections next to each other as long as they fit.

## In the interface

- **Tabs**: a link beside the selected tab opens the tiddler that the tab shows. It is there for every set of tabs, those of the sidebar and of the control panel included.
- **Page buttons**: while the sidebar is closed, its buttons show at the top right, with the advanced search. A setting turns this off.
- **Editor**: a button changes the case of the selected text, and the stamp button offers a callout, a badge, a card and a table. In a wiki in French, it also offers the non-breaking spaces and the quotation marks « ».

## The rule on colour

Each type of callout has its own colour, and a badge takes the colour of one of the 4 states: `info`, `success`, `warning` or `danger`. Only `note` and `todo` share one, the grey. A colour never stands alone: an icon always comes with it. A card tells no type and no state, so it has no colour.

One exception: the headings of a table can take one of 8 pale tints, at the choice of the writer. The tint has no meaning.

No colour is written in the stylesheets. They all come from the palette, in this order:

1. the keys of the palette, if it has them (those of Bristol, Folio and Kern do): `nk-<kind>-head` for the title of a callout and for a badge, `nk-<kind>-body` for the rest of a callout, `nk-<kind>-line` for the line at its start, `nk-<kind>-icon` for the icon;
2. otherwise the 4 `stability-*` keys of TiddlyWiki, alone or in pairs, mixed with the text colour. Used alone, some of them are hard to see on a dark background. The backgrounds of a callout then take a little of the colour, over the background of the note.

The tints of the headings follow the same order: `nk-thead-<hue>`, if the palette provides it, otherwise a little of the colours above over the background of the note. A palette may also give the colour of the text on the title of a callout and on these headings: `nk-tint-tx`, and that of the lines of such a table: `nk-thead-<hue>-line`. `nk-thead-strong` is the ground of the headings of the stronger table with no tint (`thead-strong`); with `-row`, `-foot` and `-tx` after the name, those of the rows and of the total, and the text. Without them, the greys come from the background of the note.

A code block takes the colours of the official Highlight plugin, or of the theme. `nk-code-mark` is the background of the marked lines.

The colour of each type and state reaches a contrast of at least 3:1 with the palettes of TiddlyWiki 5.4.1. The contrast of the text itself depends on the palette.

## Installation

**Live demo**: [nikorion.github.io/TW-Components](https://nikorion.github.io/TW-Components/), to try the plugin before installing it.

**From the nikorion plugin library** (TiddlyWiki then offers each new version as an update):

1. On [nikorion.github.io/TW-Plugin-Library](https://nikorion.github.io/TW-Plugin-Library/), drag the **nikorion plugin library** button onto your wiki (once per wiki).
2. Open *Control Panel → Plugins → Get more plugins → Open plugin library*, choose the nikorion tab and install **Components**.

**By hand**: download [`TW-Components-Plugin.json`](https://nikorion.github.io/TW-Components/TW-Components-Plugin.json) and drag it onto your wiki, then reload the page.

It requires TiddlyWiki 5.4.0 or later.

It replaces the former Table plugin (`$:/plugins/nikorion/table`), no longer published: `<<table>>` and the classes keep their names.

## Development

Clone [tw-dev](https://github.com/nikorion/tw-dev) next to this repository: `pnpm dev` runs it.

```sh
pnpm install
pnpm lint     # check the JavaScript modules
pnpm dev      # dev wiki with hot reload; the URL is printed on start
pnpm build    # dist/TW-Components-Plugin.json and docs/ (demo wiki)
```

`pnpm build` alone needs `TIDDLYWIKI_PLUGIN_PATH`: point it to `../tw-dev/.state/TW-Components/plugins`, created by `pnpm dev`.

The dev wiki takes the Folio theme from the local sources of [TW-Themes](https://github.com/nikorion/TW-Themes). The demo does not hold it: it loads the published theme when it opens (`demo/online-theme.tid`), and opens with Vanilla if it cannot.

## Structure

Each component has its own folder in `src/components/`, with its procedure and its stylesheet in separate files. `styles/kinds.css` holds the only thing they share: the colours.

**Add a type of callout**: create a tiddler in `callout/types/`, with the icon as its text, and its name in the `callout.multids` file of each language. Its `kind` field names its colour: one that exists, or a new one to add to `styles/kinds.css`.

**Code block**: its JavaScript is in `modules/`. `code-rule.js` reads the three backquotes, in place of the rule of the core; `code-block.widget.js` puts a frame around the block that the core and Highlight make; `code-tabs.widget.js` draws the tabs. Outside a browser, only the block of the core is drawn: TiddlyWiki reads its stylesheets through the same widget.

**Line breaks in tables**: `modules/table-breaks.js` extends the text widget. In a cell, it wraps each date or name with a digit in a `nk-nobreak` element and puts a `<wbr>` after the slashes of a path. TiddlyWiki 5.5.0 brings a hook for this, `th-rendering-text`.

**Selected links**: `modules/selected-links.js` gives the class `nk-link-selected` to each link whose end is in the selected text. A theme can then colour its icon, which the browsers leave out of the selection. It also gives `nk-code-selected-start` and `nk-code-selected-end` to each inline code whose start or end is selected, for the room a theme leaves in its frame.

**Follow TiddlyWiki**: at each new version, compare `snippets/stamp-dropdown.tid`, `modules/code-rule.js` and `tabs/tab-link.tid` with the originals. They replace a tiddler, a rule and a macro (`tabs-tab`) of the core, which has no hook for this.

**Restyle a component from a theme**: target its `nk-*` classes and the `data-nk-kind` attribute. The font of `ex` is the `--nk-heading-font` variable, if the theme sets it. The plugin needs no theme, and no theme needs the plugin.

## Credits

The icons come from [Lucide](https://lucide.dev). The parameters follow those of [Shiraz](https://github.com/kookma/TW-Shiraz) by Mohammad Rahmani, so that existing calls still work. The table and its classes come from it. `mailto` and the page buttons come from [Tweaks](https://github.com/kookma/TW-Tweaks), by the same author. The idea of the link beside a tab comes from [Link to Tabs](https://wikilabs.github.io/editions/link-to-tabs/), by Mario Pietsch. The logos of the systems come from [Simple Icons](https://simpleicons.org) (CC0).

Developed with assistance from Anthropic Claude for code, review and documentation.

## License

MIT License: see `LICENSE`. The Lucide icons are under the ISC licence, kept in the plugin.
