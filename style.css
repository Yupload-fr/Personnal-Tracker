/* =========================================================
   Personal Tasktracker – dark theme
   Palette taken from the logo options: ink background,
   white cross, and red / blue / yellow / green vectors.
   Same HTML ids and classes as before, no HTML change needed.
   ========================================================= */

:root {
    /* Surfaces */
    --ink: #0a0e1a;
    --ink-raised: #111729;
    --ink-line: #1f2740;
    --ink-grid: rgba(120, 140, 200, 0.06);

    /* Text */
    --white: #f1f4f9;
    --muted: #8b95b0;

    /* Vector colours */
    --red: #ef4444;
    --blue: #3b82f6;
    --yellow: #facc15;
    --green: #22c55e;

    /* Type */
    --font: "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
    --Titles: clamp(22px, 6vw, 34px);
    --Text: clamp(16px, 4.5vw, 19px);
    --Buttons: clamp(15px, 4.2vw, 18px);

    /* Shape */
    --radius-lg: 28px;
    --radius-md: 16px;
    --column: min(100%, 520px);

    /* kept from the old file, in case you use them elsewhere */
    --MainbgColor: var(--ink-raised);
    --TitleFont: var(--font);
}

/* ---------- Base ---------- */
*,
*::before,
*::after {
    box-sizing: border-box;
}

* {
    font-family: var(--font);
    color: var(--white);
    font-size: 18px;
}

html {
    background: var(--ink);
}

body {
    margin: 0;
    min-height: 100vh;
    padding: 20px 16px 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    background-color: var(--ink);
    /* subtle blueprint grid, like the logo tiles */
    background-image:
        linear-gradient(var(--ink-grid) 1px, transparent 1px),
        linear-gradient(90deg, var(--ink-grid) 1px, transparent 1px);
    background-size: 36px 36px;
    background-position: center top;
}

br {
    display: none; /* spacing now comes from the flex gap */
}

p {
    margin: 0;
}

:focus-visible {
    outline: 3px solid var(--blue);
    outline-offset: 3px;
}

button,
input[type="button"] {
    cursor: pointer;
}

/* ---------- Cards ---------- */
.Divcontainer {
    width: var(--column);
    padding: 24px;
    background: var(--ink-raised);
    border: 1px solid var(--ink-line);
    border-radius: var(--radius-lg);
    display: flex;
    flex-direction: column;
    gap: 18px;
}

/* ---------- Loading screen ---------- */
#DIV_LoadingScreen {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 24px;
    background-color: var(--ink);
    transition: opacity 0.5s;
}

#Main_logo_image_LoadingScreen {
    width: 140px;
    border-radius: 32px;
}

#LoadingScreen_text {
    font-size: 22px;
    color: var(--muted);
    letter-spacing: 0.04em;
    min-width: 8ch;
}

/* ---------- Header ---------- */
.Main {
    width: var(--column);
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 14px 24px 14px 14px;
    background: var(--ink-raised);
    border: 1px solid var(--ink-line);
    border-radius: 999px;
    /* the four vector colours as a thin signature along the bottom edge */
    position: relative;
    overflow: hidden;
}

.Main::after {
    content: "";
    position: absolute;
    left: 28px;
    right: 28px;
    bottom: 0;
    height: 3px;
    border-radius: 3px 3px 0 0;
    background: linear-gradient(90deg,
        var(--red) 0 25%,
        var(--blue) 25% 50%,
        var(--yellow) 50% 75%,
        var(--green) 75% 100%);
}

#Main_logo_button {
    width: 76px;
    height: 76px;
    padding: 0;
    border: 2px solid var(--ink-line);
    border-radius: 50%;
    background: var(--ink);
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    flex-shrink: 0;
    transition: transform 0.2s ease, border-color 0.2s ease;
}

#Main_logo_button:hover {
    transform: scale(1.05);
    border-color: var(--blue);
}

#Main_logo_image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#PageTitle {
    margin: 0;
    font-size: var(--Titles);
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.1;
}

/* ---------- Tasks ---------- */
#DIV_checkboxes {
    min-width: 0;
    max-width: none;
}

#checkboxTitle {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.01em;
    margin: 0;
}

#TaskcheckboxesDiv {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

#TaskcheckboxesDiv:empty::before {
    content: "No tasks yet. Add one to start your day.";
    color: var(--muted);
    font-size: 16px;
    padding: 18px;
    text-align: center;
    border: 1px dashed var(--ink-line);
    border-radius: var(--radius-md);
}

.DIV_TaskRow {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 8px 6px 14px;
    background: var(--ink);
    border: 1px solid var(--ink-line);
    border-radius: var(--radius-md);
    transition: border-color 0.2s ease;
}

.DIV_TaskRow:hover {
    border-color: #2c3760;
}

