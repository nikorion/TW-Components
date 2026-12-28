/*\
title: $:/plugins/nikorion/components/modules/code-frame.js
type: application/javascript
module-type: library

What the two widgets of the code blocks share: names, icons, the heading, the copy button, and the touches added to
the colours of highlight.js.

\*/

"use strict";

var PREFIX = "$:/plugins/nikorion/components/language/",
	SVG = "http://www.w3.org/2000/svg",
	counter = 0;

/* A text of the plugin, in the language of the wiki, English by default */
exports.text = function(wiki,key) {
	var language = wiki.getTiddler(wiki.getTiddlerText("$:/language","")),
		name = (language && language.fields.name) || "en-GB";
	return wiki.getTiddlerText(PREFIX + name + "/Code/" + key) || wiki.getTiddlerText(PREFIX + "en-GB/Code/" + key,"");
};

exports.newId = function() {
	counter += 1;
	return "nk-code-" + counter;
};

/* An element: el(document,"span",{"class": "x"},[children or texts]) */
var el = exports.el = function(document,tag,attributes,children) {
	var node = document.createElement(tag);
	Object.keys(attributes || {}).forEach(function(name) {
		if(attributes[name] !== undefined) {
			node.setAttribute(name,attributes[name]);
		}
	});
	(children || []).forEach(function(child) {
		if(child) {
			node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
		}
	});
	return node;
};

/* ---------- Icons ---------- */

// Drawn with a line
var ICONS = {
	markup: "M8 7l-5 5 5 5M16 7l5 5-5 5",
	shell: "M4 17l6-5-6-5M12 19h8",
	// The four below: Lucide (ISC)
	terminal: "M7 11l2-2-2-2M11 13h4M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
	script: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
	compiled: "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 9h6v6H9zM15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2",
	file: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4",
	text: "M4 6h16M4 12h16M4 18h10",
	copy: "M9 9h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
	done: "M4 12.5l5.5 5.5L20 7"
};
// Filled. Logos of Simple Icons (CC0)
var LOGOS = {
	linux: "M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z",
	windows: "M0 0h11.377v11.377H0zM12.623 0H24v11.377H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z",
	macos: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
};

function icon(document,name) {
	var svg = document.createElementNS(SVG,"svg"),
		path = document.createElementNS(SVG,"path");
	svg.setAttribute("viewBox","0 0 24 24");
	svg.setAttribute("aria-hidden","true");
	svg.setAttribute("class",LOGOS[name] ? "nk-code-logo" : "nk-code-icon");
	path.setAttribute("d",LOGOS[name] || ICONS[name]);
	svg.appendChild(path);
	return svg;
}

/* The logos of the systems named by a label: one, three for "All systems", none for an unknown name */
function systemLogos(document,label) {
	var name = label.toLowerCase(), found;
	if(/^(tous|toutes|all|any|every|multi)/.test(name)) {
		found = ["windows","linux","macos"];
	} else {
		found = [/windows/.test(name) && "windows", /linux/.test(name) && "linux", /\b(mac|macos|osx|apple)\b/.test(name) && "macos"];
	}
	return found.filter(Boolean).map(function(logo) {
		return icon(document,logo);
	});
}

/* A system: its logos, then its name, which a narrow heading hides if there is a logo */
exports.system = function(document,label) {
	var logos = systemLogos(document,label);
	return logos.concat(el(document,"span",{"class": logos.length ? "nk-code-name" : undefined},[label]));
};

/* ---------- Colour ---------- */

/* Gives a frame the colour of its block, one of those of the headings of tables (thead-blue...); none, the grey */
exports.colour = function(root,block) {
	if(/^(blue|cyan|green|yellow|red|orange|purple|magenta)$/.test(block.color)) {
		root.setAttribute("data-nk-color",block.color);
	} else {
		root.removeAttribute("data-nk-color");
	}
};

/* ---------- Languages ---------- */

