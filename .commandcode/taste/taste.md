# Taste

## Workflow

- Wants fixes kept tightly scoped: when told to fix a file, edit only that file and don't touch other files as part of the fix ("just edit this file nothing else"). Confidence: 0.6
- Wants UI refinements kept surgical: when asked to adjust layout/alignment/spacing, preserve the existing design, colors, components, and functionality instead of redesigning ("Do not redesign the page"). Confidence: 0.65

## Design

- Prefers square/boxy UI elements over heavy rounding — avoid excessive rounded corners in interface work. Confidence: 0.6

## Tooling

- Wants new dependencies avoided: reuse what the project already has and don't install unnecessary packages. Confidence: 0.6

## Code Organization

- Organizes React components by type in dedicated folders (e.g. `src/components/buttons/`) rather than dumping everything into a generic `components/shared/` folder; corrected the assistant for placing a button in `shared`. Confidence: 0.75