/* custom checkbox */
.CheckingBox {
    appearance: none;
    -webkit-appearance: none;
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    margin: 0;
    border: 2px solid var(--muted);
    border-radius: 8px;
    background: transparent;
    display: grid;
    place-content: center;
    transition: background 0.15s ease, border-color 0.15s ease;
}

.CheckingBox::after {
    content: "";
    width: 11px;
    height: 6px;
    border-left: 3px solid var(--ink);
    border-bottom: 3px solid var(--ink);
    transform: rotate(-45deg) translate(1px, -1px) scale(0);
    transition: transform 0.15s ease;
}

.CheckingBox:checked {
    background: var(--green);
    border-color: var(--green);
}

.CheckingBox:checked::after {
    transform: rotate(-45deg) translate(1px, -1px) scale(1);
}

.TaskText {
    flex: 1 1 0;
    min-width: 0;
    padding: 8px 4px;
    font-size: var(--Text);
    overflow-wrap: anywhere;
}

/* strike through the label of a checked task */
.CheckingBox:checked + .TaskText {
    color: var(--muted);
    text-decoration: line-through;
    text-decoration-color: var(--green);
    text-decoration-thickness: 2px;
}

.BTN_deleteTask {
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: 50%;
    background: rgba(239, 68, 68, 0.15);
    color: var(--red);
    font-size: 16px;
    font-weight: 700;
    line-height: 1;
    transition: background 0.15s ease, color 0.15s ease;
}

.BTN_deleteTask:hover {
    background: var(--red);
    color: var(--white);
}

.checkbox {
    font-family: var(--font);
}

/* ---------- Add / Load buttons ---------- */
#DIV_checkboxButtons {
    display: flex;
    gap: 12px;
    width: 100%;
}

#BTN_addtask,
#BTN_loadtask,
#BTN_SaveProgression,
#BTN_SubmitForToday {
    padding: 13px 18px;
    border-width: 2px;
    border-style: solid;
    border-radius: 999px;
    background-color: transparent;
    font-size: var(--Buttons);
    font-weight: 600;
    letter-spacing: 0.02em;
    transition: background-color 0.15s ease, transform 0.1s ease;
}

#BTN_addtask:active,
#BTN_loadtask:active,
#BTN_SaveProgression:active,
#BTN_SubmitForToday:active {
    transform: scale(0.98);
}

#BTN_addtask {
    flex: 1 1 0;
    min-width: 0;
    width: auto;
    border-color: var(--green);
}
#BTN_addtask:hover {
    background-color: rgba(34, 197, 94, 0.14);
}

#BTN_loadtask {
    flex: 2 1 0;
    min-width: 0;
    width: auto;
    border-color: var(--yellow);
}
#BTN_loadtask:hover {
    background-color: rgba(250, 204, 21, 0.14);
}

/* ---------- Progress bar ---------- */
#DIV_progressbar {
    width: 100%;
    margin-top: 6px;
    padding: 18px 20px 20px;
    background: var(--ink);
    border: 1px solid var(--ink-line);
    border-radius: var(--radius-md);
    gap: 12px;
}

#progress-text {
    font-size: 16px;
    color: var(--muted);
}

#progressbar {
    width: 100%;
    height: 14px;
    background-color: var(--ink-line);
    border-radius: 999px;
    overflow: hidden;
}

#progress {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, var(--blue), var(--green));
    border-radius: 999px;
    transition: width 0.4s ease;
}

/* ---------- Save / Submit ---------- */
#DIV_SubmitForToday {
    min-width: 0;
    padding: 20px 24px;
    gap: 12px;
}

#BTN_SaveProgression,
#BTN_SubmitForToday {
    width: 100%;
    font-size: 19px;
}

#BTN_SaveProgression {
    border-color: var(--blue);
}
#BTN_SaveProgression:hover {
    background-color: rgba(59, 130, 246, 0.16);
}

/* main call to action: solid white, like the logo's cross */
#BTN_SubmitForToday {
    background-color: var(--white);
    border-color: var(--white);
    color: var(--ink);
}
#BTN_SubmitForToday:hover {
    background-color: #ffffff;
    box-shadow: 0 0 0 4px rgba(241, 244, 249, 0.15);
}

/* ---------- Small screens ---------- */
@media (max-width: 420px) {
    body {
        padding: 14px 12px 40px;
    }
    .Divcontainer {
        padding: 18px;
    }
    .Main {
        padding: 10px 18px 10px 10px;
        gap: 12px;
    }
    #Main_logo_button {
        width: 60px;
        height: 60px;
    }
    #DIV_checkboxButtons {
        flex-direction: column;
    }
}

/* ---------- Respect reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
    * {
        transition: none !important;
    }
}
