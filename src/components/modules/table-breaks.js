/*\
title: $:/plugins/nikorion/components/modules/table-breaks.js
type: application/javascript
module-type: widget-subclass

Where the text of a table may go to the next line. Chrome breaks after every hyphen, so a narrow column cut a date into
three lines, and a dated file name into five. In the cells of a table only:

- a word that holds a digit and a hyphen (2026-12-30, wiki-kms-2026-12-30.log) stays whole;
- a path or an address may break after each of its slashes, else it would hold the column open.

Words without a digit (well-known) still break after their hyphen. Nothing is added to the text itself: what is copied
from the table is what was written.

CSS has no property for this. TiddlyWiki 5.5.0 adds a hook for the text (th-rendering-text), 5.4 has none.

\*/

"use strict";

var WORDS = /(\s+|(?<=[\\/]))/, // the spaces are kept
	LONGEST = 40; // beyond, a word may break: whole, it would make the table scroll

exports.baseClass = "text";

exports.name = "text";

exports.constructor = function(parseTreeNode,options) {
	this.initialise(parseTreeNode,options);
};

exports.prototype = {};

/* The text of a cell, and not that of a block of code or of a list of choices in it */
function isInCell(widget) {
	for(var parent = widget.parentWidget; parent; parent = parent.parentWidget) {
		if(parent.tag === "td" || parent.tag === "th") {
			return true;
		}
		if(/^(?:pre|style|script|textarea|option|svg|table)$/.test(parent.tag)) {
			return false;
		}
	}
	return false;
}

function isWhole(word) {
	return word.length <= LONGEST && /\d/.test(word) && /[^\s-]-[^\s-]/.test(word);
}

/* After the slash that ends this piece: in a path or an address, not in km/h, 30/12/2026 or the two slashes of https:// */
function mayBreakAfter(pieces,index) {
	var next = pieces[index + 1];
	return /[^\\/][\\/]$/.test(pieces[index]) && !!next && /^[^\s\d\\/]/.test(next) &&
		(/:[\\/]$/.test(pieces[index]) || /[\\/]$/.test(next) || /[\\/]$/.test(pieces[index - 1] || ""));
}

/* The nodes for a text, or null when it holds nothing to keep whole nor to break */
function makeNodes(document,text) {
	var nodes = [],
		plain = "",
		found = false;
	function flush() {
		if(plain) {
			nodes.push(document.createTextNode(plain));
			plain = "";
		}
	}
	text.split(WORDS).filter(Boolean).forEach(function(piece,index,pieces) {
		if(isWhole(piece)) {
			flush();
			var span = document.createElement("span");
			span.className = "nk-nobreak";
			span.appendChild(document.createTextNode(piece));
			nodes.push(span);
			found = true;
		} else {
			plain += piece;
		}
		if(mayBreakAfter(pieces,index)) {
			flush();
			nodes.push(document.createElement("wbr"));
			found = true;
		}
	});
	flush();
	return found ? nodes : null;
}

exports.prototype.render = function(parent,nextSibling) {
	// The class extended here may be that of another plugin (Freelinks), not that of the core
	Object.getPrototypeOf(exports.constructor.prototype).render.call(this,parent,nextSibling);
	var node = this.domNodes[0];
	// Two quick tests first: every text of the page comes here
	if(this.document.isTiddlyWikiFakeDom || this.domNodes.length !== 1 || node.nodeType !== 3 || !/[-\\/]/.test(node.data) || !isInCell(this)) {
		return;
	}
	var nodes = makeNodes(this.document,node.data);
	if(nodes) {
		nodes.forEach(function(item) {
			parent.insertBefore(item,node);
		});
		parent.removeChild(node);
		this.domNodes = nodes;
	}
};
