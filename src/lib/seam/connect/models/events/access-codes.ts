import * as z from 'zod/v3'

import { custom_metadata } from '../custom-metadata.js'
import {
  common_event,
  common_event_error,
  common_event_warning,
} from './common.js'

const access_code_event = common_event.extend({
  access_code_id: z.string().uuid().describe('ID of the affected access code.'),
  device_id: z
    .string()
    .uuid()
    .describe('ID of the device associated with the affected access code.'),
  connected_account_id: z
    .string()
    .uuid()
    .describe(
      'ID of the connected account associated with the affected access code.',
    ),
  device_custom_metadata: custom_metadata
    .optional()
    .describe(
      'Custom metadata of the device, present when device_id is provided.',
    ),
  connected_account_custom_metadata: custom_metadata
    .optional()
    .describe(
      'Custom metadata of the connected account, present when connected_account_id is provided.',
    ),
})

const access_code_event_issue_properties = {
  connected_account_errors: z
    .array(common_event_error)
    .describe('Errors associated with the connected account.'),
  connected_account_warnings: z
    .array(common_event_warning)
    .describe('Warnings associated with the connected account.'),
  device_errors: z
    .array(common_event_error)
    .describe('Errors associated with the device.'),
  device_warnings: z
    .array(common_event_warning)
    .describe('Warnings associated with the device.'),
  access_code_errors: z
    .array(common_event_error)
    .describe('Errors associated with the access code.'),
  access_code_warnings: z
    .array(common_event_warning)
    .describe('Warnings associated with the access code.'),
}

const code = z.string().describe('Code for the affected access code.')

export const access_code_created_event = access_code_event.extend({
  event_type: z.literal('access_code.created'),
}).describe(`
    ---
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was created.
  `)

export type AccessCodeCreatedEvent = z.infer<typeof access_code_created_event>

export const access_code_changed_event = access_code_event.extend({
  event_type: z.literal('access_code.changed'),
  changed_properties: z
    .array(
      z
        .object({
          property: z
            .string()
            .describe('Name of the property that changed (e.g. `code`).'),
          from: z
            .string()
            .nullable()
            .describe('Previous value of the property, or null if not set.'),
          to: z
            .string()
            .nullable()
            .describe('New value of the property, or null if cleared.'),
        })
        .describe('Record describing a single changed property.'),
    )
    .optional()
    .describe('List of properties that changed on the access code.'),
  change_reason: z
    .string()
    .optional()
    .describe(
      'Human-readable reason for the change (e.g. `ongoing code auto-renewed`).',
    ),
}).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.code_changed\`, \`access_code.name_changed\`, and \`access_code.time_frame_changed\` to confirm the corresponding property changes, not as one-to-one replacements.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was changed.
  `)

export type AccessCodeChangedEvent = z.infer<typeof access_code_changed_event>

export const access_code_name_changed_event = access_code_event.extend({
  event_type: z.literal('access_code.name_changed'),
  from: z
    .object({
      name: z.string().nullable().describe('Previous name of the access code.'),
    })
    .describe('Previous access code name configuration.'),
  to: z
    .object({
      name: z.string().nullable().describe('New name of the access code.'),
    })
    .describe('New access code name configuration.'),
  description: z
    .string()
    .describe('Human-readable description of the change and its source.'),
}).describe(`
    ---
    route_path: /access_codes
    ---
    The name of an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was changed on the device.
  `)

export type AccessCodeNameChangedEvent = z.infer<
  typeof access_code_name_changed_event
>

export const access_code_code_changed_event = access_code_event.extend({
  event_type: z.literal('access_code.code_changed'),
  from: z
    .object({
      code: z.string().nullable().describe('Previous pin code.'),
    })
    .describe('Previous pin code configuration.'),
  to: z
    .object({
      code: z.string().nullable().describe('New pin code.'),
    })
    .describe('New pin code configuration.'),
  description: z
    .string()
    .describe('Human-readable description of the change and its source.'),
}).describe(`
    ---
    route_path: /access_codes
    ---
    The pin code of an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was changed on the device.
  `)

export type AccessCodeCodeChangedEvent = z.infer<
  typeof access_code_code_changed_event
>

export const access_code_time_frame_changed_event = access_code_event.extend({
  event_type: z.literal('access_code.time_frame_changed'),
  from: z
    .object({
      starts_at: z.string().nullable().describe('Previous start time.'),
      ends_at: z.string().nullable().describe('Previous end time.'),
    })
    .describe('Previous time frame configuration.'),
  to: z
    .object({
      starts_at: z.string().nullable().describe('New start time.'),
      ends_at: z.string().nullable().describe('New end time.'),
    })
    .describe('New time frame configuration.'),
  description: z
    .string()
    .describe('Human-readable description of the change and its source.'),
}).describe(`
    ---
    route_path: /access_codes
    ---
    The time frame of an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was changed on the device.
  `)

