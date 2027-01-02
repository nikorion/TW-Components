/*\
title: $:/plugins/nikorion/components/modules/selected-links.js
type: application/javascript
module-type: startup

Marks what the browsers leave out of the text selected with the mouse or the keyboard:
- the links whose end is selected: class nk-link-selected
- the inline codes whose start or end is selected: classes nk-code-selected-start and nk-code-selected-end
- the highlighted passages, the same way: classes nk-mark-selected-start and nk-mark-selected-end
- the highlighted passages cut by the selection: class nk-mark-cut instead, and --nk-rims, the room at the ends of each of their
  lines that the selection reaches, as layers of background, to paint in a box at the top left of the passage
- the inline codes cut by the selection and written on one line: class nk-code-cut, with the place of the selected part in
  --nk-cut-from and --nk-cut-width. Firefox colours the height of the letters only, less than the text around: a theme can
  paint that part itself
- the bold, slanted, underlined, struck, raised and lowered words and the keys, selected from end to end: class nk-selected. The
  browsers colour the letters of a key only, and Firefox leaves gaps around small, raised or lowered letters
- the keys, the raised and lowered words, and in Firefox the links, the codes and the bold words: --nk-above and --nk-below, the room between their letters (the
  inside of the frame for a key) and the box of the text on the same line, negative where they go past it. Firefox rounds the height of each font to the pixels of the screen, so no fixed size is right everywhere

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
	WORDS = "strong, b, em, i, u, ins, s, strike, del, sup, sub, kbd",
	OTHER_HEIGHTS = "strong, b, sup, sub, kbd, code, small, a",
	BLOCKS = "p, li, dd, dt, td, th, blockquote, figcaption, summary, div, h1, h2, h3, h4, h5, h6",
	ROOMS = ["--nk-above","--nk-below"],
	UNEVEN = typeof CSS !== "undefined" && CSS.supports("-moz-appearance","none") ? "strong, b, sup, sub, kbd, " + CODES + ", " + LINKS : "sup, sub, kbd",
	// Of the ends of a cut passage over its letters, in pixels (rimsOf)
	OVERLAP = typeof CSS !== "undefined" && CSS.supports("-moz-appearance","none") ? 0 : 1,
	// Class, elements, which end of them must be selected
	MARKS = [
		["nk-link-selected",LINKS,"end"],
		["nk-code-selected-start",CODES,"start"],
		["nk-code-selected-end",CODES,"end"],
		["nk-mark-selected-start",HIGHLIGHTS,"start"],
		["nk-mark-selected-end",HIGHLIGHTS,"end"],
		["nk-selected",WORDS,"both"]
	];

/* Whether a range holds the first or the last letter of an element. Its letters, not its edges: a selection made with the
   mouse stops within the element, at the edge of its text, which is not the edge of the element */
