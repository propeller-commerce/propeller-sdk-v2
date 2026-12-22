/**
 Input for updating a preference. The value is replaced as a whole; the owner, type, key and scope of a preference cannot be changed.
 */
export interface AdminUserPreferenceUpdateInput {
  /** The new preference value. Replaces the stored value entirely. Must be a JSON object of at most 32 KB when serialized. */
  value: any;
}
