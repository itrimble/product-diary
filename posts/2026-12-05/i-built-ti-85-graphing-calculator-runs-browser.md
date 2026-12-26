---
project: TI-85 Calculator
title: I Built a TI-85 Graphing Calculator That Runs in a Browser Tab
summary: A free-standing web page now behaves like a 1990s graphing calculator, typed math and all, with no install and no app store.
format: longform
stats: Regression tests = 36 | Lines of code = 1 file | Y= function slots = 6
---

On December 5 I built a graphing calculator that lives entirely in one web page, and it does the thing the real TI-85 did on a desk in math class thirty years ago: you type an expression, it solves it, and if you give it a function it draws the curve. Nothing to install, no account, no app store listing. Open the page and it is already a calculator: you click its buttons and can type math on your keyboard, and a few things, like moving the marker along a curve, need the keyboard's arrow keys.

The real [TI-85](https://en.wikipedia.org/wiki/TI-85) shipped in 1992 with a 6MHz Zilog Z80 chip and a 128×64 monochrome screen, built for engineering and calculus students who needed more than the TI-81 could do. Mine runs on whatever is rendering this page, but I kept the bones: a multi-line text display that keeps your last three calculations above the line you're typing, six programmable `Y=` function slots, a graph screen, a trace cursor, and a small RAD or DEG in the corner of the screen so you know which angle mode you're in. The styling leans hard into a dark charcoal case with a pale green-gray screen, right down to the soft keys and the `2ND`/`ALPHA` shift indicators.

![The Y= editor showing six function slots with Y1 set to sin(X) and Y2 set to X^2](ti85-yeditor-six-slots.png)
*The Y= editor with Y1=sin(X) and Y2=X^2 both turned on, shown by the highlighted equals signs. The empty slots Y3 to Y6 are off and dimmed. Captured December 5, 2026.*

The part that took the actual engineering effort is the math. Rather than fake a handful of hardcoded operations, I wrote a real tokenizer and a recursive-descent parser for the expression grammar, something you'd reach for when porting any language to a tree you can then walk and evaluate. It handles implicit multiplication the way a real calculator does, so `2(3)` evaluates to `6` and `5!` gives you `120`, and it understands the difference between a syntax error and a domain error, so `sqrt(-1)` reports `DOMAIN` while `1/0` reports `DIV BY 0` instead of both collapsing into one generic failure. Typing `25×4+sqrt(81)` and hitting Enter gives `109`, and the screenshot below is that exact session, not a staged one.

![The TI-85 calculator's home screen showing 25×4+sqrt(81) evaluated to 109](ti85-home-screen-eval.png)
*The home screen after typing 25×4+sqrt(81) and pressing Enter, captured December 5, 2026. The result lands on the next line.*

Graphing uses the same parser and the browser's `canvas` element (MDN's [Canvas API reference](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) covers the 2D drawing context I'm calling into) to plot up to six functions at once, with axis tick labels, a window you can edit by typing new bounds, and zoom in/out/standard presets. Trace mode puts a small square marker on the active curve and reads out X and Y as you nudge it with the arrow keys, which is the screenshot further down: `sin(X)` plotted with the default window, trace sitting at the origin.

![The graph screen plotting sin(X) with the trace cursor active at the origin](ti85-graph-trace-sin.png)
*Graph mode with Y1=sin(X), trace mode on, reading X=0 Y=0 at the origin. Captured December 5, 2026, right after switching from the home screen.*

None of this would mean much without something checking it stayed correct while I worked, so I wrote 36 regression tests that run the page's own code outside a browser, with a stubbed screen. The math checks set the input line directly and then press ENTER, and the rest send key presses to the calculator's key handler. They cover the evaluator (factorials, powers, implicit multiplication, error kinds), the on-screen key inserts (so `2ND`+`STO` really does produce the variable `X` in the input line, not some placeholder), DEG/RAD switching, and the Y=/graph/trace/table/window/zoom workflow, but they don't check what the graph looks like. What they didn't cover as of December 5: anything about long-term storage, since this calculator has none, and I hadn't tried it on a touchscreen, only a mouse and a physical keyboard.

The gap between this and the real TI-85 is the obvious one: there's no BASIC programming mode and no assembly hack, which is half of why the original calculator developed a cult following among students who wanted to run games on it. I didn't try to recreate that scene, just the daily-use calculator experience underneath it.

## Sources

- [TI-85 — Wikipedia](https://en.wikipedia.org/wiki/TI-85), read 2026-12-05, for the real calculator's release year, processor and display specs.
- [Canvas API — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API), read 2026-12-05, for the drawing API the graph screen is built on.
