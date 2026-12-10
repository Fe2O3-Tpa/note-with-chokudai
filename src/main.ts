import { floatDistance, floatDuration, initialNote, linesChokudai } from "./const";
import { floatElement, prompt } from "./utils";
import stylesheet from "./style.css?raw";
import { GM } from "vite-plugin-monkey/dist/client"
import { marked } from "marked";
import DOMPurify from "dompurify"
import markedKatex from "marked-katex-extension";

marked.use(markedKatex());

(() => {
    const chokudai = document.createElement("div");
    const chokudaiPre = document.createElement("pre");
    const belowChokudai = document.createElement("div");
    chokudai.appendChild(chokudaiPre);
    chokudai.appendChild(belowChokudai);

    chokudai.className = "note-with-chokudai";
    chokudai.tabIndex = 0;

    void GM.getValue<{ width?: number; height?: number }>("containerSize").then(size => {
        if (!size) return;
        if (typeof size.width === "number" && Number.isFinite(size.width)) {
            chokudai.style.width = `${Math.max(120, size.width)}px`;
        }
        if (typeof size.height === "number" && Number.isFinite(size.height)) {
            chokudai.style.height = `${Math.max(100, size.height)}px`;
        }
    });

    const resizeHandle = document.createElement("button");
    resizeHandle.className = "note-with-chokudai-resize";
    resizeHandle.type = "button";
    resizeHandle.setAttribute("aria-label", "メモ欄の大きさを変更");
    chokudai.appendChild(resizeHandle);

    chokudaiPre.textContent = `${[...linesChokudai].join("\n")}`;

    const fitChokudai = () => {
        const style = getComputedStyle(chokudaiPre);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) return;
        context.font = style.font;
        const lines = chokudaiPre.textContent!.split("\n");
        const widestLine = Math.max(...lines.map(line => context.measureText(line).width));
        const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
        const width = Math.max(1, chokudai.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
        const height = Math.max(1, chokudai.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom));
        chokudaiPre.style.fontSize = `${Math.max(1, Math.min(width / widestLine, height / (lines.length * lineHeight)) * parseFloat(style.fontSize)) * 0.90}px`;
    };
    new ResizeObserver(fitChokudai).observe(chokudai);
    fitChokudai();

    resizeHandle.addEventListener("pointerdown", event => {
        event.preventDefault();
        resizeHandle.setPointerCapture(event.pointerId);
        const startWidth = chokudai.getBoundingClientRect().width;
        const startHeight = chokudai.getBoundingClientRect().height;
        let deltaX = 0;
        let deltaY = 0;
        const move = (moveEvent: PointerEvent) => {
            // Use movement deltas: the floating transform can move the handle
            // between pointer events, so absolute pointer coordinates drift.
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
            void GM.setValue("containerSize", {
                width: chokudai.getBoundingClientRect().width,
                height: chokudai.getBoundingClientRect().height,
            });
        };
        resizeHandle.addEventListener("pointermove", move);
        resizeHandle.addEventListener("pointerup", stop);
        resizeHandle.addEventListener("pointercancel", stop);
    });

    const reloadNote = async () => {
        const note: string = await GM.getValue("note") ?? (() => { GM.setValue("note", initialNote); return initialNote })();
        const parsed = await marked.parse(note);
        belowChokudai.innerHTML = DOMPurify.sanitize(parsed);
    };
    reloadNote();

    chokudaiPre.onclick = async () => {
        const result = await prompt("enter your note", chokudai);
        if (typeof result === "string") {
            GM.setValue("note", result);
            reloadNote();
        }
    };

    floatElement(chokudai, { distance: floatDistance, duration: floatDuration });

    // apply stylesheet
    const style = document.createElement("style");
    style.textContent = stylesheet;
    document.head.appendChild(style);

    // add chokudai div
    const body = document.body;
    const append = () => {
        if (body) {
            body.appendChild(chokudai);
        } else {
            setTimeout(append, 500);
        }
    };
    append();
})();