function holdsEnd(range,element,end) {
	if(end === "both") {
		return holdsEnd(range,element,"start") && holdsEnd(range,element,"end");
	}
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

const RIMS = ["--nk-rims","--nk-rims-width","--nk-rims-height","--nk-rims-left"];

/* The room at both ends of each line of a passage, where the selection reaches the first or the last letter of that line.
   Browsers give one look to all the lines of an element: each room has its place here, measured from the top left corner */
function rimsOf(range,element) {
	const style = window.getComputedStyle(element),
		before = parseFloat(style.paddingLeft),
		after = parseFloat(style.paddingRight),
		lines = Array.from(element.getClientRects()).filter((line) => line.width > before + after),
		part = document.createRange();
	part.selectNodeContents(element);
	if(part.comparePoint(range.startContainer,range.startOffset) === 0) {
		part.setStart(range.startContainer,range.startOffset);
	}
	if(part.comparePoint(range.endContainer,range.endOffset) === 0) {
		part.setEnd(range.endContainer,range.endOffset);
	}
	if(part.collapsed || !lines.length) {
		return null;
	}
	const selected = Array.from(part.getClientRects()).filter((rect) => rect.width > 0),
		left = Math.min(...lines.map((line) => line.left)),
		right = Math.max(...lines.map((line) => line.right)),
		origin = lines[0],
		layers = [];
	// Each room overlaps the selected letters by 1px: Chrome softens the two edges that meet at 125 or 150%, and showed a hairline.
	// Not in Firefox, which rounds both to the same pixel: the overlap cut the frame of a key
	lines.forEach((line) => {
		const middle = (line.top + line.bottom) / 2,
			here = selected.filter((rect) => rect.top < middle && rect.bottom > middle),
			layer = (x,width) => layers.push("linear-gradient(var(--nk-sel),var(--nk-sel)) " + (x - left) + "px " + (line.top - origin.top) + "px / " + width + "px " + line.height + "px no-repeat");
		if(before && here.some((rect) => rect.left < line.left + before + 1)) {
			layer(line.left,before + OVERLAP);
		}
		if(after && here.some((rect) => rect.right > line.right - after - 1)) {
			layer(line.right - after - OVERLAP,after + OVERLAP);
		}
	});
	return layers.length ? [layers.join(", "),(right - left) + "px",(lines[lines.length - 1].bottom - origin.top) + "px",(left - origin.left) + "px"] : null;
}

/* The room above and below a word, up to the height of the text on the same line: null without such a text */
function roomsOf(element) {
	const block = element.parentElement.closest(BLOCKS),
		box = element.getClientRects()[0];
	if(!block || !box) {
		return null;
	}
	const style = window.getComputedStyle(element),
		edge = element.matches("kbd") ? "border$Width" : "padding$",
		top = box.top + parseFloat(style[edge.replace("$","Top")]),
		bottom = box.bottom - parseFloat(style[edge.replace("$","Bottom")]),
		middle = (top + bottom) / 2,
		walker = document.createTreeWalker(block,NodeFilter.SHOW_TEXT),
		range = document.createRange();
	while(walker.nextNode()) {
		const text = walker.currentNode;
		if(text.parentElement.closest(OTHER_HEIGHTS) || text.parentElement.closest(BLOCKS) !== block) {
			continue;
		}
		range.selectNodeContents(text);
		const line = Array.from(range.getClientRects()).find((rect) => rect.width > 0 && rect.top < middle && rect.bottom > middle);
		if(line) {
			return [(top - line.top) + "px",(line.bottom - bottom) + "px"];
		}
	}
	return null;
}

/* The passages cut by the selection */
function cutPassages(selection) {
	const passages = new Map();
	for(let i = 0; i < selection.rangeCount; i++) {
		const range = selection.getRangeAt(i);
		[range.startContainer,range.endContainer].forEach((node) => {
			const element = (node.nodeType === 1 ? node : node.parentElement).closest(HIGHLIGHTS);
			if(element && !element.isContentEditable && !isWhole(selection,element)) {
				const rims = rimsOf(range,element);
				if(rims) {
					passages.set(element,rims);
				}
			}
		});
	}
	return passages;
}

exports.startup = function() {
	let cut = new Map(),
		passages = new Map();
	const marked = MARKS.map(() => new Set());
	let waiting = false,
		rooms = new Map();
	// Only the words that the selection has just reached; all the places are read before any is written
	const measure = function(found) {
		rooms.forEach((value,element) => {
			if(!found.has(element)) {
				ROOMS.forEach((name) => element.style.removeProperty(name));
				rooms.delete(element);
			}
		});
		const added = Array.from(found).filter((element) => !rooms.has(element) && element.matches(UNEVEN)).map((element) => [element,roomsOf(element)]);
		added.forEach(([element,value]) => {
			rooms.set(element,value);
			if(value) {
				ROOMS.forEach((name,index) => element.style.setProperty(name,value[index]));
			}
		});
	};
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
			// A passage cut by the selection has its own way (rimsOf)
			if(selector === HIGHLIGHTS) {
				found.forEach((element) => isWhole(selection,element) || found.delete(element));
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
		measure(new Set(marked.flatMap((set) => Array.from(set)).concat(Array.from(cuts.keys()))));
		const reached = selection && !selection.isCollapsed ? cutPassages(selection) : new Map();
		passages.forEach((value,element) => {
			if(!reached.has(element)) {
				element.classList.remove("nk-mark-cut");
				RIMS.forEach((name) => element.style.removeProperty(name));
			}
		});
		reached.forEach((value,element) => {
			element.classList.add("nk-mark-cut");
			RIMS.forEach((name,index) => element.style.setProperty(name,value[index]));
		});
		passages = reached;
	};
	// A narrower window moves the words from line to line
	window.addEventListener("resize",function() {
		// Another zoom changes the rounding
		rooms.clear();
		if((cut.size || passages.size || marked.some((set) => set.size)) && !waiting) {
			waiting = true;
			window.requestAnimationFrame(update);
		}
	});
	document.addEventListener("selectionchange",function() {
		// Typing moves the cursor, which is a selection too: nothing to do then
		if(waiting || (!cut.size && !passages.size && !marked.some((set) => set.size) && document.getSelection().isCollapsed)) {
			return;
		}
		waiting = true;
		window.requestAnimationFrame(update);
	});
};

})();
