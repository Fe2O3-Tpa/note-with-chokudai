export function floatElement(element: HTMLElement, {
    distance = 30, // 左右の移動距離(px)
    duration = 2000, // 片道の時間(ms)
} = {}): void {
    const start = performance.now();

    function animate(now: number) {
        const elapsed = (now - start) % (duration * 2);
        const progress = elapsed / duration;

        // -1 ～ 1 の範囲で滑らかに往復
        const x = distance * Math.cos(progress * Math.PI);

        element.style.setProperty("--note-with-chokudai-float-x", `${x}px`);

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

export async function prompt(question?: string, appendEl?: Node) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(".note-with-chokudai-prompt")) {
            reject("The form has already been created.");
            console.log("The form has already been created.");
            return;
        }
        // prompt container setting
        const container = document.createElement("div");
        const inner = document.createElement("div");
        const textarea = document.createElement("textarea");
        const submitButton = document.createElement("button");

        container.className = "note-with-chokudai-prompt"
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

export function log(message: string) {
    console.log(`[watching by chokudai] ${message}`);
}
