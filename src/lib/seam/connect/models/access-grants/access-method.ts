import * as z from 'zod/v3'

import { datetime } from '../datetime.js'

const common_access_method_warning = z.object({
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

const being_deleted = common_access_method_warning
  .extend({
    warning_code: z.literal('being_deleted').describe(warning_code_description),
  })
  .describe(
    'Indicates that the [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant) is being deleted.',
  )

const updating_access_times_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('updating_access_times')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that the access times for this [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant) are being updated.',
  )

const pulled_backup_access_code_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('pulled_backup_access_code')
      .describe(warning_code_description),
    original_access_method_id: z
      .string()
      .uuid()
      .optional()
      .describe(
        'ID of the original access method from which this backup access method was split, if applicable.',
      ),
  })
  .describe(
    'Indicates that all attempts to create an access code on this device before the start time failed and a backup access code was used to ensure access was provided in time.',
  )

const delay_in_issuing_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('delay_in_issuing')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that Seam has not yet issued this [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant), even though its access grant is about to begin, so access may not be ready when the recipient arrives. Seam is still attempting to issue it, and this warning clears automatically once issuance succeeds.',
  )

const user_identity_missing_email_address_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('user_identity_missing_email_address')
      .describe(warning_code_description),
  })
  .describe(
    "Indicates that the access system delivers this mobile key through an app invitation sent to the recipient's email address, but the [user identity](https://www.seam.co/docs/capability-guides/mobile-access/managing-mobile-app-user-accounts-with-user-identities) for this [access grant](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant) has no email address, so the mobile key cannot be delivered. Set an email address on the user identity when you create the access grant.",
  )

const user_identity_missing_phone_number_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('user_identity_missing_phone_number')
      .describe(warning_code_description),
  })
  .describe(
    "Indicates that the access system delivers this mobile key to the recipient's phone number, but the [user identity](https://www.seam.co/docs/capability-guides/mobile-access/managing-mobile-app-user-accounts-with-user-identities) for this [access grant](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant) has no phone number, so the mobile key cannot be delivered. Set a phone number on the user identity when you create the access grant.",
  )

const requested_code_unavailable_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('requested_code_unavailable')
      .describe(warning_code_description),
    original_code: z
      .string()
      .describe('The originally requested PIN code that could not be used.'),
    new_code: z.string().describe('The PIN code that was assigned instead.'),
  })
  .describe(
    "Indicates that the access system could not use the PIN code requested for this [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant), for example because it did not meet the access system's PIN rules, so the access system assigned a different code. Give the recipient the assigned code.",
  )