var SHELL = /^(bash|sh|shell|zsh|console|shellsession|powershell|ps|ps1|pwsh|dos|bat|cmd)$/,
	// The icon of a language tells its family; for the others (tags, styles, data, settings), "markup"
	FAMILIES = {
		terminal: /^(sh|shell|console|shellsession|bash|zsh|fish|ksh|powershell|ps|ps1|pwsh|dos|bat|cmd)$/,
		script: /^(javascript|js|mjs|cjs|jsx|typescript|ts|tsx|python|py|ruby|rb|php|perl|pl|lua|r|sql|pgsql|autoit|awk|makefile|applescript|vbscript|julia|matlab|groovy|elixir)$/,
		compiled: /^(c|h|cpp|c\+\+|cc|hpp|cs|csharp|c#|java|kotlin|kt|go|golang|rust|rs|swift|glsl|objectivec|scala|dart|delphi|pascal|haskell|fortran|zig|arduino|vbnet|d|wasm|x86asm|armasm)$/
	},
	PLAIN = /^(|text|txt|plain|plaintext|text\/plain)$/;

// For the languages whose name is not the word written after the backquotes, in capitals
var NAMES = {
	apache: "Apache", apacheconf: "Apache", autoit: "AutoIt", bash: "Bash", bat: "Batch", c: "C", cmd: "Batch", console: "Terminal", shellsession: "Terminal", cpp: "C++",
	"c++": "C++", cs: "C#", csharp: "C#", diff: "Diff", dos: "Batch", go: "Go", java: "Java", javascript: "JavaScript", js: "JavaScript",
	jsx: "JSX", kotlin: "Kotlin", latex: "LaTeX", less: "Less", lua: "Lua", makefile: "Makefile", markdown: "Markdown", md: "Markdown",
	mjs: "JavaScript", nginx: "nginx", nginxconf: "nginx", perl: "Perl", powershell: "PowerShell", ps: "PowerShell", ps1: "PowerShell",
	pwsh: "PowerShell", py: "Python", python: "Python", r: "R", rb: "Ruby", ruby: "Ruby", rs: "Rust", rust: "Rust", sass: "Sass", sh: "Terminal",
	shell: "Terminal", swift: "Swift", tex: "LaTeX", tid: "WikiText", tiddlywiki: "WikiText", toml: "TOML", ts: "TypeScript", typescript: "TypeScript",
	wikitext: "WikiText", yaml: "YAML", yml: "YAML", zsh: "Zsh", "text/vnd.tiddlywiki": "WikiText", "text/x-tiddlywiki": "WikiText"
};

/* The language as highlight.js names it: "application/javascript" gives "javascript" */
var resolve = exports.resolve = function(wiki,language) {
	language = (language || "").trim().toLowerCase();
	return wiki.getTiddlerText("$:/config/HighlightPlugin/TypeMappings/" + language) || language;
};

exports.isPlain = function(language) {
	return PLAIN.test((language || "").trim().toLowerCase());
};

/* The code of a shell is commands to type in a terminal, unless the block gives a file name, or starts as a script does */
var SCRIPT = /^\s*(?:#!|#requires\b|@echo off|param\s*\()/i,
	ANY_SHELL = /^(sh|shell|console|shellsession)$/,
	// Not pwsh: PowerShell 7 runs on every system
	WINDOWS = /^(powershell|ps|ps1|dos|bat|cmd)$/;

/* The system of a block: the one it tells, else the only one its language is for */
function systemOf(wiki,block) {
	return block.system || (WINDOWS.test(resolve(wiki,block.language)) ? "Windows" : "");
}

/* The family of the language of a block */
function family(wiki,block) {
	var name = resolve(wiki,block.language);
	if(exports.isPlain(name)) {
		return "text";
	}
	if(FAMILIES.terminal.test(name) && (block.title || SCRIPT.test(block.code))) {
		return "shell";
	}
	return Object.keys(FAMILIES).filter(function(key) {
		return FAMILIES[key].test(name);
	})[0] || "markup";
}

/* Its name; none for a block that tells its file or its system only */
function languageName(wiki,block) {
	var name = resolve(wiki,block.language);
	if(!name) {
		return "";
	}
	if(exports.isPlain(name)) {
		return exports.text(wiki,"Text");
	}
	if(ANY_SHELL.test(name) && family(wiki,block) === "shell") {
		return "Shell";
	}
	return NAMES[name] || name.replace(/^.*\/(x-)?/,"").toUpperCase();
}

/* ---------- Heading ---------- */

/* What the heading of a block says: the system unless a tab shows it, the language, the file. The system first, as
   the tabs come before the language.
   block: {code, language, system, title} */
exports.label = function(document,wiki,block,options) {
	var language = languageName(wiki,block),
		system = !(options && options.inTabs) && systemOf(wiki,block);
	return [
		system && el(document,"span",{"class": "nk-code-system"},exports.system(document,system)),
		language && el(document,"span",{"class": "nk-code-language"},[icon(document,family(wiki,block)),language]),
		block.title && el(document,"span",{"class": "nk-code-title"},[!language && icon(document,"file"),el(document,"span",{},[block.title])])
	];
};

/* The same, in one sentence, for a screen reader */
exports.describe = function(wiki,block) {
	return [systemOf(wiki,block),languageName(wiki,block),block.title].filter(Boolean).join(", ");
};

/* Keeps a heading on one line in a narrow place, by steps, in data-nk-fit: 0, everything; 1, the systems and the
   copy button by their icons alone; 2, no language; 3, the file name cut short; 4, two lines, the tabs above.
   labels: one for each tab; the step suits them all, so that a change of tab does not change it. */
exports.fit = function(head,labels) {
	var LAST = 4,
		waiting = false;
	function measure() {
		waiting = false;
		if(!head.clientWidth) {
			return;
		}
		var hidden = labels.map(function(label) {
				return label.hidden;
			}),
			step = 0;
		head.setAttribute("data-nk-fit",step);
		labels.forEach(function(shown) {
			labels.forEach(function(label) {
				label.hidden = label !== shown;
			});
			while(step < LAST && head.scrollWidth > head.clientWidth) {
				step += 1;
				head.setAttribute("data-nk-fit",step);
			}
		});
		labels.forEach(function(label,index) {
			label.hidden = hidden[index];
		});
		// A name that is hidden shows under the mouse
		$tw.utils.each(head.querySelectorAll(".nk-code-name, .nk-code-copy-text, .nk-code-title > span"),function(name) {
			if(step > (name.className ? 0 : 2)) {
				name.parentNode.title = name.textContent;
			} else {
				name.parentNode.removeAttribute("title");
			}
		});
	}
	// In the next frame: an observer that changes sizes at once raises an error, that TiddlyWiki would show in red
	function schedule() {
		if(!waiting) {
			waiting = true;
			window.requestAnimationFrame(measure);
		}
	}
	if(!window.ResizeObserver) {
		head.setAttribute("data-nk-fit",LAST);
		return;
	}
	new window.ResizeObserver(schedule).observe(head);
	if(head.ownerDocument.fonts && head.ownerDocument.fonts.ready) {
		head.ownerDocument.fonts.ready.then(schedule);
	}
};

/* The copy button. getBlock: gives the block to copy; short: the icon alone, its name in the tooltip */
exports.copyButton = function(document,wiki,getBlock,short) {
	var words = {copy: exports.text(wiki,"Copy"), done: exports.text(wiki,"Copied")},
		label = el(document,"span",{"class": "nk-code-copy-text"},[words.copy]),
		status = el(document,"span",{"class": "nk-code-status", role: "status"}),
		button = el(document,"button",{"class": "nk-code-copy tc-btn-invisible", type: "button", title: short ? words.copy : undefined},
			[icon(document,"copy"),icon(document,"done"),label]),
		timer;
	function show() {
		clearTimeout(timer);
		button.style.minWidth = button.offsetWidth + "px";
		button.setAttribute("data-nk-state","done");
		label.textContent = words.done;
		status.textContent = label.textContent;
		timer = setTimeout(function() {
			button.removeAttribute("data-nk-state");
			button.style.minWidth = "";
			label.textContent = words.copy;
			status.textContent = "";
		},1800);
	}
	button.addEventListener("click",function(event) {
		var text = getBlock().code.replace(/\r?\n$/,""),
			// Away from https and localhost, the browser has no clipboard: the way of the core, which tells the result itself
			fallback = function() {
				$tw.utils.copyToClipboard(text);
				button.focus();
			};
		event.preventDefault();
		event.stopPropagation();
		if(window.navigator.clipboard && window.navigator.clipboard.writeText) {
			window.navigator.clipboard.writeText(text).then(function() {
				show();
			},fallback);
		} else {
			fallback();
		}
	},false);
	return [button,status];
};

/* ---------- Colours ---------- */

var PREFIXES = ["sudo","doas","time","env","nohup","exec","command","xargs"];

/* highlight.js colours the words of the shell, not the programs nor their options. By position, without a list of
   names: the first word of a command, and the words in -x or --xxx. What it has coloured stays as it is. */
function paintCommands(html) {
	var tokens = html.match(/<span[^>]*>|<\/span>|[^<]+/g) || [],
		expected = true,
		output = "";
	function span(kind,text) {
		return "<span class=\"" + kind + "\">" + text + "</span>";
	}
	function paint(text) {
		return text.replace(/(\n)|(&amp;&amp;|\|\||[|;(])|(\s+)|((?:&[a-z]+;|[^\s|;()\n&])+)|./g,function(match,newline,operator,space,word,offset) {
			if(newline) {
				expected = text.charAt(offset - 1) !== "\\";
			} else if(operator) {
				expected = true;
			} else if(word && expected) {
				if(/^[A-Za-z_]\w*=/.test(word)) {
					return word;
				}
				expected = PREFIXES.indexOf(word) !== -1;
				return span("hljs-title function_",word);
			} else if(word && /^--?[A-Za-z]/.test(word)) {
				return span("hljs-attr",word);
			}
			return match;
		});
	}
	for(var i = 0; i < tokens.length; i++) {
		if(tokens[i].slice(0,5) !== "<span") {
			output += paint(tokens[i]);
			continue;
		}
		var from = i, depth = 1;
		while(depth && ++i < tokens.length) {
			depth += tokens[i].slice(0,5) === "<span" ? 1 : tokens[i] === "</span>" ? -1 : 0;
		}
		var inside = tokens.slice(from,i + 1).join(""),
			text = inside.replace(/<[^>]+>/g,"");
		if(/hljs-literal/.test(tokens[from]) && /^--?[A-Za-z][\w-]*$/.test(text)) {
			inside = span("hljs-attr",text); // an option of PowerShell
		}
		output += inside;
		if(!/hljs-comment/.test(tokens[from])) {
			expected = expected && /hljs-(built_in|keyword)/.test(tokens[from]) && PREFIXES.indexOf(text) !== -1;
		}
	}
	return output;
}

/* The same for another plugin that shows the code: the editor */
exports.paintShell = function(html,language) {
	return SHELL.test(language) && !/^(dos|bat|cmd)$/.test(language) ? paintCommands(html) : html;
};

/* "2,5-7" gives {2: true, 5: true, 6: true, 7: true} */
function parseLines(text) {
	var lines = {};
	(text || "").split(",").forEach(function(part) {
		var match = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(part);
		if(match) {
			var a = +match[1], b = Math.min(+(match[2] || match[1]),a + 9999);
			for(; a <= b; a++) {
				lines[a] = true;
			}
		}
	});
	return lines;
}

/* Marks lines, each in an element of its own; the colours that run over several lines are closed, then opened again */
function markLines(html,marked) {
	var open = [], lines = [""];
	(html.match(/<span[^>]*>|<\/span>|\n|[^<\n]+/g) || []).forEach(function(token) {
		if(token === "\n") {
			lines[lines.length - 1] += open.map(function() {return "</span>";}).join("");
			lines.push(open.join(""));
			return;
		}
		if(token === "</span>") {
			open.pop();
		} else if(token.charAt(0) === "<") {
			open.push(token);
		}
		lines[lines.length - 1] += token;
	});
	return lines.map(function(line,index) {
		// The line break inside the element, which is a block: after it, it would add an empty line
		var text = line + (index < lines.length - 1 ? "\n" : "");
		return marked[index + 1] ? "<mark class=\"nk-code-line\">" + text + "</mark>" : text;
	}).join("");
}

/* Lets a long path or address go to the next line after any of its / or \\. Otherwise the browser takes the first place
   it knows, after "C:" or "https:", and leaves the rest of that line empty. <wbr> adds nothing to a copied text */
function breakPaths(code) {
	var document = code.ownerDocument,
		walker = document.createTreeWalker(code,4 /* texts */),
		texts = [];
	while(walker.nextNode()) {
		if(/[^\s\\\/]*[\\\/][^\s\\\/]+[\\\/]\S/.test(walker.currentNode.data)) {
			texts.push(walker.currentNode);
		}
	}
	texts.forEach(function(text) {
		var parts = text.data.split(/(\S{20,})/);
		if(parts.length === 1) {
			return;
		}
		var fragment = document.createDocumentFragment();
		parts.forEach(function(part,index) {
			// The words of 20 characters or more are at the odd places
			(index % 2 && (part.match(/[\\\/]/g) || []).length > 1 ? part.match(/[^\\\/]*[\\\/]+|[^\\\/]+$/g) : [part]).forEach(function(piece,rank) {
				if(rank) {
					fragment.appendChild(document.createElement("wbr"));
				}
				fragment.appendChild(document.createTextNode(piece));
			});
		});
		text.parentNode.replaceChild(fragment,text);
	});
}

/* Finishes a block once the core, or highlight.js, has made it. Tells whether highlight.js coloured it */
exports.finish = function(pre,wiki,block) {
	var code = pre.children[0],
		coloured = /\bhljs\b/.test(pre.className || ""),
		isShell = coloured && SHELL.test(resolve(wiki,block.language)) && !/^(dos|bat|cmd)$/.test(resolve(wiki,block.language)),
		marked = parseLines(block.lines),
		hasMarks = Object.keys(marked).length > 0;
	if(isShell || hasMarks) {
		var html = coloured ? code.innerHTML : $tw.utils.htmlEncode(block.code);
		html = isShell ? paintCommands(html) : html;
		code.innerHTML = hasMarks ? markLines(html,marked) : html;
	}
	// Without wrapping, a long line scrolls: with the keyboard too
	if(/^pre$/.test(wiki.getTiddlerText("$:/themes/tiddlywiki/vanilla/options/codewrapping",""))) {
		code.setAttribute("tabindex","0");
	} else {
		breakPaths(code);
	}
	return coloured;
};
