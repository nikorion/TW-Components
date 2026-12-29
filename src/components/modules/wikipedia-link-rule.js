/*\
title: $:/plugins/nikorion/components/modules/wikipedia-link-rule.js
type: application/javascript
module-type: wikirule

A link to Wikipedia written without a title shows the name of the article, read from its address:

[[https://en.wikipedia.org/wiki/Latin_alphabet]] shows "Latin alphabet"

Extends the rule of the core, whose name it bears: the core still makes the link, so it is the same as any link to
another site, for the themes too. Only its text changes, and only when the address stands alone between the brackets.

\*/

"use strict";

var core = require("$:/core/modules/parsers/wikiparser/rules/prettylink.js");

// The language, the mobile site or not, then the article, and the section if any
var ARTICLE = /^https?:\/\/[\w-]+(?:\.m)?\.wikipedia\.org\/wiki\/([^?#]+)(?:\?[^#]*)?(?:#(.+))?$/;

$tw.utils.extend(exports,core);

function decode(text) {
	return decodeURIComponent(text).replace(/_/g," ");
}

/* The name of the article, or undefined: not an article of Wikipedia, or an address wrongly encoded */
function getArticleName(url) {
	var match = ARTICLE.exec(url);
	if(!match) {
		return undefined;
	}
	try {
		return decode(match[1]) + (match[2] ? " § " + decode(match[2]) : "");
	} catch(_e) {
		return undefined;
	}
}

exports.parse = function() {
	var name = this.match[2] ? undefined : getArticleName(this.match[1]),
		tree = core.parse.call(this),
		text = tree[0] && tree[0].children && tree[0].children[0];
	if(name && text && text.type === "text") {
		text.text = name;
	}
	return tree;
};
