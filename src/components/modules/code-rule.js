/*\
title: $:/plugins/nikorion/components/modules/code-rule.js
type: application/javascript
module-type: wikirule

Code blocks with more than a language. Replaces the rule of the core, whose name it bears: a block written for
the core gives the same widget as before.

```bash Linux title="install.sh" {2,5-7}
sudo apt install git
```

After the language, in any order: the system, a file name, the lines to mark. Blocks that follow one another, each
with a system, become the tabs of one block.

\*/

"use strict";

exports.name = "codeblock";
exports.types = {block: true};

// Without a space after the language, exactly what the core reads. No backquote in the rest: that is inline code
var OPENING = "```([\\w-]*)(?:[ \\t]+([^`\\r\\n]*))?\\r?\\n";

exports.init = function(parser) {
	this.parser = parser;
	this.matchRegExp = new RegExp(OPENING,"mg");
};

/* The text after the language: {system, title, lines} */
function parseInfo(info) {
	var result = {system: "", title: "", lines: ""};
	result.system = (info || "")
		.replace(/(^|\s)title=(?:"([^"]*)"|'([^']*)')/,function(match,space,double,single) {
			result.title = double || single || "";
			return " ";
		})
		.replace(/\{([\d,\s-]+)\}/,function(match,lines) {
			result.lines = lines.replace(/\s/g,"");
			return " ";
		})
		.replace(/\s+/g," ").trim();
	return result;
}

/* Reads one block, whose opening line is already matched, and moves the parser past it */
function readBlock(parser,match) {
	var source = parser.source,
		start = match.index,
		codeStart = start + match[0].length,
		reEnd = /(\r?\n```$)/mg,
		info = parseInfo(match[2]),
		end, codeEnd;
	reEnd.lastIndex = codeStart;
	var closing = reEnd.exec(source);
	codeEnd = closing ? closing.index : parser.sourceLength;
	end = closing ? closing.index + closing[0].length : parser.sourceLength;
	parser.pos = end;
	var attributes = {
		code: {type: "string", value: source.substring(codeStart,codeEnd), start: codeStart, end: end},
		language: {type: "string", value: match[1], start: start + 3, end: start + 3 + match[1].length}
	};
	["system","title","lines"].forEach(function(name) {
		if(info[name]) {
			attributes[name] = {type: "string", value: info[name]};
		}
	});
	return {type: "codeblock", attributes: attributes, start: start, end: end};
}

exports.parse = function() {
	var parser = this.parser,
		blocks = [readBlock(parser,this.match)],
		reNext = new RegExp("\\s*?\\n\\s*?(" + OPENING + ")","y");
	while(blocks[blocks.length - 1].attributes.system) {
		reNext.lastIndex = parser.pos;
		var next = reNext.exec(parser.source);
		if(!next || !parseInfo(next[3]).system) {
			break;
		}
		var match = [next[1],next[2],next[3]];
		match.index = reNext.lastIndex - next[1].length;
		blocks.push(readBlock(parser,match));
	}
	if(blocks.length === 1) {
		return blocks;
	}
	return [{type: "codetabs", attributes: {}, children: blocks}];
};
