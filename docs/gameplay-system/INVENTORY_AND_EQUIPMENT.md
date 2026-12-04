# Inventory and Equipment
**Status:** Design framework; not implemented.

Inventory should make resource choices understandable without excessive menu management.

A future item definition may include a stable ID, display name, category, description, stack behaviour, capacity cost if used, tags, interaction rules, and asset reference. Keep executable code out of content data.

The eventual system may distinguish carried items, equipped items, stored resources, and objects in the world. Equipment should modify only documented player or interaction properties.

The first prototype does not require a detailed item catalogue. A few placeholder resources may be introduced after movement and interaction are stable.

Testing should cover adding, removing, stacking, using, saving, and reloading supported items. Invalid operations must not silently duplicate or delete items.
