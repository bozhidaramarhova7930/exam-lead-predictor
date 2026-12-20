# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`exam-lead-predictor` is a browser calculator that works backwards from a revenue target to the customers, leads and prospects a campaign needs. `Picture1.png` is the visual reference and the only external requirement.

## Specifications come first

The specification lives in `docs/*.md` and is the source of truth for what the app does. Start with `docs/decisions.md`, which says what each file covers.

- Before making or changing any decision about behavior, design or technology, read the relevant files in `docs/`.
- Record every such change in `docs/` first, following "Changing a decision" in `docs/decisions.md`, and then change the code.
- Decisions marked **Confirmed** were made by the project owner. Ask before changing them. Decisions marked **Assumed** are defaults that the owner has not confirmed.
- If the code and the specification disagree, point it out instead of silently picking one.

## Current state

There is no source code yet, so there are no build, lint or test commands. The planned technology, structure and build order are in `docs/architecture.md`.

When the first code is added, replace this section with the real install, build, lint and test commands, including how to run a single test.
