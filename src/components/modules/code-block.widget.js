/*\
title: $:/plugins/nikorion/components/modules/code-block.widget.js
type: application/javascript
module-type: widget-subclass

<$codeblock>, with a frame around the block of the core: a heading that tells the system, the language and the file,
and a copy button that never lies over the code. The code itself is still made by the core and by highlight.js.

A block with none of these has no heading: the button stands in a column of its own. So does a block in the cell of a
table, where a heading would double the height of the row, unless it gives the name of a file.

Outside a browser, or in the simulated page that TiddlyWiki reads a text from, the block of the core alone: every
stylesheet of type text/css goes that way, and the words of the heading would end up in the styles.

\*/

"use strict";

var frame = require("$:/plugins/nikorion/components/modules/code-frame.js"),
	CoreCodeBlock = require("$:/core/modules/widgets/codeblock.js").codeblock;

exports.baseClass = "codeblock";

exports.name = "codeblock";

exports.constructor = function(parseTreeNode,options) {
	this.initialise(parseTreeNode,options);
};

exports.prototype = {};

exports.prototype.getBlock = function() {
	return {
		code: this.getAttribute("code",""),
		language: this.getAttribute("language",""),
		system: this.getAttribute("system","").trim(),
		title: this.getAttribute("title","").trim(),
		lines: this.getAttribute("lines",""),
		color: this.getAttribute("color","").trim().toLowerCase()
	};
};

/* The block of the core, alone. Tells whether highlight.js coloured it */
exports.prototype.renderCode = function(parent) {
	CoreCodeBlock.prototype.render.call(this,parent,null);
	return frame.finish(this.domNodes[0],this.wiki,this.getBlock());
};

exports.prototype.render = function(parent,nextSibling) {
	var self = this,
		document = this.document,
		el = frame.el;
	if(document.isTiddlyWikiFakeDom) {
		CoreCodeBlock.prototype.render.call(this,parent,nextSibling);
		return;
	}
	this.computeAttributes();
	var block = this.getBlock(),
		inCell = !!parent.closest("td,th"),
		hasHeading = !!(block.title || (!inCell && (block.system || !frame.isPlain(block.language)))),
		body = el(document,"div",{"class": "nk-code-body"}),
		copy = frame.copyButton(document,this.wiki,function() {
			return self.getBlock();
		},!hasHeading),
		root = el(document,"div",{"class": "nk-code", role: "group"});
	if(hasHeading) {
		root.setAttribute("aria-label",frame.describe(this.wiki,block));
		var label = el(document,"span",{"class": "nk-code-label"},frame.label(document,this.wiki,block)),
			head = el(document,"div",{"class": "nk-code-head"},[label].concat(copy));
		root.appendChild(head);
		frame.fit(head,[label]);
		root.appendChild(body);
	} else {
		root.setAttribute("aria-label",(inCell && !frame.isPlain(block.language) && frame.describe(this.wiki,block)) || frame.text(this.wiki,"Code"));
		root.appendChild(body);
		copy.forEach(function(node) {
			root.appendChild(node);
		});
	}
	frame.colour(root,block);
	var coloured = this.renderCode(body);
	root.setAttribute("class","nk-code" + (hasHeading ? "" : " nk-code-bare") + (coloured ? " hljs" : ""));
	// The widget stands for the frame, no longer for the block inside
	this.parentDomNode = parent;
	this.domNodes = [root];
	parent.insertBefore(root,nextSibling);
};

exports.prototype.refresh = function(changedTiddlers) {
	var changedAttributes = this.computeAttributes();
	if($tw.utils.count(changedAttributes) > 0 || changedTiddlers["$:/language"]) {
		this.refreshSelf();
		return true;
	}
	return false;
};
