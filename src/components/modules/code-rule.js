/*\
title: $:/plugins/nikorion/components/modules/code-rule.js
type: application/javascript
module-type: wikirule

Code blocks with more than a language. Replaces the rule of the core, whose name it bears: a block written for
the core gives the same widget as before.

```bash Linux title="install.sh" {2,5-7}
sudo apt install git
```

After the language, in any order, the attributes of the widget <$codeblock>, written as for any widget: system, title
(a file name), lines (to mark), color, and language itself, with a text, a {{transclusion}}, a <<macro>> or a
{{{filter}}}. In short, bare words are the system, and {2,5-7} the lines:

```title="notes.txt"
```bash system="Linux" title=<<file>> lines="2,5-7" color=blue

Blocks that follow one another, each with a system, become the tabs of one block.

\*/

"use strict";

exports.name = "codeblock";
exports.types = {block: true};

// A language and no more: exactly what the core reads. No backquote in the rest: that is inline code. The attributes may
// also come at once, without a language
var OPENING = "```(?:([\\w-]*)(?:[ \\t]+([^`\\r\\n]*))?|([\\w-]+=[^`\\r\\n]+))\\r?\\n",
	ATTRIBUTE = /(?:language|system|title|lines|color)[ \t]*=/y,
	LINES = /\{([\d,\s-]+)\}/y,
	WORD = /[^\s{]+|\{/y;

function matchAt(regExp,source,pos) {
	regExp.lastIndex = pos;
	return regExp.exec(source);
}

exports.init = function(parser) {
	this.parser = parser;
	this.matchRegExp = new RegExp(OPENING,"mg");
};

/* The attributes written between two places of an opening line */
function parseInfo(source,pos,end) {
	var attributes = {},
		words = [], match, attribute;
	while(pos < end) {
		if(/\s/.test(source.charAt(pos))) {
			pos += 1;
			continue;
		}
		attribute = matchAt(ATTRIBUTE,source,pos) && $tw.utils.parseAttribute(source,pos);
		if(attribute && attribute.end <= end) {
			attributes[attribute.name] = attribute;
			pos = attribute.end;
			continue;
		}
		match = matchAt(LINES,source,pos);
		if(match && pos + match[0].length <= end) {
			attributes.lines = {type: "string", value: match[1].replace(/\s/g,"")};
		} else {
			match = matchAt(WORD,source,pos);
			words.push(match[0]);
		}
		pos += match[0].length;
	}
	if(words.length && !attributes.system) {
		attributes.system = {type: "string", value: words.join(" ")};
	}
	return attributes;
}

/* The attributes of an opening line, matched by OPENING at start */
function readInfo(source,start,match) {
	var info = match[2] || match[3] || "",
		from = start + 3 + (match[1] || "").length;
	from = info ? source.indexOf(info,from) : from;
	return parseInfo(source,from,from + info.length);
}

/* Reads one block, whose opening line is already matched, and moves the parser past it */
function readBlock(parser,match) {
	var source = parser.source,
		start = match.index,
		codeStart = start + match[0].length,
		language = match[1] || "",
		reEnd = /(\r?\n```$)/mg,
		end, codeEnd;
	reEnd.lastIndex = codeStart;
	var closing = reEnd.exec(source);
	codeEnd = closing ? closing.index : parser.sourceLength;
	end = closing ? closing.index + closing[0].length : parser.sourceLength;
	parser.pos = end;
	var attributes = $tw.utils.extend({
		code: {type: "string", value: source.substring(codeStart,codeEnd), start: codeStart, end: end},
		language: {type: "string", value: language, start: start + 3, end: start + 3 + language.length}
	},readInfo(source,start,match));
	return {type: "codeblock", attributes: attributes, start: start, end: end};
}

exports.parse = function() {
	var parser = this.parser,
		blocks = [readBlock(parser,this.match)],
		reNext = new RegExp("\\s*?\\n\\s*?(" + OPENING + ")","y");
	while(blocks[blocks.length - 1].attributes.system) {
		reNext.lastIndex = parser.pos;
		var next = reNext.exec(parser.source);
		if(!next) {
			break;
		}
		var match = next.slice(1);
		match.index = reNext.lastIndex - next[1].length;
		if(!readInfo(parser.source,match.index,match).system) {
			break;
		}
		blocks.push(readBlock(parser,match));
	}
	if(blocks.length === 1) {
		return blocks;
	}
	return [{type: "codetabs", attributes: {}, children: blocks}];
};
