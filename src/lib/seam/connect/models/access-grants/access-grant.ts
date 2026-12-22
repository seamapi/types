import * as z from 'zod/v3'

import { datetime } from '../datetime.js'
import { access_grant_pending_mutations } from './pending-mutations.js'
import { requested_access_method } from './requested-access-method.js'

const common_access_grant_error = z.object({
  created_at: datetime.describe(
    'Date and time at which Seam created the error.',
  ),
  message: z
    .string()
    .describe(
      'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
    ),
})

const error_code_description =
  'Unique identifier of the type of error. Enables quick recognition and categorization of the issue.'

const cannot_create_requested_access_methods_error =
  common_access_grant_error.extend({
    error_code: z
      .literal('cannot_create_requested_access_methods')
      .describe(error_code_description),
    missing_device_ids: z
      .array(z.string().uuid())
      .optional()
      .describe(
        'IDs of the devices that did not receive an access code at grant creation. Use these to identify which specific devices failed when the message reports a partial failure.',
      ),
  }).describe(`
    ---
    resource_type: access_grant
    ---
    Indicates that Seam could not create one or more of the requested access methods for the access grant.
    `)

const access_not_provisioned_error = common_access_grant_error.extend({
  error_code: z
    .literal('access_not_provisioned')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_grant
    ---
    Indicates that the access system rejected the access that Seam tried to set up for this access grant, so its credentials cannot open the affected entrances. For example, a hotel room may already be reserved or checked in for another guest. The message contains the reason that the access system gave. Seam keeps retrying, and this error clears automatically once the access system accepts the access.
    `)

const common_access_grant_warning = z.object({
  created_at: datetime.describe(
    'Date and time at which Seam created the warning.',
  ),
  message: z
    .string()
    .describe(
      'Detailed description of the warning. Provides insights into the issue and potentially how to rectify it.',
    ),
})

const warning_code_description =
  'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.'

const access_grant_error = z.discriminatedUnion('error_code', [
  cannot_create_requested_access_methods_error,
  access_not_provisioned_error,
])

export type AccessGrantError = z.infer<typeof access_grant_error>

export const _access_grant_error_map = z.object({
  cannot_create_requested_access_methods:
    cannot_create_requested_access_methods_error.optional(),
  access_not_provisioned: access_not_provisioned_error.optional(),
})

export type AccessGrantErrorMap = z.infer<typeof _access_grant_error_map>

const being_deleted = common_access_grant_warning
  .extend({
    warning_code: z.literal('being_deleted').describe(warning_code_description),
  })
  .describe(
    'Indicates that the [access grant](https://www.seam.co/docs/use-cases/granting-access) is being deleted.',
  )

const underprovisioned_access = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('underprovisioned_access')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that the access grant should have access to more locations than it currently does. Access methods are being created for the missing locations.',
  )

export const access_code_revocation_failure_code = z
  .enum(['offline_access_code_not_revocable'])
  .describe('Reason the access code could not be revoked.')

export type AccessCodeRevocationFailureCode = z.infer<
  typeof access_code_revocation_failure_code
>

const overprovisioned_failed_device = z.object({
  device_id: z
    .string()
    .uuid()
    .describe('Device whose access code could not be revoked.'),
  error_code: access_code_revocation_failure_code,
  message: z
    .string()
    .describe('Human-readable description of why revocation failed.'),
})

export type AccessGrantOverprovisionedFailedDevice = z.infer<
  typeof overprovisioned_failed_device
>

const overprovisioned_access = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('overprovisioned_access')
      .describe(warning_code_description),
    failed_devices: z
      .array(overprovisioned_failed_device)
      .optional()
      .describe(
        'Devices whose access codes could not be revoked during reconciliation. Present when the provider does not support revoking an offline access code (e.g. Dormakaba oracode with exhausted override budget).',
      ),
  })
  .describe(
    'Indicates that the access grant has access to locations it should not have. Access methods are being removed from the extra locations.',
  )

const updating_access_times = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('updating_access_times')
      .describe(warning_code_description),
    access_method_ids: z
      .array(z.string().uuid())
      .describe('IDs of the access methods being updated.'),
  })
  .describe(
    'Indicates that the access times for this [access grant](https://www.seam.co/docs/use-cases/granting-access) are being updated.',
  )

const requested_code_unavailable = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('requested_code_unavailable')
      .describe(warning_code_description),
    device_id: z
      .string()
      .uuid()
      .optional()
      .describe(
        'ID of the device where the requested code was unavailable. Present when the code was set directly on a device.',
      ),
    access_method_id: z
      .string()
      .uuid()
      .optional()
      .describe(
        'ID of the access method whose requested code was unavailable. Present when an access system, such as Salto KS, assigned a different code.',
      ),
    original_code: z
      .string()
      .describe('The originally requested PIN code that was unavailable.'),
    new_code: z
      .string()
      .describe('The new PIN code that was assigned instead.'),
  })
  .describe(
    'Indicates that the requested PIN code could not be used, so a different code was assigned. For example, the code was already in use on a device, or the access system rejected it because it did not meet its PIN rules.',
  )

const device_does_not_support_access_codes = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('device_does_not_support_access_codes')
      .describe(warning_code_description),
    device_id: z
      .string()
      .uuid()
      .describe('ID of the device that does not support access codes.'),
  })
  .describe(
    'Indicates that a device in the access grant does not support access codes and was excluded from code materialization.',
  )

const device_time_constraints_violated_reason = z.enum([
  'duration_exceeds_max',
  'times_do_not_match_slots',
  'ongoing_not_supported',
])

const device_time_constraints_violated = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('device_time_constraints_violated')
      .describe(warning_code_description),
    device_id: z
      .string()
      .uuid()
      .describe(
        'ID of the device whose time constraints the access grant violates.',
      ),
    reason: device_time_constraints_violated_reason.describe(
      "Specific reason why the grant's times are not programmable on the device.",
    ),
  })
  .describe(
    "Indicates that a device in the access grant cannot program an access code for the grant's time range because of device-specific time constraints.",
  )

const access_revoked = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('access_revoked')
      .describe(warning_code_description),
    access_method_id: z
      .string()
      .uuid()
      .describe('ID of the access method whose access was revoked.'),
  })
  .describe(
    "Indicates that one of this access grant's access methods no longer grants access because of a change outside Seam, for example its card was encoded again for another credential. Seam does not replace the access method; issue a new one if the user still needs it.",
  )

const mobile_key_withheld = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('mobile_key_withheld')
      .describe(warning_code_description),
  })
  .describe(
    "Indicates that Seam did not issue the mobile key requested for this access grant, because the user's email address or phone number belongs to other user identities and Seam cannot tell which person's app should receive it. The other requested access methods were issued.",
  )

const credential_capacity_reached = common_access_grant_warning
  .extend({
    warning_code: z
      .literal('credential_capacity_reached')
      .describe(warning_code_description),
    access_method_id: z
      .string()
      .uuid()
      .describe('ID of the access method that Seam cannot issue.'),
  })
  .describe(
    "Indicates that Seam cannot issue one of this access grant's access methods because the user already holds as many credentials of that kind as the access system allows, and Seam cannot safely replace the existing one. The access method carries an `access_not_provisioned` error with the reason. The other access methods are not affected. This warning clears automatically once the access method is issued.",
  )

const access_grant_warning = z
  .discriminatedUnion('warning_code', [
    being_deleted,
    underprovisioned_access,
    overprovisioned_access,
    updating_access_times,
    requested_code_unavailable,
    device_does_not_support_access_codes,
    device_time_constraints_violated,
    access_revoked,
    mobile_key_withheld,
    credential_capacity_reached,
  ])
  .describe(
    'Warning associated with the [access grant](https://www.seam.co/docs/use-cases/granting-access).',
  )

const _access_grant_warning_map = z.object({
  being_deleted: being_deleted.optional(),
  underprovisioned_access: underprovisioned_access.optional(),
  overprovisioned_access: overprovisioned_access.optional(),
  updating_access_times: updating_access_times.optional(),
  requested_code_unavailable_by_device: z
    .record(z.string().uuid(), requested_code_unavailable)
    .optional(),
  requested_code_unavailable_by_access_method: z
    .record(z.string().uuid(), requested_code_unavailable)
    .optional(),
  device_does_not_support_access_codes: z
    .record(z.string().uuid(), device_does_not_support_access_codes)
    .optional(),
  device_time_constraints_violated: z
    .record(z.string().uuid(), device_time_constraints_violated)
    .optional(),
  access_revoked_by_access_method: z
    .record(z.string().uuid(), access_revoked)
    .optional(),
  mobile_key_withheld: mobile_key_withheld.optional(),
  credential_capacity_reached_by_access_method: z
    .record(z.string().uuid(), credential_capacity_reached)
    .optional(),
})

export type AccessGrantWarningMap = z.infer<typeof _access_grant_warning_map>

export const access_grant = z.object({
  workspace_id: z
    .string()
    .uuid()
    .describe('ID of the Seam workspace associated with the Access Grant.'),
  access_grant_id: z.string().uuid().describe('ID of the Access Grant.'),
  access_grant_key: z
    .string()
    .optional()
    .describe('Unique key for the access grant within the workspace.'),
  reservation_key: z
    .string()
    .optional()
    .describe('Reservation key for the access grant.'),
  user_identity_id: z
    .string()
    .uuid()
    .describe('ID of user identity to which the Access Grant gives access.'),
  location_ids: z.array(z.string().uuid()).describe(`
    ---
    deprecated: Use \`space_ids\`.
    end_of_life: "2026-11-09"
    ---
  `),
  space_ids: z
    .array(z.string().uuid())
    .describe('IDs of the spaces to which the Access Grant gives access.'),
  requested_access_methods: z
    .array(requested_access_method)
    .describe('Access methods that the user requested for the Access Grant.'),
  access_method_ids: z
    .array(z.string().uuid())
    .describe('IDs of the access methods created for the Access Grant.'),
  client_session_token: z
    .string()
    .optional()
    .describe(
      'Client Session Token. Only returned if the Access Grant has a mobile_key access method.',
    ),
  name: z
    .string()
    .nullable()
    .describe(
      'Name of the Access Grant. If not provided, the display name will be computed.',
    ),
  display_name: z.string().describe('Display name of the Access Grant.'),
  instant_key_url: z
    .string()
    .url()
    .optional()
    .describe(
      'Instant Key URL. Only returned if the Access Grant has a single mobile_key access_method. ',
    ),
  created_at: datetime.describe(
    'Date and time at which the Access Grant was created.',
  ),
  starts_at: datetime.describe(
    'Date and time at which the Access Grant starts.',
  ),
  ends_at: datetime
    .nullable()
    .describe('Date and time at which the Access Grant ends.'),
  display_status: z
    .string()
    .describe(
      "Human-readable sentence answering whether the user can currently get in, for example `Active`, `Awaiting issuance`, or `Upcoming`. For display only. The wording is not stable and is not an enumeration — it may change at any time, so never compare against or branch on it. To make decisions, read `starts_at`, `ends_at`, `errors`, and the access methods' own fields.",
    ),
  warnings: z
    .array(access_grant_warning)
    .describe(
      'Warnings associated with the [access grant](https://www.seam.co/docs/use-cases/granting-access).',
    ),
  errors: z
    .array(access_grant_error)
    .describe(
      'Errors associated with the [access grant](https://www.seam.co/docs/use-cases/granting-access).',
    ),
  customization_profile_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the customization profile associated with the Access Grant.',
    ),
  pending_mutations: z
    .array(access_grant_pending_mutations)
    .describe(
      'List of pending mutations for the access grant. This shows updates that are in progress.',
    ),
}).describe(`
  ---
  draft: Early access.
  route_path: /access_grants
  ---
  Represents an Access Grant. Access Grants enable you to grant a user identity access to spaces, entrances, and devices through one or more access methods, such as mobile keys, plastic cards, and PIN codes. You can create an Access Grant for an existing user identity, or you can create a new user identity *while* creating the new Access Grant.
  `)

export type AccessGrant = z.infer<typeof access_grant>

export const unmanaged_access_grant = access_grant
  .omit({
    client_session_token: true,
    instant_key_url: true,
    customization_profile_id: true,
    access_grant_key: true,
    user_identity_id: true,
    display_status: true,
  })
  .extend({
    user_identity_id: access_grant.shape.user_identity_id.optional(),
  }).describe(`
  ---
  draft: Early access.
  route_path: /access_grants/unmanaged
  ---
  Represents an unmanaged Access Grant. Unmanaged Access Grants do not have client sessions, instant keys, customization profiles, or keys.
  `)

export type UnmanagedAccessGrant = z.infer<typeof unmanaged_access_grant>
