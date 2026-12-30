import * as z from 'zod/v3'

export const switching_fields = z.object({
  is_switched_on: z.boolean().optional().describe(`
      ---
      undocumented: Unreleased.
      property_group_key: switching
      ---
      Indicates whether the device is switched on. Omitted when the state is unknown, for example, because the device is offline, or when switching does not apply to the device.
      `),
})

export type SwitchingFields = z.infer<typeof switching_fields>
