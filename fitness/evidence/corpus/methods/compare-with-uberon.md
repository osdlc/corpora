---
title: Compare with Uberon
methodType: data comparison
reportedIn: "[Uberon](../documents/uberon-2026-11-05.md)"
---

# Compare with Uberon

1. Take the muscle's record in the Uberon release file `uberon.obo`.
2. Keep its `has_muscle_origin`, `has_muscle_insertion` and `innervated_by` relations.
3. A relation counts as support when the bone or nerve that it names is in our value, or is the bone that a named part belongs to, such as the scapula for the acromion.
4. A relation that names something else is not used as evidence. The README of `@osdlc/corpus-muscles` lists the ones worth a second look.
