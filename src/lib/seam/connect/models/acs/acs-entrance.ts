import * as z from 'zod/v3'

import { datetime } from '../datetime.js'
import { acs_entrance_akiles_metadata } from './metadata/akiles.js'
import { acs_entrance_avigilon_alta_metadata } from './metadata/avigilon-alta.js'
import { acs_entrance_dormakaba_ambiance_metadata } from './metadata/dormakaba-ambiance.js'
import {
  acs_entrance_assa_abloy_vostio_metadata,
  acs_entrance_brivo_metadata,
  acs_entrance_dormakaba_community_metadata,
  acs_entrance_hotek_metadata,
  acs_entrance_latch_metadata,
  acs_entrance_salto_ks_metadata,
  acs_entrance_visionline_metadata,
} from './metadata/index.js'
import { acs_entrance_salto_space_metadata } from './metadata/salto-space.js'

const error_code_description =
  'Unique identifier of the type of error. Enables quick recognition and categorization of the issue.'

const common_acs_entrance_error = z.object({
  created_at: datetime.describe(
    'Date and time at which Seam created the error.',
  ),
  message: z
    .string()
    .describe(
      'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
    ),
})

const entrance_removed = common_acs_entrance_error.extend({
  error_code: z.literal('entrance_removed').describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_entrance
    ---
    Indicates that the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details) was removed from the connected account, so Seam can no longer sync it.
    `)

const acs_entrance_error = z
  .discriminatedUnion('error_code', [entrance_removed])
  .describe(
    'Error associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
  )

const _acs_entrance_error_map = z.object({
  entrance_removed: entrance_removed.optional(),
})

export type AcsEntranceErrorMap = z.infer<typeof _acs_entrance_error_map>

const warning_code_description =
  'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.'

const common_acs_entrance_warning = z.object({
  created_at: datetime.describe(
    'Date and time at which Seam created the warning.',
  ),
  message: z
    .string()
    .describe(
      'Detailed description of the warning. Provides insights into the issue and potentially how to rectify it.',
    ),
})

const salto_ks_entrance_access_code_support_removed =
  common_acs_entrance_warning
    .extend({
      warning_code: z
        .literal('salto_ks_entrance_access_code_support_removed')
        .describe(warning_code_description),
    })
    .describe(
      'Indicates that a change in the reported device model has been detected for this Salto KS entrance, which may occur after an IQ hub reset. Access code support may be affected. See https://www.seam.co/help/salto-ks-lock-loses-access-code-support for troubleshooting steps.',
    )

const entrance_shares_zone = common_acs_entrance_warning
  .extend({
    warning_code: z
      .literal('entrance_shares_zone')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that this entrance shares a zone with other entrances in Avigilon Alta and cannot be added to an access group individually.',
  )

const entrance_setup_required = common_acs_entrance_warning
  .extend({
    warning_code: z
      .literal('entrance_setup_required')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that this entrance requires additional configuration in the access control system before Seam can fully manage it.',
  )

const salto_ks_privacy_mode = common_acs_entrance_warning.extend({
  warning_code: z
    .literal('salto_ks_privacy_mode')
    .describe(warning_code_description),
}).describe(`
    ---
    deprecated: Use \`privacy_mode\` instead.
    ---
    Indicates that this entrance is in privacy mode. When privacy mode is enabled, access codes, mobile keys, and remote unlocks will not work unless the user has admin access.
  `)

const privacy_mode = common_acs_entrance_warning
  .extend({
    warning_code: z.literal('privacy_mode').describe(warning_code_description),
  })
  .describe(
    'Indicates that this entrance is in privacy mode. When privacy mode is enabled, access codes, mobile keys, and remote unlocks will not work unless the user has admin access.',
  )

const acs_entrance_warning = z
  .discriminatedUnion('warning_code', [
    salto_ks_entrance_access_code_support_removed,
    entrance_shares_zone,
    entrance_setup_required,
    salto_ks_privacy_mode,
    privacy_mode,
  ])
  .describe(
    'Warning associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
  )

