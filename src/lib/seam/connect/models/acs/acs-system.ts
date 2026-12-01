import * as z from 'zod/v3'

import { datetime } from '../datetime.js'

export const acs_system_capability_flags = z.object({})

export const acs_location = z.object({
  time_zone: z
    .string()
    .nullable()
    .describe(
      'Time zone in which the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) is located.',
    ),
})

export const acs_system_external_type = z.enum([
  'pti_site',
  'avigilon_alta_org',
  'salto_ks_site',
  'salto_space_system',
  'brivo_account',
  'hid_credential_manager_organization',
  'visionline_system',
  'assa_abloy_credential_service',
  'latch_building',
  'dormakaba_community_site',
  'dormakaba_ambiance_site',
  'legic_connect_credential_service',
  'assa_abloy_vostio',
  'assa_abloy_vostio_credential_service',
  'hotek_site',
  'kisi_organization',
  'akiles_organization',
  'hikvision_terminal',
])

export type AcsSystemExternalType = z.infer<typeof acs_system_external_type>

const common_acs_system_error = z.object({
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
const warning_code_description =
  'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.'

const seam_bridge_disconnected = common_acs_system_error.extend({
  error_code: z
    .literal('seam_bridge_disconnected')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the Seam API cannot communicate with [Seam Bridge](https://www.seam.co/docs/capability-guides/seam-bridge), for example, if Seam Bridge executable has stopped or if the computer running the Seam Bridge executable is offline.
    This error might also occur if Seam Bridge is connected to the wrong [workspace](https://www.seam.co/docs/core-concepts/workspaces).
    See also [Troubleshooting Your Access Control System](https://www.seam.co/docs/low-level-apis/access-systems/troubleshooting-your-access-control-system#acs_system-errors-seam_bridge_disconnected).
    `)

const bridge_disconnected = common_acs_system_error.extend({
  error_code: z.literal('bridge_disconnected').describe(error_code_description),
  is_bridge_error: z
    .boolean()
    .optional()
    .describe(
      'Indicates whether the error is related to the [Seam Bridge](https://www.seam.co/docs/capability-guides/seam-bridge).',
    ),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the Seam API cannot communicate with [Seam Bridge](https://www.seam.co/docs/capability-guides/seam-bridge), for example, if Seam Bridge executable has stopped or if the computer running the Seam Bridge executable is offline.
    See also [Troubleshooting Your Access Control System](https://www.seam.co/docs/low-level-apis/access-systems/troubleshooting-your-access-control-system#acs_system-errors-seam_bridge_disconnected).
    `)

const visionline_instance_unreachable = common_acs_system_error.extend({
  error_code: z
    .literal('visionline_instance_unreachable')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that [Seam Bridge](https://www.seam.co/docs/capability-guides/seam-bridge) is functioning correctly and the Seam API can communicate with Seam Bridge, but the Seam API cannot connect to the on-premises [Visionline access control system](https://www.seam.co/docs/device-and-system-integration-guides/assa-abloy-visionline-access-control-system).
    For example, the IP address of the on-premises access control system may be set incorrectly within the Seam [workspace](https://www.seam.co/docs/core-concepts/workspaces).
    See also [Troubleshooting Your Access Control System](https://www.seam.co/docs/low-level-apis/access-systems/troubleshooting-your-access-control-system#acs_system-errors-visionline_instance_unreachable).
    `)

const salto_ks_subscription_limit_exceeded = common_acs_system_error.extend({
  error_code: z
    .literal('salto_ks_subscription_limit_exceeded')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the maximum number of users allowed for the site has been reached. This means that new access codes cannot be created. Contact Salto support to increase the user limit.
    `)

const user_license_limit_reached = common_acs_system_error.extend({
  error_code: z
    .literal('user_license_limit_reached')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the access control system has reached the maximum number of users its license allows, so Seam cannot create new users on it and access for new guests is not provisioned. Remove unused users from the access control system or increase its license. The error clears once Seam can create users again.
    `)

const acs_system_disconnected = common_acs_system_error.extend({
  error_code: z
    .literal('acs_system_disconnected')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) has been disconnected. See [Troubleshooting Your Access Control System](https://www.seam.co/docs/low-level-apis/access-systems/troubleshooting-your-access-control-system) to resolve the issue.
    `)

const account_disconnected = common_acs_system_error.extend({
  error_code: z
    .literal('account_disconnected')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the login credentials are invalid. Reconnect the account using a [Connect Webview](https://www.seam.co/docs/core-concepts/connect-webviews) to restore access.
    `)

const salto_ks_certification_expired = common_acs_system_error.extend({
  error_code: z
    .literal('salto_ks_certification_expired')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) has lost its Salto KS certification. Contact [support](mailto:support@seam.co) to regain access.
    `)
const provider_service_unavailable = common_acs_system_error.extend({
  error_code: z
    .literal('provider_service_unavailable')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the access control system provider's service is temporarily unavailable. Seam will automatically retry and reconnect when the service becomes available again.
    `)

const insufficient_permissions = common_acs_system_error.extend({
  error_code: z
    .literal('insufficient_permissions')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that the provider's system backing this [access control system](https://www.seam.co/docs/low-level-apis/access-systems) is not letting Seam act on it, so access cannot be managed until this is resolved. The error message says which of two causes applies. Either Seam's integration user does not have sufficient permissions on the provider's system, or has been suspended there: grant the integration user the required permissions in the provider's system, or reauthorize the connected account in Seam. Or the provider account or site does not have a valid subscription with the provider: set up or renew that subscription with the provider.
    `)

const acs_system_error = z
  .discriminatedUnion('error_code', [
    seam_bridge_disconnected,
    bridge_disconnected,
    visionline_instance_unreachable,
    salto_ks_subscription_limit_exceeded,
    user_license_limit_reached,
    insufficient_permissions,
    acs_system_disconnected,
    account_disconnected,
    salto_ks_certification_expired,
    provider_service_unavailable,
  ])
  .describe(
    'Error associated with the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
  )

const _acs_system_error_map = z.object({
  seam_bridge_disconnected: seam_bridge_disconnected.optional(),
  bridge_disconnected: bridge_disconnected.optional(),
  visionline_instance_unreachable: visionline_instance_unreachable.optional(),
  salto_ks_subscription_limit_exceeded:
    salto_ks_subscription_limit_exceeded.optional(),
  user_license_limit_reached: user_license_limit_reached.optional(),
  insufficient_permissions: insufficient_permissions.optional(),
  acs_system_disconnected: acs_system_disconnected.optional(),
  account_disconnected: account_disconnected.optional(),
  salto_ks_certification_expired: salto_ks_certification_expired.optional(),
  provider_service_unavailable: provider_service_unavailable.optional(),
})

export type AcsSystemErrorMap = z.infer<typeof _acs_system_error_map>

const common_acs_system_warning = z.object({
  created_at: datetime.describe(
    'Date and time at which Seam created the warning.',
  ),
  message: z
    .string()
    .describe(
      'Detailed description of the warning. Provides insights into the issue and potentially how to rectify it.',
    ),
})

const salto_ks_subscription_limit_almost_reached = common_acs_system_warning
  .extend({
    warning_code: z
      .literal('salto_ks_subscription_limit_almost_reached')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that the Salto KS site has exceeded 80% of the maximum number of allowed users. Increase your subscription limit or delete some users from your site to rectify the issue.',
  )

const salto_ks_custom_pins_not_supported = common_acs_system_warning
  .extend({
    warning_code: z
      .literal('salto_ks_custom_pins_not_supported')
      .describe(warning_code_description),
  })
  .describe(
    "Indicates that the Salto KS site does not accept custom PIN codes, either because its Salto subscription does not include the Custom PIN feature or because Custom PIN is turned off in the site's settings. Salto KS generates every PIN on the site, so a PIN code requested on an access grant or reservation is replaced with a Salto-generated one. The message says which of the two applies.",
  )

const time_zone_does_not_match_location = common_acs_system_warning
  .extend({
    warning_code: z
      .literal('time_zone_does_not_match_location')
      .describe(warning_code_description),
    misconfigured_acs_entrance_ids: z
      .array(z.string().uuid())
      .optional()
      .describe(
        `
    ---
    deprecated: this field is deprecated.
    end_of_life: "2026-11-09"
    ---
    `,
      ),
  })
  .describe(
    'Indicates the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) time zone could not be determined because the reported physical location does not match the time zone configured on the physical [ACS entrances](https://www.seam.co/docs/low-level-apis/access-systems/retrieving-entrance-details).',
  )

const setup_required = common_acs_system_warning
  .extend({
    warning_code: z
      .literal('setup_required')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that the access control system requires additional setup before it can be fully operational. Follow the instructions in the warning message to complete the setup.',
  )

const unknown_issue_with_acs_system = common_acs_system_warning.extend({
  warning_code: z
    .literal('unknown_issue_with_acs_system')
    .describe(warning_code_description),
}).describe(`
    ---
    resource_type: acs_system
    ---
    Indicates that Seam encountered an unexpected error while syncing this [access control system](https://www.seam.co/docs/low-level-apis/access-systems), so its users, credentials, and access groups may be out of date. Seam retries on every sync cycle and clears this warning once a sync succeeds; if it persists, contact [support](mailto:support@seam.co).
    `)

const acs_system_warning = z
  .discriminatedUnion('warning_code', [
    salto_ks_subscription_limit_almost_reached,
    salto_ks_custom_pins_not_supported,
    time_zone_does_not_match_location,
    setup_required,
    unknown_issue_with_acs_system,
  ])
  .describe(
    'Warning associated with the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
  )

const _acs_system_warning_map = z.object({
  salto_ks_subscription_limit_almost_reached:
    salto_ks_subscription_limit_almost_reached.optional(),
  salto_ks_custom_pins_not_supported:
    salto_ks_custom_pins_not_supported.optional(),
  time_zone_does_not_match_location:
    time_zone_does_not_match_location.optional(),
  setup_required: setup_required.optional(),
  unknown_issue_with_acs_system: unknown_issue_with_acs_system.optional(),
})

export type AcsSystemWarningMap = z.infer<typeof _acs_system_warning_map>

export const acs_system = z
  .object({
    default_credential_manager_acs_system_id: z
      .string()
      .uuid()
      .nullable()
      .optional()
      .describe(
        'ID of the default credential manager `acs_system` for this [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    acs_system_id: z
      .string()
      .uuid()
      .describe(
        'ID of the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    acs_user_count: z
      .number()
      .optional()
      .describe(
        'Number of users in the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    acs_access_group_count: z
      .number()
      .optional()
      .describe(
        'Number of access groups in the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    external_type: acs_system_external_type
      .describe(
        'Brand-specific terminology for the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) type.',
      )
      .optional(),
    external_type_display_name: z
      .string()
      .describe(
        'Display name that corresponds to the brand-specific terminology for the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) type.',
      )
      .optional(),
    is_credential_manager: z
      .boolean()
      .describe('Indicates whether the `acs_system` is a credential manager.'),
    visionline_metadata: z
      .object({
        mobile_access_uuid: z
          .string()
          .optional()
          .describe(
            'Keyset loaded into a reader. Mobile keys and reader administration tools securely authenticate only with readers programmed with a matching keyset.',
          ),
        system_id: z
          .string()
          .optional()
          .describe(
            'Unique ID assigned by the ASSA ABLOY licensing team that identifies each hotel in your credential manager.',
          ),
        lan_address: z
          .string()
          .optional()
          .describe(
            'IP address or hostname of the main Visionline server relative to [Seam Bridge](https://www.seam.co/docs/capability-guides/seam-bridge) on the local network.',
          ),
      })
      .partial()
      .optional()
      .describe(
        'Visionline-specific metadata for the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    system_type: acs_system_external_type
      .describe(
        `
      ---
      deprecated: Use \`external_type\`.
      end_of_life: "2026-11-09"
      ---
      `,
      )
      .optional(),
    system_type_display_name: z.string().optional().describe(`
      ---
      deprecated: Use \`external_type_display_name\`.
      end_of_life: "2026-11-09"
      ---
      `),
    location: acs_location.describe(
      'Location information for the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
    ),
    name: z
      .string()
      .describe(
        'Name of the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    created_at: datetime.describe(
      'Date and time at which the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) was created.',
    ),
    workspace_id: z
      .string()
      .uuid()
      .describe(
        'ID of the workspace that contains the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    connected_account_ids: z.array(z.string().uuid()).describe(`
      ---
      deprecated: Use \`connected_account_id\`.
      end_of_life: "2026-11-09"
      ---
      IDs of the [connected accounts](https://www.seam.co/docs/core-concepts/connected-accounts) associated with the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).
      `),
    connected_account_id: z
      .string()
      .uuid()
      .describe(
        'ID of the connected account associated with the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    image_url: z
      .string()
      .describe(
        'URL for the image that represents the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    image_alt_text: z
      .string()
      .describe(
        'Alternative text for the [access control system](https://www.seam.co/docs/low-level-apis/access-systems) image.',
      ),
    errors: z
      .array(acs_system_error)
      .describe(
        'Errors associated with the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
    warnings: z
      .array(acs_system_warning)
      .describe(
        'Warnings associated with the [access control system](https://www.seam.co/docs/low-level-apis/access-systems).',
      ),
  })
  .merge(acs_system_capability_flags).describe(`
    ---
    route_path: /acs/systems
    ---
    Represents an [access control system](https://www.seam.co/docs/low-level-apis/access-systems).

    Within an \`acs_system\`, create [\`acs_user\`s](https://www.seam.co/docs/api/acs/users/object) and [\`acs_credential\`s](https://www.seam.co/docs/api/acs/credentials/object) to grant access to the \`acs_user\`s.

    For details about the resources associated with an access control system, see the [access control systems namespace](https://www.seam.co/docs/api/acs/object).
  `)

export type AcsSystem = z.output<typeof acs_system>
