// ==UserScript==
// @name         note with chokudai
// @namespace    x.com/Chugakusei_man
// @version      1.2.1
// @author       Prrapp
// @description  you can view the notes you've created yourself with chokudai watching over you
// @license      MIT
// @match        atcoder.jp/*
// @require      https://cdn.jsdelivr.net/npm/marked@18.4.0/lib/marked.umd.js
// @require      https://cdn.jsdelivr.net/npm/dompurify@3.5.1/dist/purify.min.js
// @require      https://cdn.jsdelivr.net/npm/marked-katex-extension@5.1.13/lib/index.umd.js
// @grant        GM.getValue
// @grant        GM.setValue
// ==/UserScript==

(function(marked, dompurify, marked_katex_extension) {
	"use strict";
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	dompurify = __toESM(dompurify);
	marked_katex_extension = __toESM(marked_katex_extension);
	var linesChokudai = "                 /\n                / (//./\\\\\\)\n           (/////////\\\\\\\\\\\\\\)\n         (/////////////\\\\\\\\\\\\\\)\n       (//////////////   \\\\\\\\\\\\)\n     (//////////////       \\\\\\\\\\\\)\n    (/////////////           \\\\\\\\\\)\n    (/////////// /       __  \\\\\\\\\\\\)\n   (//////////--      `** *`  \\\\\\\\\\)\n   (/////// ____       ---->  \\\\\\\\\\)\n   (//////    ~        ''      \\\\\\)\n    (///        /     \\        \\\\)\n      \\\\     /   `---'    \\     /\n        (    \\ <=------=^*/    )\n          (     ``'''''`      )\n           |\\                /|\n           |  `\\          /'  |\n           |     ``-----''     \\\n         /#/                    \\##`\\\n     /####/\\                   / \\####`\\\n/########/  \\                /'   \\########`\\\n".split("\n");
	var floatDuration = 2500;
	function floatElement(element, { distance = 30, duration = 2e3 } = {}) {
		const start = performance.now();
		function animate(now) {
			const progress = (now - start) % (duration * 2) / duration;
			const x = distance * Math.cos(progress * Math.PI);
			element.style.setProperty("--note-with-chokudai-float-x", `${x}px`);
			requestAnimationFrame(animate);
		}
		requestAnimationFrame(animate);
	}
	async function prompt(question, appendEl) {
		return new Promise((resolve, reject) => {
			if (document.querySelector(".note-with-chokudai-prompt")) {
				reject("The form has already been created.");
				console.log("The form has already been created.");
				return;
			}
			const container = document.createElement("div");
			const inner = document.createElement("div");
			const textarea = document.createElement("textarea");
			const submitButton = document.createElement("button");
			container.className = "note-with-chokudai-prompt";
			submitButton.textContent = "submit";
			(appendEl ?? document.body).appendChild(container);
			container.appendChild(new Text(question ?? ""));
			container.appendChild(inner);
			inner.appendChild(textarea);
			inner.appendChild(submitButton);
			submitButton.onclick = () => {
				resolve(textarea.value);
				container.remove();
			};
		});
	}
	var style_default = ".note-with-chokudai>pre {\n    display: block;\n    font-size: 7px;\n    line-height: 1;\n    white-space: pre;\n    margin: 0;\n}\n\n.note-with-chokudai>pre:hover {\n    filter: brightness(0.9);\n}\n\n.note-with-chokudai p {\n    font-size: 20px;\n    overflow-wrap: anywhere;\n    word-break: normal;\n}\n\n.note-with-chokudai {\n    position: fixed;\n    transform: translateX(var(--note-with-chokudai-float-x, 0px));\n\n    top: 7.5%;\n    right: 6%;\n    z-index: 15;\n    background-color: rgba(0.6 0.6 0.6 / 0.07);\n    width: 240px;\n    height: 220px;\n    box-sizing: border-box;\n    padding: 8px;\n    overflow: auto;\n}\n\n.note-with-chokudai-resize {\n    position: absolute;\n    left: 0;\n    bottom: 0;\n    width: 18px;\n    height: 18px;\n    padding: 0;\n    border: 0;\n    background: linear-gradient(45deg, #777 0 35%, transparent 36%);\n    cursor: nesw-resize;\n    touch-action: none;\n}\n\n.note-with-chokudai-prompt {\n    display: inline;\n}\n";
	var _GM = (() => typeof GM != "undefined" ? GM : void 0)();
	marked.marked.use((0, marked_katex_extension.default)());
	(() => {
		const chokudai = document.createElement("div");
		const chokudaiPre = document.createElement("pre");
		const belowChokudai = document.createElement("div");
		chokudai.appendChild(chokudaiPre);
		chokudai.appendChild(belowChokudai);
		chokudai.className = "note-with-chokudai";
		chokudai.tabIndex = 0;
		_GM.getValue("containerSize").then((size) => {
			if (!size) return;
			if (typeof size.width === "number" && Number.isFinite(size.width)) chokudai.style.width = `${Math.max(120, size.width)}px`;
			if (typeof size.height === "number" && Number.isFinite(size.height)) chokudai.style.height = `${Math.max(100, size.height)}px`;
		});
		const resizeHandle = document.createElement("button");
		resizeHandle.className = "note-with-chokudai-resize";
		resizeHandle.type = "button";
		resizeHandle.setAttribute("aria-label", "メモ欄の大きさを変更");
		chokudai.appendChild(resizeHandle);
		chokudaiPre.textContent = `${[...linesChokudai].join("\n")}`;
		const fitChokudai = () => {
			const style = getComputedStyle(chokudaiPre);
			const context = document.createElement("canvas").getContext("2d");
			if (!context) return;
			context.font = style.font;
			const lines = chokudaiPre.textContent.split("\n");
			const widestLine = Math.max(...lines.map((line) => context.measureText(line).width));
			const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
			const width = Math.max(1, chokudai.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
			const height = Math.max(1, chokudai.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom));
			chokudaiPre.style.fontSize = `${Math.max(1, Math.min(width / widestLine, height / (lines.length * lineHeight)) * parseFloat(style.fontSize)) * .9}px`;
		};
		new ResizeObserver(fitChokudai).observe(chokudai);
		fitChokudai();
		resizeHandle.addEventListener("pointerdown", (event) => {
			event.preventDefault();
			resizeHandle.setPointerCapture(event.pointerId);
			const startWidth = chokudai.getBoundingClientRect().width;
			const startHeight = chokudai.getBoundingClientRect().height;
			let deltaX = 0;
			let deltaY = 0;
			const move = (moveEvent) => {
				deltaX += moveEvent.movementX;
				deltaY += moveEvent.movementY;
				const width = Math.max(120, startWidth - deltaX);
				const height = Math.max(100, startHeight + deltaY);
				chokudai.style.width = `${width}px`;
				chokudai.style.height = `${height}px`;
			};
			const stop = () => {
				resizeHandle.removeEventListener("pointermove", move);
				resizeHandle.removeEventListener("pointerup", stop);
				resizeHandle.removeEventListener("pointercancel", stop);
				_GM.setValue("containerSize", {
					width: chokudai.getBoundingClientRect().width,
					height: chokudai.getBoundingClientRect().height
				});
			};
			resizeHandle.addEventListener("pointermove", move);
			resizeHandle.addEventListener("pointerup", stop);
			resizeHandle.addEventListener("pointercancel", stop);
		});
		const reloadNote = async () => {
			const note = await _GM.getValue("note") ?? (() => {
				_GM.setValue("note", "enter note here");
				return "enter note here";
			})();
			const parsed = await marked.marked.parse(note);
			belowChokudai.innerHTML = dompurify.default.sanitize(parsed);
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
})(marked, DOMPurify, markedKatex);
