/*\
title: $:/plugins/nikorion/components/modules/code-tabs.widget.js
type: application/javascript
module-type: widget

<$codetabs>, made by the rule of the code blocks (code-rule.js) for blocks that follow one another, each with a system:
one frame, a tab for each system. A system chosen in one block is shown by all the blocks that have it, and stays
the choice until another one; the setting of the plugin gives the one to start with.

Tabs of the WAI-ARIA pattern: arrows, Home and End; the tab shown is the only one in the Tab order.

\*/

"use strict";

var Widget = require("$:/core/modules/widgets/widget.js").widget,
	frame = require("$:/plugins/nikorion/components/modules/code-frame.js");

// The systems chosen, the last one first, in the list field
var CHOICE = "$:/state/nikorion/components/code-systems",
	DEFAULT = "$:/config/nikorion/components/code/system";

var CodeTabsWidget = function(parseTreeNode,options) {
	this.initialise(parseTreeNode,options);
};

CodeTabsWidget.prototype = new Widget();

CodeTabsWidget.prototype.execute = function() {
	// The blocks are drawn by this widget, so a custom $codeblock must not come between
	this.makeChildWidgets(this.getBlockNodes());
};

CodeTabsWidget.prototype.getBlockNodes = function() {
	return (this.parseTreeNode.children || []).filter(function(node) {
		return node.type === "codeblock";
	}).map(function(node) {
		return $tw.utils.extend({},node,{isNotRemappable: true});
	});
};

CodeTabsWidget.prototype.render = function(parent,nextSibling) {
	var self = this,
		document = this.document,
		el = frame.el;
	this.parentDomNode = parent;
	this.computeAttributes();
	this.execute();
	// A static page has no script to change tabs: the blocks one under the other
	if(document.isTiddlyWikiFakeDom) {
		this.renderChildren(parent,nextSibling);
		return;
	}
	var id = frame.newId(),
		blocks = this.children.map(function(child) {
			child.computeAttributes();
			return child.getBlock();
		}),
		tablist = el(document,"div",{"class": "nk-code-tablist", role: "tablist", "aria-label": frame.text(this.wiki,"Systems")}),
		tools = el(document,"div",{"class": "nk-code-tools"}),
		head = el(document,"div",{"class": "nk-code-head"},[tablist,tools]),
		root = el(document,"div",{"class": "nk-code nk-code-tabs", role: "group", "aria-label": frame.text(this.wiki,"Code")},[head]),
		coloured = false;
	this.blocks = blocks;
	this.root = root;
	this.tabs = blocks.map(function(block,index) {
		var tab = el(document,"button",{"class": "nk-code-tab tc-btn-invisible", type: "button", role: "tab", id: id + "-tab-" + index, "aria-controls": id + "-panel-" + index},
				frame.system(document,block.system)),
			label = el(document,"span",{"class": "nk-code-label"},frame.label(document,self.wiki,block,{inTabs: true})),
			panel = el(document,"div",{"class": "nk-code-body", role: "tabpanel", id: id + "-panel-" + index, "aria-labelledby": id + "-tab-" + index});
		tablist.appendChild(tab);
		tools.appendChild(label);
		root.appendChild(panel);
		coloured = self.children[index].renderCode(panel) || coloured;
		tab.addEventListener("click",function(event) {
			event.preventDefault();
			event.stopPropagation();
			self.choose(index);
		},false);
		return {tab: tab, label: label, panel: panel};
	});
	frame.copyButton(document,this.wiki,function() {
		return self.blocks[self.shown];
	}).forEach(function(node) {
		tools.appendChild(node);
	});
	tablist.addEventListener("keydown",function(event) {
		var last = self.tabs.length - 1,
			target = {
				ArrowRight: self.shown === last ? 0 : self.shown + 1,
				ArrowLeft: self.shown === 0 ? last : self.shown - 1,
				Home: 0,
				End: last
			}[event.key];
		if(target === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
			return;
		}
		event.preventDefault();
		event.stopPropagation();
		self.choose(target);
		self.tabs[target].tab.focus();
	},false);
	if(coloured) {
		root.classList.add("hljs");
	}
	this.show(this.findShown());
	frame.fit(head,this.tabs.map(function(item) {
		return item.label;
	}));
	parent.insertBefore(root,nextSibling);
	this.domNodes.push(root);
};

/* The block to show: the last system chosen that this block has, else the one of the settings, else the first */
CodeTabsWidget.prototype.findShown = function() {
	var key = function(text) {
			return (text || "").trim().toLowerCase();
		},
		systems = this.blocks.map(function(block) {
			return key(block.system);
		}),
		choices = this.wiki.getTiddlerList(CHOICE).map(key),
		preferred = key(this.wiki.getTiddlerText(DEFAULT,"")),
		i, index;
	for(i = 0; i < choices.length; i++) {
		if(systems[this.shown] === choices[i]) {
			return this.shown;
		}
		index = systems.indexOf(choices[i]);
		if(index !== -1) {
			return index;
		}
	}
	if(preferred) {
		index = systems.indexOf(preferred);
		if(index !== -1) {
			return index;
		}
		// "Linux" also finds "Linux and macOS"
		for(i = 0; i < systems.length; i++) {
			if(systems[i].indexOf(preferred) !== -1) {
				return i;
			}
		}
	}
	return 0;
};

CodeTabsWidget.prototype.show = function(shown) {
	this.shown = shown;
	frame.colour(this.root,this.blocks[shown]);
	this.tabs.forEach(function(item,index) {
		var selected = index === shown;
		item.tab.setAttribute("aria-selected",selected ? "true" : "false");
		item.tab.setAttribute("tabindex",selected ? "0" : "-1");
		item.label.hidden = !selected;
		item.panel.hidden = !selected;
	});
};

CodeTabsWidget.prototype.choose = function(index) {
	var system = this.blocks[index].system,
		others = this.wiki.getTiddlerList(CHOICE).filter(function(title) {
			return title.toLowerCase() !== system.toLowerCase();
		});
	this.show(index);
	this.wiki.addTiddler(new $tw.Tiddler(this.wiki.getTiddler(CHOICE),{title: CHOICE, list: [system].concat(others)}));
};

CodeTabsWidget.prototype.refresh = function(changedTiddlers) {
	// An attribute of a block may be a transclusion, a macro or a filter
	var changed = this.tabs && this.children.some(function(child) {
		return $tw.utils.count(child.computeAttributes()) > 0;
	});
	if(changed || changedTiddlers["$:/language"]) {
		this.refreshSelf();
		return true;
	}
	if(this.tabs && (changedTiddlers[CHOICE] || changedTiddlers[DEFAULT])) {
		this.show(this.findShown());
	}
	return this.tabs ? false : this.refreshChildren(changedTiddlers);
};

exports.codetabs = CodeTabsWidget;