const _acs_entrance_warning_map = z.object({
  salto_ks_entrance_access_code_support_removed:
    salto_ks_entrance_access_code_support_removed.optional(),
  entrance_shares_zone: entrance_shares_zone.optional(),
  entrance_setup_required: entrance_setup_required.optional(),
  salto_ks_privacy_mode: salto_ks_privacy_mode.optional(),
  privacy_mode: privacy_mode.optional(),
})

export type AcsEntranceWarningMap = z.infer<typeof _acs_entrance_warning_map>

export const acs_entrance_capability_flags = z.object({
  can_unlock_with_mobile_key: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the ACS entrance can be unlocked with mobile key credentials.',
    ),
  can_unlock_with_card: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the ACS entrance can be unlocked with card credentials.',
    ),
  can_unlock_with_code: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the ACS entrance can be unlocked with pin codes.',
    ),
  can_unlock_with_cloud_key: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the ACS entrance can be unlocked with cloud key credentials.',
    ),
  can_unlock_with_qr_code: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the ACS entrance can be unlocked with QR code credentials.',
    ),
  can_belong_to_reservation: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the ACS entrance can belong to a reservation via an access_grant.reservation_key.',
    ),
})

export const acs_entrance = z
  .object({
    acs_system_id: z
      .string()
      .uuid()
      .describe(
        'ID of the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) that contains the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    acs_entrance_id: z
      .string()
      .uuid()
      .describe(
        'ID of the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    space_ids: z
      .array(z.string().uuid())
      .describe('IDs of the spaces that the entrance is in.'),
    created_at: datetime.describe(
      'Date and time at which the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details) was created.',
    ),
    display_name: z
      .string()
      .describe(
        'Display name for the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    connected_account_id: z
      .string()
      .uuid()
      .describe(
        'ID of the [connected account](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details) associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    errors: z
      .array(acs_entrance_error)
      .describe(
        'Errors associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    warnings: z
      .array(acs_entrance_warning)
      .describe(
        'Warnings associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    latch_metadata: acs_entrance_latch_metadata
      .optional()
      .describe(
        'Latch-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    hotek_metadata: acs_entrance_hotek_metadata
      .optional()
      .describe(
        'Hotek-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    visionline_metadata: acs_entrance_visionline_metadata
      .optional()
      .describe(
        'Visionline-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    salto_ks_metadata: acs_entrance_salto_ks_metadata
      .optional()
      .describe(
        'Salto KS-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    dormakaba_community_metadata: acs_entrance_dormakaba_community_metadata
      .optional()
      .describe(
        'dormakaba Community-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    assa_abloy_vostio_metadata: acs_entrance_assa_abloy_vostio_metadata
      .optional()
      .describe(
        'ASSA ABLOY Vostio-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    salto_space_metadata: acs_entrance_salto_space_metadata
      .optional()
      .describe(
        'Salto Space-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    dormakaba_ambiance_metadata: acs_entrance_dormakaba_ambiance_metadata
      .optional()
      .describe(
        'dormakaba Ambiance-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    brivo_metadata: acs_entrance_brivo_metadata
      .optional()
      .describe(
        'Brivo-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    avigilon_alta_metadata: acs_entrance_avigilon_alta_metadata
      .optional()
      .describe(
        'Avigilon Alta-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    akiles_metadata: acs_entrance_akiles_metadata
      .optional()
      .describe(
        'Akiles-specific metadata associated with the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
      ),
    is_locked: z
      .boolean()
      .optional()
      .describe(
        'Indicates whether the [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details) is currently locked.',
      ),
  })
  .merge(acs_entrance_capability_flags).describe(`
  ---
  route_path: /acs/entrances
  ---
  Represents an [entrance](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details) within an [access control system](https://www.seam.co/docs/low-level-apis/access-systems).

  In an access control system, an entrance is a secured door, gate, zone, or other method of entry. You can list details for all the \`acs_entrance\` resources in your workspace or get these details for a specific \`acs_entrance\`. You can also list all entrances associated with a specific credential, and you can list all credentials associated with a specific entrance.
`)

export type AcsEntrance = z.infer<typeof acs_entrance>
