import * as z from 'zod/v3'

import {
  access_code,
  dormakaba_oracode_access_code_metadata,
} from './managed-access-code.js'

export const unmanaged_access_code = access_code
  .pick({
    workspace_id: true,
    type: true,
    access_code_id: true,
    device_id: true,
    name: true,
    code: true,
    created_at: true,
    errors: true,
    warnings: true,
    is_managed: true,
    starts_at: true,
    ends_at: true,
  })
  .extend({
    is_managed: z
      .literal(false)
      .describe('Indicates that Seam does not manage the access code.'),
    status: z.enum(['set', 'unset']).optional().describe(`
      ---
      deprecated: Use \`display_status\` to show a person the code's state.
      ---
      Current status of the access code within the operational lifecycle. \`set\` indicates that the code is active and operational. \`unset\` indicates that the code exists on the provider but is not usable on the device.
      `),
    display_status: z
      .string()
      .describe(
        "Human-readable label for the code's state: `Active` or `Not active`, based on whether the code is set on the device, or `Deleting` while the code is being removed from the device. For display only. The wording is not stable and is not an enumeration — never compare against or branch on it.",
      ),
    cannot_be_managed: z
      .literal(true)
      .optional()
      .describe(
        'Indicates that Seam cannot convert this unmanaged access code to a managed access code. Some providers do not support management of unmanaged access codes through API integrations.',
      ),
    cannot_delete_unmanaged_access_code: z
      .literal(true)
      .optional()
      .describe(
        'Indicates that Seam cannot delete this unmanaged access code through the provider. If this access code needs to be deleted, it will only be possible from the manufacturer app.',
      ),
    dormakaba_oracode_metadata: dormakaba_oracode_access_code_metadata
      .nullable()
      .optional()
      .describe(
        'Metadata for a dormakaba Oracode unmanaged access code. Only present for unmanaged access codes from dormakaba Oracode devices.',
      ),
  }).describe(`
    ---
    route_path: /access_codes/unmanaged
    ---
    Represents an [unmanaged smart lock access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/migrating-existing-access-codes).

    An access code is a code used for a keypad or pinpad device. Unlike physical keys, which can easily be lost or duplicated, PIN codes can be customized, tracked, and altered on the fly.

    When you create an access code on a device in Seam, it is created as a managed access code. Access codes that exist on a device that were not created through Seam are considered unmanaged codes. We strictly limit the operations that can be performed on unmanaged codes.

    Prior to using Seam to manage your devices, you may have used another lock management system to manage the access codes on your devices. Where possible, we help you keep any existing access codes on devices and transition those codes to ones managed by your Seam workspace.

    Not all providers support unmanaged access codes. The following providers do not support unmanaged access codes:

    - [Kwikset](https://www.seam.co/docs/device-and-system-integration-guides/kwikset-locks)
  `)

export type UnmanagedAccessCode = z.infer<typeof unmanaged_access_code>
