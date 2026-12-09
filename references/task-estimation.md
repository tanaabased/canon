# Task estimation

Unknown values remain unset. Do not convert missing evidence into the lowest option.

## Work Size

Work size estimates relative delivery work rather than elapsed time.

| Value | Meaning                                                                                |
| ----- | -------------------------------------------------------------------------------------- |
| `1`   | Trivial, localized change with direct validation                                       |
| `2`   | Small bounded change, usually one surface and a few checks                             |
| `3`   | Bounded multi-step change with limited integration                                     |
| `5`   | Meaningful multi-surface work or implementation plus substantial validation            |
| `8`   | Large coordinated change with several implementation and validation paths              |
| `13`  | Very large task requiring an explicit decomposition review                             |
| `21`  | Oversized task that should normally become a parent and be decomposed before execution |

## Complexity

Complexity is a model-neutral execution-tier interface. It does not estimate duration and must never name a current model.

| Option | Meaning                                                                                                 |
| ------ | ------------------------------------------------------------------------------------------------------- |
| Low    | Established pattern, localized reasoning, clear evidence, and little coordination or uncertainty        |
| Medium | Multiple interacting concerns, meaningful investigation, or moderate ambiguity and coordination         |
| High   | Novel or architectural reasoning, cross-system coordination, substantial ambiguity, or high uncertainty |

Unknown complexity remains unset rather than defaulting to High. Downstream consumers own the changeable mapping from these stable tiers to current execution resources.

## Impact

Impact estimates expected local value if the task is completed and deliberately excludes delivery cost.

| Option    | Meaning                                                                                             |
| --------- | --------------------------------------------------------------------------------------------------- |
| Low       | Narrow convenience, limited maintenance reduction, or a small improvement for few consumers         |
| Medium    | Material local improvement, recurring friction removed, or a meaningful workflow made more reliable |
| High      | Important capability, reliability, risk, or productivity gain across a major workflow or audience   |
| Very high | Broad mission-critical value, severe ongoing risk removed, or a foundational capability gap closed  |

For Tasks, examine leverage, recurring time saved, maintenance removed, work unblocked, and risk reduced. For Bugs, examine frequency, blast radius, workflow blockage, data or security exposure, and affected users. For Features, examine reach, capability gaps, recurring value, and users or agents enabled.

## Priority

Priority is an explicit human or policy override using Urgent, High, Medium, or Low. An unset Priority means no sequencing override has been supplied; it does not imply Low. Preserve its provenance and rationale in the Task Author assessment and exact publication preview.
