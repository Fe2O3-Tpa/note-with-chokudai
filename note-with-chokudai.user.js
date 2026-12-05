// ==UserScript==
// @name         note with chokudai
// @namespace    x.com/Chugakusei_man
// @version      1.0.0
// @author       Prrapp
// @description  you can view the notes you've created yourself with chokudai watching over you
// @license      MIT
// @match        atcoder.jp/*
// @grant        GM.getValue
// @grant        GM.setValue
// ==/UserScript==

(function() {
	"use strict";
	var linesChokudai = "                 /\n                / (//./\\\\\\)\n           (/////////\\\\\\\\\\\\\\)\n         (/////////////\\\\\\\\\\\\\\)\n       (//////////////   \\\\\\\\\\\\)\n     (//////////////       \\\\\\\\\\\\)\n    (/////////////           \\\\\\\\\\)\n    (/////////// /       __  \\\\\\\\\\\\)\n   (//////////--      `** *`  \\\\\\\\\\)\n   (/////// ____       ---->  \\\\\\\\\\)\n   (//////    ~        ''      \\\\\\)\n    (///        /     \\        \\\\)\n      \\\\     /   `---'    \\     /\n        (    \\ <=------=^*/    )\n          (     ``'''''`      )\n           |\\                /|\n           |  `\\          /'  |\n           |     ``-----''     \\\n         /#/                    \\##`\\\n     /####/\\                   / \\####`\\\n/########/  \\                /'   \\########`\\\n".split("\n");
	var floatDuration = 2500;
	function floatElement(element, { distance = 30, duration = 2e3 } = {}) {
		const start = performance.now();
		function animate(now) {
			const progress = (now - start) % (duration * 2) / duration;
			const x = distance * Math.cos(progress * Math.PI);
			element.style.transform = `translateX(${x}px)`;
			requestAnimationFrame(animate);
		}
		requestAnimationFrame(animate);
	}
	async function prompt(question, appendEl) {
		return new Promise((resolve, reject) => {
			if (document.querySelector(".note-with-chokudai-prompt")) {
				reject(new Error("The form has already been created."));
				return;
			}
			const container = document.createElement("div");
			const inner = document.createElement("div");
			const input = document.createElement("input");
			const submitButton = document.createElement("button");
			container.className = "note-with-chokudai-prompt";
			input.type = "text";
			submitButton.textContent = "submit";
			(appendEl ?? document.body).appendChild(container);
			container.appendChild(new Text(question ?? ""));
			container.appendChild(inner);
			inner.appendChild(input);
			inner.appendChild(submitButton);
			submitButton.onclick = () => {
				resolve(input.value);
				container.remove();
			};
		});
	}
	var style_default = ".note-with-chokudai pre {\n    display: block;\n\n    font-size: 7px;\n}\n\n.note-with-chokudai p {\n    font-size: 20px;\n    overflow-wrap: anywhere;\n    word-break: normal;\n}\n\n.note-with-chokudai {\n    position: fixed;\n\n    top: 7.5%;\n    right: 6%;\n    z-index: 15;\n    background-color: rgba(0.6 0.6 0.6 / 0.07);\n    max-width: 15em;\n}\n\n.note-with-chokudai:hover {\n    filter: brightness(0.9);\n}\n\n.note-with-chokudai-prompt {\n    display: inline;\n}\n";
	var _GM = (() => typeof GM != "undefined" ? GM : void 0)();
	(() => {
		const chokudai = document.createElement("div");
		const chokudaiPre = document.createElement("pre");
		const belowChokudai = document.createElement("p");
		chokudai.appendChild(chokudaiPre);
		chokudai.appendChild(belowChokudai);
		chokudai.className = "note-with-chokudai";
		chokudaiPre.textContent = `${[...linesChokudai].join("\n")}`;
		const reloadNote = async () => {
			belowChokudai.textContent = await _GM.getValue("note") ?? (() => {
				_GM.setValue("note", "enter note here");
				return "enter note here";
			})();
		};
		reloadNote();
		chokudaiPre.onclick = async () => {
			const result = await prompt("enter your note", chokudai);
			if (typeof result === "string") {
				_GM.setValue("note", result);
				reloadNote();
			}
		};
		floatElement(chokudai, {
			distance: 30,
			duration: floatDuration
		});
		const style = document.createElement("style");
		style.textContent = style_default;
		document.head.appendChild(style);
		const body = document.body;
		const append = () => {
			if (body) body.appendChild(chokudai);
			else setTimeout(append, 500);
		};
		append();
	})();
})();
