# Taste
- Wants fixes kept tightly scoped: when told to fix a file, edit only that file and don't touch other files as part of the fix ("just edit this file nothing else"). Confidence: 0.6
- Wants UI refinements kept surgical: when asked to adjust layout/alignment/spacing, preserve the existing design, colors, components, and functionality instead of redesigning ("Do not redesign the page"). Confidence: 0.65
- Requires work grounded in real project data — do not invent routes, contact details, or payment/social integrations; use only what already exists in the codebase ("Use the existing project routes where available. Do not invent routes", "Do not invent contact details", "Only display payment methods that are relevant to the project's actual payment integration"). Confidence: 0.6
- Prefers extending an existing component in place over creating a parallel or duplicate one: inspect the current implementation first, then modify it. Confidence: 0.55
- Prefers square/boxy UI elements over heavy rounding — avoid excessive rounded corners in interface work. Confidence: 0.6
- Wants new dependencies avoided: reuse what the project already has and don't install unnecessary packages. Confidence: 0.6
- Organizes React components by type in dedicated folders (e.g. `src/components/buttons/`) rather than dumping everything into a generic `components/shared/` folder; corrected the assistant for placing a button in `shared`. Confidence: 0.75
