import * as z from 'zod/v3'

import { datetime } from '../datetime.js'
import { device_and_connected_account_error_options } from '../devices/index.js'
import { access_code_pending_mutations } from './pending-mutations.js'

const common_access_code_error = z.object({
  message: z
    .string()
    .describe(
      'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
    ),
  is_access_code_error: z
    .literal(true)
    .describe('Indicates that this is an access code error.'),
  created_at: datetime
    .optional()
    .describe('Date and time at which Seam created the error.'),
})

const error_code_description =
  'Unique identifier of the type of error. Enables quick recognition and categorization of the issue.'

const provider_issue = common_access_code_error.extend({
  error_code: z.literal('provider_issue').describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    Indicates an issue with the device provider that prevents Seam from setting or managing the access code. Seam sets this error only when it knows the cause. The error message describes the cause and what to do.
    `)

const modified_field = z.object({
  field: z
    .string()
    .describe(
      'The name of the field that was changed (e.g. `code`, `starts_at`, `ends_at`).',
    ),
  from: z.string().nullable().describe('The previous value of the field.'),
  to: z.string().nullable().describe('The new value of the field.'),
})

const conflicting_external_modification_error = common_access_code_error.extend(
  {
    error_code: z
      .literal('conflicting_external_modifications')
      .describe(error_code_description),
    change_type: z
      .enum(['modified', 'removed', 'deactivated'])
      .optional()
      .describe(
        "Indicates the type of external modification. `modified` means the code's PIN or schedule was changed. `removed` means the code was deleted from the device. `deactivated` means the code is still on the device but was disabled or suspended.",
      ),
    modified_fields: z
      .array(modified_field)
      .optional()
      .describe(
        'List of fields that were changed externally, with their previous and new values.',
      ),
  },
).describe(`
    ---
    resource_type: access_code
    deprecated: Stops being returned when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use the \`failed_to_revert_external_modifications\` error to learn that Seam could not revert an external modification in time.
    ---
    Code was modified or removed externally after Seam successfully set it on the device. The external change conflicts with the state that Seam is trying to apply, so Seam will attempt to set the code on the device again.
    `)

const failed_to_set_on_device = common_access_code_error.extend({
  error_code: z
    .literal('failed_to_set_on_device')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    deprecated: Stops being returned when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use the \`failed_to_issue\` error instead, or the \`failed_to_update\` error for an update.
    ---
    Failed to set code on device.
    `)

const failed_to_remove_from_device = common_access_code_error.extend({
  error_code: z
    .literal('failed_to_remove_from_device')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    deprecated: Stops being returned when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use the \`failed_to_delete\` error instead.
    ---
    Failed to remove code from device.
    `)

const duplicate_code_on_device = common_access_code_error.extend({
  error_code: z
    .literal('duplicate_code_on_device')
    .describe(error_code_description),
  unmanaged_access_code_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the unmanaged access code that conflicts with this managed access code, when Seam can identify it.',
    ),
  managed_access_code_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the managed access code that conflicts with this managed access code, when Seam can identify it.',
    ),
}).describe(`
    ---
    resource_type: access_code
    ---
    Duplicate access code detected on device.
    `)

const no_space_for_access_code_on_device = common_access_code_error.extend({
  error_code: z
    .literal('no_space_for_access_code_on_device')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    No space for access code on device.
    `)

const failed_to_issue = common_access_code_error.extend({
  error_code: z.literal('failed_to_issue').describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    Seam was unable to issue this access code before its start time, so the recipient may be unable to unlock the device. This usually points to a problem that needs attention, such as an offline or disconnected device. This error clears automatically if the access code is eventually issued.
    `)

const failed_to_update = common_access_code_error.extend({
  error_code: z.literal('failed_to_update').describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    Seam was unable to apply this access code's requested update to the device, so the code on the device does not match its requested state. Seam keeps retrying, and this error clears automatically once the update is applied.
    `)

const failed_to_delete = common_access_code_error.extend({
  error_code: z.literal('failed_to_delete').describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    Seam was unable to remove this access code from the device in time after it was deleted or its \`ends_at\` passed, so the recipient may still be able to unlock the device. Seam keeps trying to delete it, and this error clears automatically once the access code is no longer usable on the device.
    `)

const failed_to_revert_external_modifications = common_access_code_error.extend(
  {
    error_code: z
      .literal('failed_to_revert_external_modifications')
      .describe(error_code_description),
  },
).describe(`
    ---
    resource_type: access_code
    ---
    Seam was unable to revert changes made outside Seam to this access code, which does not allow external modifications, so the code on the device does not match its requested state. Seam keeps retrying, and this error clears automatically once the device matches.
    `)

const access_code_inactive_error = common_access_code_error.extend({
  error_code: z
    .literal('access_code_inactive')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    Indicates that the access code is disabled or inactive on the device. The code exists but will not grant access until re-enabled.
    `)

const code_constraints_violated = common_access_code_error.extend({
  error_code: z
    .literal('code_constraints_violated')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_code
    ---
    The code cannot be set on the device because it violates the device's code constraints (for example, its length, digits, or a too-simple value). The code will not be retried until you change it. See the device's \`code_constraints\` and \`supported_code_lengths\`.
    `)

const access_code_error = z
  .discriminatedUnion('error_code', [
    provider_issue,
    failed_to_set_on_device,
    failed_to_remove_from_device,
    duplicate_code_on_device,
    no_space_for_access_code_on_device,
    conflicting_external_modification_error,
    access_code_inactive_error,
    code_constraints_violated,
    failed_to_issue,
    failed_to_update,
    failed_to_delete,
    failed_to_revert_external_modifications,
  ])
  .describe(
    'Errors associated with the [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes).',
  )

export type AccessCodeError = z.infer<typeof access_code_error>

const _access_code_error_map = z.object({
  provider_issue: provider_issue.optional(),
  failed_to_set_on_device: failed_to_set_on_device.optional(),
  failed_to_remove_from_device: failed_to_remove_from_device.optional(),
  no_space_for_access_code_on_device:
    no_space_for_access_code_on_device.optional(),
  duplicate_code_on_device: duplicate_code_on_device.optional(),
  conflicting_external_modifications:
    conflicting_external_modification_error.optional(),
  access_code_inactive: access_code_inactive_error.optional(),
  code_constraints_violated: code_constraints_violated.optional(),
  failed_to_issue: failed_to_issue.optional(),
  failed_to_update: failed_to_update.optional(),
  failed_to_delete: failed_to_delete.optional(),
  failed_to_revert_external_modifications:
    failed_to_revert_external_modifications.optional(),
})

export type AccessCodeErrorMap = z.infer<typeof _access_code_error_map>

const common_access_code_warning = z.object({
  message: z
    .string()
    .describe(
      'Detailed description of the warning. Provides insights into the issue and potentially how to rectify it.',
    ),
  created_at: datetime
    .optional()
    .describe('Date and time at which Seam created the warning.'),
})

const warning_code_description =
  'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.'

const external_modification_in_effect_warning =
  common_access_code_warning.extend({
    warning_code: z
      .literal('external_modification_in_effect')
      .describe(warning_code_description),
    change_type: z
      .enum(['modified', 'removed', 'deactivated'])
      .optional()
      .describe(
        "Indicates the type of external modification. `modified` means the code's PIN or schedule was changed. `removed` means the code was deleted from the device. `deactivated` means the code is still on the device but was disabled or suspended.",
      ),
    modified_fields: z
      .array(modified_field)
      .optional()
      .describe(
        'List of fields that were changed externally, with their previous and new values.',
      ),
  }).describe(`
    ---
    deprecated: Seam updates the access code to match the device instead. Use \`display_status\` to show that a code was deactivated.
    ---
    Code was modified or removed externally after Seam successfully set it on the device. External modification is allowed for this code, so the externally modified state is being honored.
    `)

const code_rotates_periodically = common_access_code_warning
  .extend({
    warning_code: z
      .literal('code_rotates_periodically')
      .describe(warning_code_description),
  })
  .describe(
    "The access code's PIN rotates periodically when the code is renewed. Retrieve the latest code before each use.",
  )

const time_frame_adjusted_for_unknown_time_zone = common_access_code_warning
  .extend({
    warning_code: z
      .literal('time_frame_adjusted_for_unknown_time_zone')
      .describe(warning_code_description),
  })
  .describe(
    "The device's time zone is unknown and this code's time frame crosses a daylight-saving transition in at least one plausible time zone. A 1-hour safety buffer has been applied to the side of the time frame affected by the transition (`ends_at` for spring-forward, `starts_at` for fall-back) so the code stays active through the shift — the code may be usable up to 1 hour beyond your requested window. Set the device's time zone via `/devices/report_provider_metadata` to clear the buffer and guarantee exact handling.",
  )

const delay_in_setting_on_device = common_access_code_warning.extend({
  warning_code: z
    .literal('delay_in_setting_on_device')
    .describe(warning_code_description),
}).describe(`
    ---
    deprecated: Stops being returned when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use the \`delay_in_issuing\` warning instead, or the \`failed_to_update\` error for an update.
    ---
    Delay in setting code on device.
    `)

/** @deprecated Seam no longer sets this warning. */
const delay_in_removing_from_device = common_access_code_warning.extend({
  warning_code: z
    .literal('delay_in_removing_from_device')
    .describe(warning_code_description),
}).describe(`
    ---
    deprecated: Seam no longer sets this warning. Use the \`failed_to_delete\` error instead.
    ---
    Delay in removing code from device.
    `)

const delay_in_issuing = common_access_code_warning
  .extend({
    warning_code: z
      .literal('delay_in_issuing')
      .describe(warning_code_description),
  })
  .describe(
    'Seam has not yet issued this access code, even though its start time is approaching, so access may not be ready when the recipient arrives. Seam is still attempting to issue it, and this warning clears automatically once issuance succeeds.',
  )

const third_party_integration_detected = common_access_code_warning
  .extend({
    warning_code: z
      .literal('third_party_integration_detected')
      .describe(warning_code_description),
  })
  .describe(
    'Third-party integration detected that may cause access codes to fail.',
  )

const igloo_algopin_must_be_used_within_24_hours = common_access_code_warning
  .extend({
    warning_code: z
      .literal('igloo_algopin_must_be_used_within_24_hours')
      .describe(warning_code_description),
  })
  .describe('Algopins must be used within 24 hours.')

const management_transferred = common_access_code_warning
  .extend({
    warning_code: z
      .literal('management_transferred')
      .describe(warning_code_description),
  })
  .describe('Management was transferred to another workspace.')

const using_backup_access_code = common_access_code_warning
  .extend({
    warning_code: z
      .literal('using_backup_access_code')
      .describe(warning_code_description),
  })
  .describe(
    'A backup access code has been pulled and is being used in place of this access code.',
  )

const being_deleted = common_access_code_warning
  .extend({
    warning_code: z.literal('being_deleted').describe(warning_code_description),
  })
  .describe(
    'Access code is being deleted, because it was deleted or passed its `ends_at`. It can no longer be updated.',
  )

const device_unreachable_for_extended_period = common_access_code_warning
  .extend({
    warning_code: z
      .literal('device_unreachable_for_extended_period')
      .describe(warning_code_description),
    device_unreachable_since: datetime.describe(
      'Date and time since which Seam has been unable to reach the device.',
    ),
  })
  .describe(
    "Seam had been unable to reach the device for an extended period when this access code was created, so the code is unlikely to be set until the device reconnects. Check the device's connection. This warning clears automatically when the device comes back online or the code is set on the device.",
  )

const unknown_issue_with_access_code = common_access_code_warning
  .extend({
    warning_code: z
      .literal('unknown_issue_with_access_code')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that the device provider returned an error that Seam does not recognize, so Seam cannot name the cause. Appears only when an operation on the access code is also delayed or has failed.',
  )

const access_code_warning = z
  .discriminatedUnion('warning_code', [
    code_rotates_periodically,
    time_frame_adjusted_for_unknown_time_zone,
    external_modification_in_effect_warning,
    delay_in_setting_on_device,
    delay_in_removing_from_device,
    delay_in_issuing,
    third_party_integration_detected,
    igloo_algopin_must_be_used_within_24_hours,
    management_transferred,
    using_backup_access_code,
    being_deleted,
    device_unreachable_for_extended_period,
    unknown_issue_with_access_code,
  ])
  .describe(
    'Warnings associated with the [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes).',
  )

export type AccessCodeWarning = z.infer<typeof access_code_warning>

const _access_code_warning_map = z.object({
  code_rotates_periodically: code_rotates_periodically.optional(),
  time_frame_adjusted_for_unknown_time_zone:
    time_frame_adjusted_for_unknown_time_zone.optional(),
  external_modification_in_effect:
    external_modification_in_effect_warning.optional(),
  delay_in_setting_on_device: delay_in_setting_on_device.optional(),
  delay_in_removing_from_device: delay_in_removing_from_device.optional(),
  delay_in_issuing: delay_in_issuing.optional(),
  third_party_integration_detected: third_party_integration_detected.optional(),
  igloo_algopin_must_be_used_within_24_hours:
    igloo_algopin_must_be_used_within_24_hours.optional(),
  management_transferred: management_transferred.optional(),
  using_backup_access_code: using_backup_access_code.optional(),
  being_deleted: being_deleted.optional(),
  device_unreachable_for_extended_period:
    device_unreachable_for_extended_period.optional(),
  unknown_issue_with_access_code: unknown_issue_with_access_code.optional(),
})

export type AccessCodeWarningMap = z.infer<typeof _access_code_warning_map>

export const dormakaba_oracode_access_code_metadata = z
  .object({
    stay_id: z
      .number()
      .optional()
      .describe('Dormakaba Oracode stay ID associated with this access code.'),
    user_level_id: z
      .string()
      .optional()
      .describe(
        'Dormakaba Oracode user level ID associated with this access code.',
      ),
    user_level_name: z
      .string()
      .nullable()
      .optional()
      .describe(
        'Dormakaba Oracode user level name associated with this access code.',
      ),
    site_name: z
      .string()
      .optional()
      .describe(
        'Dormakaba Oracode site name associated with this access code.',
      ),
    is_cancellable: z
      .boolean()
      .optional()
      .describe(
        'Indicates whether the stay can be cancelled via the Dormakaba Oracode API.',
      ),
    is_extendable: z
      .boolean()
      .optional()
      .describe(
        'Indicates whether the stay can be extended via the Dormakaba Oracode API.',
      ),
    is_early_checkin_able: z
      .boolean()
      .optional()
      .describe('Indicates whether early check-in is available for this stay.'),
    is_overridable: z
      .boolean()
      .optional()
      .describe(
        'Indicates whether the access code can be overridden. When false, the maximum number of overrides has been reached.',
      ),
  })
  .partial()
  .describe('Metadata for a dormakaba Oracode access code.')

export const access_code = z.object({
  workspace_id: z
    .string()
    .uuid()
    .describe(
      'Unique identifier for the Seam workspace associated with the access code.',
    ),
  common_code_key: z
    .string()
    .nullable()
    .describe(
      'Unique identifier for a group of access codes that share the same code.',
    ),
  is_scheduled_on_device: z.boolean().optional().describe(`
      ---
      deprecated: Use \`is_issued\` instead.
      ---
      Indicates whether the code is set on the device according to a preconfigured schedule.
    `),
  is_issued: z
    .boolean()
    .describe('Indicates whether the access code has been issued.'),
  type: z
    .enum(['time_bound', 'ongoing'])
    .describe(
      'Type of the access code. `ongoing` access codes are active continuously until deactivated manually. `time_bound` access codes have a specific duration.',
    ),
  is_waiting_for_code_assignment: z.boolean().optional().describe(`
      ---
      deprecated: Check whether \`code\` is \`null\`. Use \`pending_mutations\` to track outstanding changes.
      ---
      Indicates whether the access code is waiting for a code assignment.
    `),
  access_code_id: z
    .string()
    .uuid()
    .describe('Unique identifier for the access code.'),
  device_id: z
    .string()
    .uuid()
    .describe(
      'Unique identifier for the device associated with the access code.',
    ),
  name: z
    .string()
    .nullable()
    .describe(
      "Name of the access code. Enables administrators and users to identify the access code easily, especially when there are numerous access codes. Note that the name provided on Seam is used to identify the code on Seam and is not necessarily the name that will appear in the lock provider's app or on the device. This is because lock providers may have constraints on names, such as length, uniqueness, or characters that can be used. In addition, some lock providers may break down names into components such as `first_name` and `last_name`. To provide a consistent experience, Seam identifies the code on Seam by its name but may modify the name that appears on the lock provider's app or on the device. For example, Seam may add additional characters or truncate the name to meet provider constraints. To help your users identify codes set by Seam, Seam provides the name exactly as it appears on the lock provider's app or on the device as a separate property called `appearance`. This is an object with a `name` property and, optionally, `first_name` and `last_name` properties (for providers that break down a name into components).",
    ),
  code: z
    .string()
    .nullable()
    .describe(
      'Code used for access. Typically, a numeric or alphanumeric string.',
    ),
  created_at: datetime.describe(
    'Date and time at which the access code was created.',
  ),
  errors: z.array(
    z.discriminatedUnion('error_code', [
      ...access_code_error.options,
      ...device_and_connected_account_error_options,
    ]),
  ).describe(`
        ---
        variant_groups:
          locks:
            name: Locks
          access_codes:
            name: Access Codes
          thermostats:
            name: Thermostats
          hardware:
            name: Hardware
          noise_sensors:
            name: Noise Sensors
          phones:
            name: Phones
          provider_metadata:
            name: Provider Metadata
        ---
        Errors associated with the [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes).
      `),
  warnings: z.array(access_code_warning).describe(`
        ---
        variant_groups:
          locks:
            name: Locks
          access_codes:
            name: Access Codes
          thermostats:
            name: Thermostats
          hardware:
            name: Hardware
          noise_sensors:
            name: Noise Sensors
          phones:
            name: Phones
          provider_metadata:
            name: Provider Metadata
        ---
        Warnings associated with the [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes).
      `),
  is_managed: z
    .literal(true)
    .describe('Indicates whether Seam manages the access code.'),
  starts_at: datetime
    .nullable()
    .optional()
    .describe(
      'Date and time at which the time-bound access code becomes active.',
    ),
  ends_at: datetime
    .nullable()
    .optional()
    .describe(
      'Date and time after which the time-bound access code becomes inactive.',
    ),
  status: z.enum(['setting', 'set', 'unset', 'removing', 'unknown']).optional()
    .describe(`
      ---
      deprecated: Use \`display_status\` to show a person the code's state. To make decisions, read \`pending_mutations\`, \`errors\`, \`warnings\`, \`starts_at\`, and \`ends_at\`.
      ---
      Current status of the access code within the operational lifecycle. Values are \`setting\`, a transitional phase that indicates that the code is being configured or activated; \`set\`, which indicates that the code is active and operational; \`unset\`, which indicates a deactivated or unused state, either before activation or after deliberate deactivation; \`removing\`, which indicates a transitional period in which the code is being deleted or made inactive; and \`unknown\`, which indicates an indeterminate state, due to reasons such as system errors or incomplete data, that highlights a potential need for system review or troubleshooting. See also [Lifecycle of Access Codes](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/lifecycle-of-access-codes).
      `),
  display_status: z
    .string()
    .describe(
      'Human-readable label for where this access code sits in its lifecycle, for example `Active`, `Issuing`, or `Expired`. For display only. The wording is not stable and is not an enumeration — it may change at any time, so never compare against or branch on it. To make decisions, read `pending_mutations`, `errors`, `warnings`, `starts_at`, and `ends_at`.',
    ),
  is_backup_access_code_available: z
    .boolean()
    .describe(
      'Indicates whether a backup access code is available for use if the primary access code is lost or compromised.',
    ),
  is_backup: z
    .boolean()
    .optional()
    .describe('Indicates whether the access code is a backup code.'),
  pulled_backup_access_code_id: z
    .string()
    .uuid()
    .nullable()
    .optional()
    .describe(
      'Identifier of the pulled backup access code. Used to associate the pulled backup access code with the original access code.',
    ),
  allow_external_modifications: z
    .boolean()
    .describe(
      'Indicates whether [external modifications](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/external-modifications) of the access code are allowed.',
    ),
  is_external_modification_allowed: z.boolean().optional().describe(`
      ---
      deprecated: Use \`allow_external_modifications\` instead.
      ---
    `),
  is_one_time_use: z
    .boolean()
    .describe(
      'Indicates whether the access code can only be used once. If `true`, the code becomes invalid after the first use.',
    ),
  is_offline_access_code: z
    .boolean()
    .describe(
      'Indicates whether the access code is intended for use in offline scenarios. If `true`, this code can be created on a device without a network connection.',
    ),
  dormakaba_oracode_metadata: dormakaba_oracode_access_code_metadata
    .nullable()
    .optional()
    .describe(
      'Metadata for a dormakaba Oracode managed access code. Only present for access codes from dormakaba Oracode devices.',
    ),
  pending_mutations: z
    .array(access_code_pending_mutations)
    .describe(
      'Collection of pending mutations for the access code. Indicates changes that Seam is in the process of pushing to the device.',
    ),
}).describe(`
  ---
  route_path: /access_codes
  ---
  Represents a smart lock [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes).

  An access code is a code used for a keypad or pinpad device. Unlike physical keys, which can easily be lost or duplicated, PIN codes can be customized, tracked, and altered on the fly. Using the Seam Access Code API, you can easily generate access codes on the hundreds of door lock models with which we integrate.

  Seam supports programming two types of access codes: [ongoing](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes#ongoing-access-codes) and [time-bound](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes#time-bound-access-codes). To differentiate between the two, refer to the \`type\` property of the access code. Ongoing codes display as \`ongoing\`, whereas time-bound codes are labeled \`time_bound\`. An ongoing access code is active, until it has been removed from the device. To specify an ongoing access code, leave both \`starts_at\` and \`ends_at\` empty. A time-bound access code will be programmed at the \`starts_at\` time and removed at the \`ends_at\` time.

  In addition, for certain devices, Seam also supports [offline access codes](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes#offline-access-codes). Offline access (PIN) codes are designed for door locks that might not always maintain an internet connection. For this type of access code, the device manufacturer uses encryption keys (tokens) to create server-based registries of algorithmically-generated offline PIN codes. Because the tokens remain synchronized with the managed devices, the locks do not require an active internet connection—and you do not need to be near the locks—to create an offline access code. Then, owners or managers can share these offline codes with users through a variety of mechanisms, such as messaging applications. That is, lock users do not need to install a smartphone application to receive an offline access code.

  For granting a person access to a space, [Access Grants](https://www.seam.co/docs/use-cases/granting-access) are the default and recommended approach and work across both standalone smart locks and access systems. Use the lower-level Access Codes API directly only when you specifically need to manage individual PIN codes.
`)

export type AccessCode = z.infer<typeof access_code>
