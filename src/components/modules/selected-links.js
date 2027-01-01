/*\
title: $:/plugins/nikorion/components/modules/selected-links.js
type: application/javascript
module-type: startup

Marks what the browsers leave out of the text selected with the mouse or the keyboard:
- the links whose end is selected: class nk-link-selected
- the inline codes whose start or end is selected: classes nk-code-selected-start and nk-code-selected-end
- the highlighted passages, the same way: classes nk-mark-selected-start and nk-mark-selected-end
- the inline codes cut by the selection and written on one line: class nk-code-cut, with the place of the selected part in
  --nk-cut-from and --nk-cut-width. Firefox colours the height of the letters only, less than the text around: a theme can
  paint that part itself

A theme may draw an icon after a link (Bristol, Folio and Kern do). It is not text, so the browsers leave it out of the
selection: a hole in the colour. With this class, a theme gives it the colours of the selection. Only the look changes:
the icon is still no part of what is copied. The same goes for the room a theme leaves in the frame of a code or at the
ends of a highlighted passage.
Without this module, the holes stay, and nothing else.

\*/

(function(){

"use strict";

exports.name = "nk-selected-links";
exports.platforms = ["browser"];
exports.after = ["render"];
exports.synchronous = true;

const LINKS = "a.tc-tiddlylink, a.tc-tiddlylink-external", CODES = ":not(pre) > code",
	HIGHLIGHTS = "mark:not(.nk-code-line), .tc-inline-style",
	// Class, elements, which end of them must be selected
	MARKS = [
		["nk-link-selected",LINKS,"end"],
		["nk-code-selected-start",CODES,"start"],
		["nk-code-selected-end",CODES,"end"],
		["nk-mark-selected-start",HIGHLIGHTS,"start"],
		["nk-mark-selected-end",HIGHLIGHTS,"end"]
	];

/* Whether a range holds the first or the last letter of an element. Its letters, not its edges: a selection made with the
   mouse stops within the element, at the edge of its text, which is not the edge of the element */
function holdsEnd(range,element,end) {
	const walker = document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
	let text = null;
	while(walker.nextNode()) {
		if(walker.currentNode.length) {
			text = walker.currentNode;
			if(end === "start") {
				break;
			}
		}
	}
	if(!text) {
		return range.comparePoint(element,end === "start" ? 0 : element.childNodes.length) === 0;
	}
	const from = end === "start" ? 0 : text.length - 1;
	return range.comparePoint(text,from) === 0 && range.comparePoint(text,from + 1) === 0;
}

/* The elements with an end within a range. Not those of an editor, which redraws its own */
function elementsIn(range,selector,end) {
	const node = range.commonAncestorContainer,
		root = node.nodeType === 1 ? node : node.parentElement;
	if(!root) {
		return [];
	}
	// The selection may lie within one element, up to its end
	const around = root.closest(selector),
		elements = Array.from(root.querySelectorAll(selector));
	if(around) {
		elements.push(around);
	}
	return elements.filter((element) => !element.isContentEditable && holdsEnd(range,element,end));
}

/* Whether an element is selected from end to end */
function isWhole(selection,element) {
	for(let i = 0; i < selection.rangeCount; i++) {
		const range = selection.getRangeAt(i);
		if(holdsEnd(range,element,"start") && holdsEnd(range,element,"end")) {
			return true;
		}
	}
	return false;
}

/* The part of a code that is selected, in pixels from its edge: null if the code is whole, untouched or on several lines */
function cutOf(range,element) {
	const start = holdsEnd(range,element,"start"),
		end = holdsEnd(range,element,"end");
	if((start && end) || !range.intersectsNode(element) || element.getClientRects().length !== 1) {
		return null;
	}
	const part = document.createRange();
	part.selectNodeContents(element);
	if(part.comparePoint(range.startContainer,range.startOffset) === 0) {
		part.setStart(range.startContainer,range.startOffset);
	}
	if(part.comparePoint(range.endContainer,range.endOffset) === 0) {
		part.setEnd(range.endContainer,range.endOffset);
	}
	const box = element.getBoundingClientRect(),
		selected = part.getBoundingClientRect(),
		// The room in the frame goes with the end that is selected
		from = start ? 0 : selected.left - box.left,
		to = end ? box.width : selected.right - box.left;
	return part.collapsed || to <= from ? null : {from: from, width: to - from};
}

/* The codes cut by the selection, with their selected part */
function cutCodes(selection) {
	const cuts = new Map();
	for(let i = 0; i < selection.rangeCount; i++) {
		const range = selection.getRangeAt(i);
		// Only a code that holds an end of the selection can be cut
		[range.startContainer,range.endContainer].forEach((node) => {
			const element = (node.nodeType === 1 ? node : node.parentElement).closest(CODES),
				cut = element && !element.isContentEditable && cutOf(range,element);
			if(cut) {
				cuts.set(element,cut);
			}
		});
	}
	return cuts;
}

exports.startup = function() {
	let cut = new Map();
	const marked = MARKS.map(() => new Set());
	let waiting = false;
	const update = function() {
		waiting = false;
		const selection = document.getSelection();
		MARKS.forEach(([name,selector,end],index) => {
			const found = new Set();
			if(selection && !selection.isCollapsed) {
				// Firefox may have several ranges
				for(let i = 0; i < selection.rangeCount; i++) {
					elementsIn(selection.getRangeAt(i),selector,end).forEach((element) => found.add(element));
				}
			}
			// A passage cut by the selection and written on several lines: a theme paints the room at the ends of each of its lines,
			// those the selection does not reach too
			if(selector === HIGHLIGHTS) {
				found.forEach((element) => {
					if(element.getClientRects().length > 1 && !isWhole(selection,element)) {
						found.delete(element);
					}
				});
			}
			marked[index].forEach((element) => found.has(element) || element.classList.remove(name));
			found.forEach((element) => element.classList.add(name));
			marked[index] = found;
		});
		const cuts = selection && !selection.isCollapsed ? cutCodes(selection) : new Map();
		cut.forEach((part,element) => {
			if(!cuts.has(element)) {
				element.classList.remove("nk-code-cut");
				element.style.removeProperty("--nk-cut-from");
				element.style.removeProperty("--nk-cut-width");
			}
		});
		cuts.forEach((part,element) => {
			element.classList.add("nk-code-cut");
			element.style.setProperty("--nk-cut-from",part.from + "px");
			element.style.setProperty("--nk-cut-width",part.width + "px");
		});
		cut = cuts;
	};
	// A narrower window may send the end of a code to the next line
	window.addEventListener("resize",function() {
		if(cut.size && !waiting) {
			waiting = true;
			window.requestAnimationFrame(update);
		}
	});
	document.addEventListener("selectionchange",function() {
		// Typing moves the cursor, which is a selection too: nothing to do then
		if(waiting || (!cut.size && !marked.some((set) => set.size) && document.getSelection().isCollapsed)) {
			return;
		}
		waiting = true;
		window.requestAnimationFrame(update);
	});
};

})();