const schedule_rounded_up_warning = common_access_method_warning
  .extend({
    warning_code: z
      .literal('schedule_rounded_up')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that the access system can only end card access on fixed time marks, so access was extended past `ends_at` to the next mark. The message states when access actually ends.',
  )

const access_method_warning = z
  .discriminatedUnion('warning_code', [
    being_deleted,
    updating_access_times_warning,
    pulled_backup_access_code_warning,
    delay_in_issuing_warning,
    user_identity_missing_email_address_warning,
    user_identity_missing_phone_number_warning,
    requested_code_unavailable_warning,
    schedule_rounded_up_warning,
  ])
  .describe(
    'Warning associated with the [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant).',
  )

const _access_method_warning_map = z.object({
  being_deleted: being_deleted.optional(),
  updating_access_times: updating_access_times_warning.optional(),
  pulled_backup_access_code: pulled_backup_access_code_warning.optional(),
  delay_in_issuing: delay_in_issuing_warning.optional(),
  user_identity_missing_email_address:
    user_identity_missing_email_address_warning.optional(),
  user_identity_missing_phone_number:
    user_identity_missing_phone_number_warning.optional(),
  requested_code_unavailable: requested_code_unavailable_warning.optional(),
  schedule_rounded_up: schedule_rounded_up_warning.optional(),
})

export type AccessMethodWarningMap = z.infer<typeof _access_method_warning_map>

const common_access_method_error = z.object({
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

const failed_to_issue_error = common_access_method_error.extend({
  error_code: z.literal('failed_to_issue').describe(error_code_description),
}).describe(`
    ---
    resource_type: access_method
    ---
    Indicates that Seam was unable to issue this [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant) before its access grant started, so the recipient may be unable to access the space. This usually points to a problem that needs attention, such as an offline or disconnected device. Seam keeps retrying, and this error clears automatically if the access method is eventually issued.
  `)

const access_not_provisioned_error = common_access_method_error.extend({
  error_code: z
    .literal('access_not_provisioned')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: access_method
    ---
    Indicates that the access system rejected the access or the credential that Seam tried to set up for this access method, so the access method cannot open the affected entrances, even after it is issued. For example, a hotel room may already be reserved or checked in for another guest, or the user may already hold as many credentials of this kind as the access system allows. The message contains the reason that the access system gave. Seam keeps retrying, and this error clears automatically once the access system accepts the access or the credential.
  `)

const failed_to_delete_error = common_access_method_error.extend({
  error_code: z.literal('failed_to_delete').describe(error_code_description),
}).describe(`
    ---
    resource_type: access_method
    ---
    Indicates that Seam has not removed this [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant) from every device and access system in time after its access grant ended or the access method was deleted, so the recipient may still have access. This usually points to an offline or disconnected device. Seam keeps trying to remove it, and this error clears automatically once the access method is removed.
  `)

const access_method_error = z
  .discriminatedUnion('error_code', [
    failed_to_issue_error,
    access_not_provisioned_error,
    failed_to_delete_error,
  ])
  .describe(
    'Error associated with the [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant).',
  )

const _access_method_error_map = z.object({
  failed_to_issue: failed_to_issue_error.optional(),
  access_not_provisioned: access_not_provisioned_error.optional(),
  failed_to_delete: failed_to_delete_error.optional(),
})

export type AccessMethodErrorMap = z.infer<typeof _access_method_error_map>

const common_pending_mutation = z.object({
  created_at: datetime.describe(
    'Date and time at which the mutation was created.',
  ),
  message: z.string().describe('Detailed description of the mutation.'),
})

const provisioning_access_mutation = common_pending_mutation
  .extend({
    mutation_code: z
      .literal('provisioning_access')
      .describe(
        'Mutation code to indicate that Seam is in the process of provisioning access for this access method on new devices.',
      ),
    from: z
      .object({
        device_ids: z
          .array(z.string().uuid())
          .describe('Previous device IDs where access was provisioned.'),
      })
      .describe('Previous device configuration.'),
    to: z
      .object({
        device_ids: z
          .array(z.string().uuid())
          .describe('New device IDs where access is being provisioned.'),
      })
      .describe('New device configuration.'),
  })
  .describe(
    'Seam is in the process of provisioning access for this access method on new devices.',
  )

const revoking_access_mutation = common_pending_mutation
  .extend({
    mutation_code: z
      .literal('revoking_access')
      .describe(
        'Mutation code to indicate that Seam is in the process of revoking access for this access method from devices.',
      ),
    from: z
      .object({
        device_ids: z
          .array(z.string().uuid())
          .describe('Previous device IDs where access existed.'),
      })
      .describe('Previous device configuration.'),
    to: z
      .object({
        device_ids: z
          .array(z.string().uuid())
          .describe('New device IDs where access should remain.'),
      })
      .describe('New device configuration.'),
  })
  .describe(
    'Seam is in the process of revoking access for this access method from devices.',
  )

const updating_access_times_mutation = common_pending_mutation
  .extend({
    mutation_code: z
      .literal('updating_access_times')
      .describe(
        'Mutation code to indicate that Seam is in the process of updating the access times for this access method.',
      ),
    from: z
      .object({
        starts_at: datetime
          .nullable()
          .describe('Previous start time for access.'),
        ends_at: datetime.nullable().describe('Previous end time for access.'),
      })
      .describe('Previous access time configuration.'),
    to: z
      .object({
        starts_at: datetime.nullable().describe('New start time for access.'),
        ends_at: datetime.nullable().describe('New end time for access.'),
      })
      .describe('New access time configuration.'),
  })
  .describe(
    'Seam is in the process of updating the access times for this access method.',
  )

const notifying_connector_mutation = common_pending_mutation
  .extend({
    mutation_code: z
      .literal('notifying_connector')
      .describe(
        "Mutation code to indicate that Seam is in the process of notifying the connector about this access method's issuance.",
      ),
    provider_data: z
      .record(z.any())
      .describe('Provider-specific data needed to notify the connector.'),
  })
  .describe(
    "Seam is in the process of notifying the connector about this access method's issuance.",
  )

const waiting_for_access_on_acs_system_mutation = common_pending_mutation
  .extend({
    mutation_code: z
      .literal('waiting_for_access_on_acs_system')
      .describe(
        'Mutation code to indicate that the access system has not yet received all the access this card needs, so the card is not ready to be encoded.',
      ),
  })
  .describe(
    'The access system has not yet received all the access this card needs. A card encoded now would carry only the access the system already has, so wait until this clears before encoding.',
  )

export const access_method_pending_mutations = z.discriminatedUnion(
  'mutation_code',
  [
    provisioning_access_mutation,
    revoking_access_mutation,
    updating_access_times_mutation,
    waiting_for_access_on_acs_system_mutation,
  ],
)

export type AccessMethodPendingMutation = z.infer<
  typeof access_method_pending_mutations
>

const _access_method_pending_mutations_map = z.object({
  provisioning_access: provisioning_access_mutation.optional().nullable(),
  revoking_access: revoking_access_mutation.optional().nullable(),
  updating_access_times: updating_access_times_mutation.optional().nullable(),
  notifying_connector: notifying_connector_mutation.optional().nullable(),
  waiting_for_access_on_acs_system: waiting_for_access_on_acs_system_mutation
    .optional()
    .nullable(),
})

export type AccessMethodPendingMutationsMap = z.infer<
  typeof _access_method_pending_mutations_map
>

export const access_method = z.object({
  workspace_id: z
    .string()
    .uuid()
    .describe('ID of the Seam workspace associated with the access method.'),
  access_method_id: z.string().uuid().describe('ID of the access method.'),
  display_name: z.string().describe('Display name of the access method.'),
  mode: z
    .enum(['code', 'card', 'mobile_key', 'cloud_key', 'qr_code'])
    .describe(
      'Access method mode. Supported values: `code`, `card`, `mobile_key`, `cloud_key`, `qr_code`.',
    ),
  created_at: datetime.describe(
    'Date and time at which the access method was created.',
  ),
  issued_at: datetime
    .nullable()
    .describe('Date and time at which the access method was issued.'),
  is_issued: z
    .boolean()
    .describe('Indicates whether the access method has been issued.'),
  display_status: z
    .string()
    .describe(
      'Human-readable sentence describing where the access method sits in its relationship with the device or access system, for example `Ready for encoding`. For display only. The wording is not stable and is not an enumeration — it may change at any time, so never compare against or branch on it. To make decisions, read `is_issued`, `errors`, and `pending_mutations`.',
    ),
  instant_key_url: z
    .string()
    .url()
    .optional()
    .describe('URL of the Instant Key for mobile key access methods.'),
  client_session_token: z
    .string()
    .optional()
    .describe('Token of the client session associated with the access method.'),
  is_encoding_required: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether encoding with an card encoder is required to issue or reissue the plastic card associated with the access method.',
    ),
  is_ready_for_encoding: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the access method is ready to be encoded. This is true when the card has not yet been issued and the access system has received all the access the card needs. While it is false, `pending_mutations` contains `waiting_for_access_on_acs_system`.',
    ),
  is_assignment_required: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether an existing card credential must be assigned to this access method before it can be issued. Only applies to card-mode access methods on systems that support credential assignment.',
    ),
  is_ready_for_assignment: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the access method is ready for card assignment. This is true when the access method is in card mode, has not yet been issued, and the system supports credential assignment.',
    ),
  code: z
    .string()
    .nullable()
    .optional()
    .describe(
      'The PIN code for code access methods. Can be null until the access method is first issued. The PIN can change after that, for example when the access method is reissued on a new device, and the `access_method.reissued` event carries the new PIN.',
    ),
  warnings: z
    .array(access_method_warning)
    .describe(
      'Warnings associated with the [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant).',
    ),
  errors: z
    .array(access_method_error)
    .describe(
      'Errors associated with the [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant).',
    ),
  pending_mutations: z
    .array(access_method_pending_mutations)
    .describe(
      'Pending mutations for the [access method](https://www.seam.co/docs/use-cases/granting-access/creating-an-access-grant). Indicates operations that are in progress.',
    ),
  customization_profile_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the customization profile associated with the access method.',
    ),
}).describe(`
  ---
  draft: Early access.
  route_path: /access_methods
  ---
  Represents an access method for an Access Grant. Access methods describe the modes of access, such as PIN codes, plastic cards, and mobile keys. For a mobile key, the access method also stores the URL for the associated Instant Key.
  `)

export type AccessMethod = z.infer<typeof access_method>

export const unmanaged_access_method = access_method
  .omit({
    instant_key_url: true,
    client_session_token: true,
    customization_profile_id: true,
  })
  .extend({
    code: z
      .string()
      .nullable()
      .optional()
      .describe('The actual PIN code for code access methods.'),
  }).describe(`
  ---
  draft: Early access.
  route_path: /access_methods/unmanaged
  ---
  Represents an unmanaged access method. Unmanaged access methods do not have client sessions, instant keys, customization profiles, or keys.
  `)

export type UnmanagedAccessMethod = z.infer<typeof unmanaged_access_method>