export type AccessCodeTimeFrameChangedEvent = z.infer<
  typeof access_code_time_frame_changed_event
>

const requested_mutation = z
  .object({
    mutation_code: z
      .enum([
        'updating_name',
        'updating_code',
        'updating_time_frame',
        'deleting',
        'creating',
        'deferring_creation',
      ])
      .describe(
        'Code identifying the type of mutation requested, such as `updating_name`, `updating_code`, `updating_time_frame`, or `deleting`.',
      ),
    from: z
      .record(z.string(), z.unknown())
      .optional()
      .describe(
        'Previous property values before the requested change. Keys depend on the mutation type. Absent for non-property mutations like `deleting`.',
      ),
    to: z
      .record(z.string(), z.unknown())
      .optional()
      .describe(
        'New property values after the requested change. Keys depend on the mutation type. Absent for non-property mutations like `deleting`.',
      ),
  })
  .describe('Record describing a single requested mutation.')

export const access_code_mutations_requested_event = access_code_event.extend({
  event_type: z.literal('access_code.mutations_requested'),
  requested_mutations: z
    .array(requested_mutation)
    .describe(
      'Array of mutations requested on the access code, each containing the mutation type and from/to values.',
    ),
}).describe(`
    ---
    route_path: /access_codes
    ---
    Mutations were requested on an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes). This event fires at request time, before the change is confirmed on the device.
  `)

export type AccessCodeMutationsRequestedEvent = z.infer<
  typeof access_code_mutations_requested_event
>

export const access_code_scheduled_on_device_event = access_code_event.extend({
  event_type: z.literal('access_code.scheduled_on_device'),
  code,
}).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.issued\` instead.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was [scheduled natively](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes#native-scheduling) on a device.
  `)

export type AccessCodeScheduledOnDeviceEvent = z.infer<
  typeof access_code_scheduled_on_device_event
>

export const access_code_set_on_device_event = access_code_event.extend({
  event_type: z.literal('access_code.set_on_device'),
  code,
}).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.issued\` instead, or the change events for an update.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was set on a device.
  `)

export type AccessCodeSetOnDeviceEvent = z.infer<
  typeof access_code_set_on_device_event
>

export const access_code_removed_from_device_event = access_code_event.extend({
  event_type: z.literal('access_code.removed_from_device'),
}).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.deleted\` to learn that the access code was deleted. A deleted access code is not always removed from the device.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was removed from a device.
  `)

export type AccessCodeRemovedFromDeviceEvent = z.infer<
  typeof access_code_removed_from_device_event
>

