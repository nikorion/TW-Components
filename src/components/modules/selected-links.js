/*\
title: $:/plugins/nikorion/components/modules/selected-links.js
type: application/javascript
module-type: startup

Marks the links whose end is within the text selected with the mouse or the keyboard: class nk-link-selected

A theme may draw an icon after a link (Bristol, Folio and Kern do). It is not text, so the browsers leave it out of the
selection: a hole in the colour. With this class, a theme gives it the colours of the selection. Only the look changes:
the icon is still no part of what is copied. Without this module, the hole stays, and nothing else.

\*/

(function(){

"use strict";

exports.name = "nk-selected-links";
exports.platforms = ["browser"];
exports.after = ["render"];
exports.synchronous = true;

const CLASS = "nk-link-selected", LINKS = "a.tc-tiddlylink, a.tc-tiddlylink-external";

/* The links that end within a range */
function linksIn(range) {
	const node = range.commonAncestorContainer,
		root = node.nodeType === 1 ? node : node.parentElement;
	if(!root) {
		return [];
	}
	// The selection may lie within one link, up to its end
	const around = root.closest(LINKS),
		links = Array.from(root.querySelectorAll(LINKS));
	if(around) {
		links.push(around);
	}
	return links.filter((link) => range.comparePoint(link,link.childNodes.length) === 0);
}

exports.startup = function() {
	let marked = new Set(), waiting = false;
	const update = function() {
		waiting = false;
		const selection = document.getSelection(), found = new Set();
		if(selection && !selection.isCollapsed) {
			// Firefox may have several ranges
			for(let i = 0; i < selection.rangeCount; i++) {
				linksIn(selection.getRangeAt(i)).forEach((link) => found.add(link));
			}
		}
		marked.forEach((link) => found.has(link) || link.classList.remove(CLASS));
		found.forEach((link) => link.classList.add(CLASS));
		marked = found;
	};
	document.addEventListener("selectionchange",function() {
		// Typing moves the cursor, which is a selection too: nothing to do then
		if(waiting || (!marked.size && document.getSelection().isCollapsed)) {
			return;
		}
		waiting = true;
		window.requestAnimationFrame(update);
	});
};

})();
