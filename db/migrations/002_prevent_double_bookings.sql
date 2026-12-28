
-- Prevent more than one active hold or confirmed booking for a slot.
CREATE UNIQUE INDEX one_active_or_booked_hold_per_slot
ON holds (slot_id)
WHERE status IN ('active', 'confirmed');