export const access_code_delay_in_setting_on_device_event = access_code_event
  .extend({
    event_type: z.literal('access_code.delay_in_setting_on_device'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.delay_in_issuing\` instead, or \`access_code.failed_to_update\` for an update.
    route_path: /access_codes
    ---
    There was an unusually long delay in setting an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) on a device.
  `)

export type AccessCodeDelayInSettingOnDeviceEvent = z.infer<
  typeof access_code_delay_in_setting_on_device_event
>

export const access_code_failed_to_set_on_device_event = access_code_event
  .extend({
    event_type: z.literal('access_code.failed_to_set_on_device'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.failed_to_issue\` instead, or \`access_code.failed_to_update\` for an update.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) failed to be set on a device.
  `)

export type AccessCodeFailedToSetOnDeviceEvent = z.infer<
  typeof access_code_failed_to_set_on_device_event
>

export const access_code_issued_event = access_code_event.extend({
  event_type: z.literal('access_code.issued'),
  code,
}).describe(`
    ---
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was issued.
  `)

export type AccessCodeIssuedEvent = z.infer<typeof access_code_issued_event>

export const access_code_delay_in_issuing_event = access_code_event
  .extend({
    event_type: z.literal('access_code.delay_in_issuing'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    route_path: /access_codes
    ---
    Seam has not yet issued this [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes), even though its start time is approaching, so access may not be ready when the recipient arrives. Seam is still attempting to issue it, and the accompanying \`delay_in_issuing\` warning clears automatically once issuance succeeds.
  `)

export type AccessCodeDelayInIssuingEvent = z.infer<
  typeof access_code_delay_in_issuing_event
>

export const access_code_failed_to_issue_event = access_code_event
  .extend({
    event_type: z.literal('access_code.failed_to_issue'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    route_path: /access_codes
    ---
    Seam was unable to issue this [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) before its start time, so the recipient may be unable to unlock the device. This usually points to a problem that needs attention, such as an offline or disconnected device. The accompanying \`failed_to_issue\` error clears automatically if the access code is eventually issued.
  `)

export type AccessCodeFailedToIssueEvent = z.infer<
  typeof access_code_failed_to_issue_event
>

export const access_code_failed_to_update_event = access_code_event
  .extend({
    event_type: z.literal('access_code.failed_to_update'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    route_path: /access_codes
    ---
    Seam was unable to apply this [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes)'s requested update to the device, so the code on the device does not match its requested state. Seam keeps retrying, and the accompanying \`failed_to_update\` error clears automatically once the update is applied.
  `)

export type AccessCodeFailedToUpdateEvent = z.infer<
  typeof access_code_failed_to_update_event
>

const access_code_external_modification_values = z.object({
  code: z.string().nullable().optional().describe('PIN code.'),
  starts_at: z.string().nullable().optional().describe('Start time.'),
  ends_at: z.string().nullable().optional().describe('End time.'),
})

export const access_code_failed_to_revert_external_modifications_event =
  access_code_event
    .extend({
      event_type: z.literal(
        'access_code.failed_to_revert_external_modifications',
      ),
      modified_from: access_code_external_modification_values
        .optional()
        .describe(
          'Values Seam set for the properties that were changed outside Seam. These are the values that should be on the device.',
        ),
      modified_to: access_code_external_modification_values
        .optional()
        .describe(
          'Values found on the device for the properties that were changed outside Seam.',
        ),
      is_access_code_deleted_externally: z
        .boolean()
        .optional()
        .describe(
          'Indicates whether the access code was removed from the device outside Seam.',
        ),
      is_access_code_deactivated_externally: z
        .boolean()
        .optional()
        .describe(
          'Indicates whether the access code was deactivated outside Seam. The code is still on the device but was disabled or suspended.',
        ),
    })
    .extend(access_code_event_issue_properties).describe(`
    ---
    route_path: /access_codes
    ---
    Seam was unable to revert changes made outside Seam to an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) that does not allow external modifications, so the code on the device does not match its requested state. Seam keeps retrying, and the accompanying \`failed_to_revert_external_modifications\` error clears automatically once the device matches.
  `)

export type AccessCodeFailedToRevertExternalModificationsEvent = z.infer<
  typeof access_code_failed_to_revert_external_modifications_event
>

export const access_code_failed_to_delete_event = access_code_event
  .extend({
    event_type: z.literal('access_code.failed_to_delete'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    route_path: /access_codes
    ---
    Seam was unable to remove an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) from the device in time after it was deleted or its \`ends_at\` passed, so the recipient may still be able to unlock the device. If the lock provider refuses to let Seam delete the access code, Seam stops trying: the access code becomes an [unmanaged access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/migrating-existing-access-codes) with an error explaining why Seam cannot delete it, and you must remove it using the lock provider's app. Otherwise, Seam keeps trying to delete it, and the accompanying \`failed_to_delete\` error clears automatically once the access code is no longer usable on the device.
  `)

export type AccessCodeFailedToDeleteEvent = z.infer<
  typeof access_code_failed_to_delete_event
>

export const access_code_deleted_event = access_code_event.extend({
  event_type: z.literal('access_code.deleted'),
  code: code.nullable(),
  description: z
    .string()
    .optional()
    .describe('Human-readable description of the deletion and its source.'),
}).describe(`
    ---
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was deleted.
  `)

export type AccessCodeDeletedEvent = z.infer<typeof access_code_deleted_event>

/** @deprecated Seam no longer emits this event. */
export const access_code_delay_in_removing_from_device_event = access_code_event
  .extend({
    event_type: z.literal('access_code.delay_in_removing_from_device'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    deprecated: Seam no longer emits this event. Use \`access_code.failed_to_delete\` instead.
    route_path: /access_codes
    ---
    There was an unusually long delay in removing an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) from a device.
  `)

/** @deprecated Seam no longer emits this event. */
export type AccessCodeDelayInRemovingFromDeviceEvent = z.infer<
  typeof access_code_delay_in_removing_from_device_event
>

export const access_code_failed_to_remove_from_device_event = access_code_event
  .extend({
    event_type: z.literal('access_code.failed_to_remove_from_device'),
  })
  .extend(access_code_event_issue_properties).describe(`
    ---
    deprecated: Stops being emitted when legacy access code lifecycle retirement and the new access code lifecycle are both enabled for the workspace. Use \`access_code.failed_to_delete\` instead.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) failed to be removed from a device.
  `)

export type AccessCodeFailedToRemoveFromDeviceEvent = z.infer<
  typeof access_code_failed_to_remove_from_device_event
>

export const access_code_modified_external_to_seam_event =
  access_code_event.extend({
    event_type: z.literal('access_code.modified_external_to_seam'),
  }).describe(`
    ---
    deprecated: Use \`access_code.code_changed\`, \`access_code.time_frame_changed\`, and \`access_code.failed_to_revert_external_modifications\` instead. When a code does not allow external modifications and Seam sets it back in time, no event is emitted.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was modified outside of Seam.
  `)

export type AccessCodeModifiedExternalToSeamEvent = z.infer<
  typeof access_code_modified_external_to_seam_event
>

export const access_code_deleted_external_to_seam_event =
  access_code_event.extend({
    event_type: z.literal('access_code.deleted_external_to_seam'),
  }).describe(`
    ---
    deprecated: Use \`access_code.deleted\` and \`access_code.failed_to_revert_external_modifications\` instead. When a code does not allow external modifications and Seam sets it back in time, no event is emitted.
    route_path: /access_codes
    ---
    An [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was deleted outside of Seam.
  `)

export type AccessCodeDeletedExternalToSeamEvent = z.infer<
  typeof access_code_deleted_external_to_seam_event
>

export const access_code_backup_access_code_pulled_event =
  access_code_event.extend({
    event_type: z.literal('access_code.backup_access_code_pulled'),
    backup_access_code_id: z
      .string()
      .describe('ID of the backup access code that was pulled from the pool.'),
  }).describe(`
    ---
    route_path: /access_codes
    ---
    A [backup access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/backup-access-codes) was pulled from the backup access code pool and set on a device.
  `)

export type AccessCodeBackupAccessCodePulledEvent = z.infer<
  typeof access_code_backup_access_code_pulled_event
>

export const unmanaged_access_code_converted_to_managed_event =
  access_code_event.extend({
    event_type: z.literal('access_code.unmanaged.converted_to_managed'),
  }).describe(`
      ---
      route_path: /access_codes/unmanaged
      ---
      An [unmanaged access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/migrating-existing-access-codes) was converted successfully to a managed access code.
    `)

export type UnmanagedAccessCodeConvertedToManagedEvent = z.infer<
  typeof unmanaged_access_code_converted_to_managed_event
>

export const unmanaged_access_code_failed_to_convert_to_managed_event =
  access_code_event
    .extend({
      event_type: z.literal(
        'access_code.unmanaged.failed_to_convert_to_managed',
      ),
    })
    .extend(access_code_event_issue_properties).describe(`
      ---
      route_path: /access_codes/unmanaged
      ---
      An [unmanaged access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/migrating-existing-access-codes) failed to be converted to a managed access code.
    `)

export type UnmanagedAccessCodeFailedToConvertToManagedEvent = z.infer<
  typeof unmanaged_access_code_failed_to_convert_to_managed_event
>

export const unmanaged_access_code_created_event = access_code_event.extend({
  event_type: z.literal('access_code.unmanaged.created'),
}).describe(`
    ---
    route_path: /access_codes/unmanaged
    ---
    An [unmanaged access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/migrating-existing-access-codes) was created on a device.
  `)

export type UnmanagedAccessCodeCreatedEvent = z.infer<
  typeof unmanaged_access_code_created_event
>

export const unmanaged_access_code_removed_event = access_code_event.extend({
  event_type: z.literal('access_code.unmanaged.removed'),
}).describe(`
    ---
    route_path: /access_codes/unmanaged
    ---
    An [unmanaged access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/migrating-existing-access-codes) was removed from a device.
  `)

export type UnmanagedAccessCodeRemovedEvent = z.infer<
  typeof unmanaged_access_code_removed_event
>

export const access_code_events = [
  access_code_created_event,
  access_code_changed_event,
  access_code_name_changed_event,
  access_code_code_changed_event,
  access_code_time_frame_changed_event,
  access_code_mutations_requested_event,
  access_code_scheduled_on_device_event,
  access_code_set_on_device_event,
  access_code_removed_from_device_event,
  access_code_delay_in_setting_on_device_event,
  access_code_failed_to_set_on_device_event,
  access_code_issued_event,
  access_code_delay_in_issuing_event,
  access_code_failed_to_issue_event,
  access_code_failed_to_update_event,
  access_code_failed_to_revert_external_modifications_event,
  access_code_failed_to_delete_event,
  access_code_deleted_event,
  access_code_delay_in_removing_from_device_event,
  access_code_failed_to_remove_from_device_event,
  access_code_modified_external_to_seam_event,
  access_code_deleted_external_to_seam_event,
  access_code_backup_access_code_pulled_event,
  unmanaged_access_code_converted_to_managed_event,
  unmanaged_access_code_failed_to_convert_to_managed_event,
  unmanaged_access_code_created_event,
  unmanaged_access_code_removed_event,
] as const
