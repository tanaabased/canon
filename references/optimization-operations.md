# Optimization Operations

Choose an action only when the evidence justifies it. A review can end with **keep**. These choices can help with one artifact or several related ones. Skip those that don't apply.

## What needs to change?

- **Keep:** Preserve intentional, aligned state and name why it should remain.
- **Reconcile:** Resolve contradictions between implementation, configuration, documentation, generated artifacts, tests, or other representations by identifying the authoritative owner; this is not a checklist of files to change.
- **Deduplicate:** Remove repeated logic or content while preserving genuinely distinct consumers and contexts.
- **Consolidate/Merge:** Combine compatible material that has the same owner, contract, and change lifecycle.
- **Split:** Separate an overloaded artifact when its parts have distinct owners, contracts, audiences, permissions, or change lifecycles.
- **Extract:** Move independently useful, reusable, or testable material into a focused owned unit while keeping its entry surface thin.
- **Move:** Relocate misplaced material to its nearest justified owner and update every affected import, link, caller, or reference.
- **Tighten:** Reduce ambiguity, excess scope, accidental API, permissions, prose, or validation while preserving required behavior.
- **Remove:** Delete obsolete, unreachable, contradicted, or redundant material only after confirming that no live consumer still depends on it.

## Would sharing help?

Trace one realistic change through the current owners and callers. Would the same decision need to change in several places? Compare that cost with the proposed shared interface, configuration, dependencies, tests and documentation. Keep separate implementations when their behavior, permissions or release cycles need to differ.

For example, two tests can use the same input yet protect different behavior. A unit test might reject the wrong calculation while an installed CLI test catches a missing command. Before recommending removal, name the failure each detects and show where that protection would remain.

Prefer a direct local implementation unless proven reuse, a recurring operation or a concrete clarity, safety or coordination benefit justifies an abstraction. Remove one-off diagnostics and migration tools when their work is done. Preserve product diagnostics and recovery tools that still serve a purpose.

## What else would change?

When ownership or terminology changes, follow the affected contract through implementation, callers, tests, fixtures, executable examples, generated surfaces, and documentation. Move responsibility as well as files: callers should use the new owning boundary instead of retaining their own copy of the old behavior. Update affected names and data shapes, then remove superseded paths, aliases, and representations once their consumers have migrated, except where a supported external contract still requires them. Check for stale references and validate the resulting flow through the public surface; update only surfaces affected by the change.

Reconcile contradictions before polishing wording. Apply the documentation owner's change criteria before recommending more prose or a new page. Identify the reader's unmet need and remove unnecessary content before giving it another home. Preserve behavior and external state unless the user authorizes a change. Verify the result through the owning skill.
