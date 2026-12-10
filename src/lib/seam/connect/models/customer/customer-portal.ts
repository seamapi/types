import * as z from 'zod/v3'

import { ui_locale } from '../ui-locale.js'
import { access_grant_key_aliases } from './access-grant-resources.js'
import { location_key_aliases } from './location-resources.js'

const base_feature = z.object({
  exclude: z
    .boolean()
    .default(false)
    .describe('Whether to exclude this feature from the portal.'),
})

const base_connect_feature = base_feature.extend({
  accepted_providers: z.array(z.string()).optional().describe(`
      ---
      deprecated: Will be removed. Use \`provider_category\` to choose which providers the Connect Webview shows.
      ---
      List of provider keys to allow for the connect feature. These providers will be shown when the customer tries to connect an account.
    `),
  excluded_providers: z.array(z.string()).optional().describe(`
      ---
      deprecated: Will be removed. Use \`provider_category\` to choose which providers the Connect Webview shows.
      ---
      List of provider keys to exclude from the connect feature. These providers will not be shown when the customer tries to connect an account.
    `),
})
const base_manage_devices_feature = base_feature

const base_manage_feature = base_feature.extend({
  exclude_reservation_management: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can manage reservations for their properties.',
    ),
  exclude_reservation_technical_details: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether to exclude technical details from reservation views.',
    ),
  exclude_staff_management: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can manage staff for their properties.',
    ),
  exclude_device_management: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether to prevent the customer from converting their devices between managed and unmanaged. Managed devices are billed.',
    ),
  exclude_card_scanning: z
    .boolean()
    .default(false)
    .describe(
      "Indicates whether to hide the portal's card scanner, where the customer scans any card on their encoders to see what it holds and which reservation or Access Grant it belongs to. Verifying a reservation's card stays available wherever the customer can encode cards.",
    ),
  events: z
    .object({
      allowed_events: z
        .array(z.string())
        .optional()
        .describe(
          'List of event types to show in the events filter. When set, only these event types will be available. Leave empty to show all events.',
        ),
      default_events: z
        .array(z.string())
        .optional()
        .describe(
          'List of event types that are pre-selected in the events filter when the user first loads the events tab.',
        ),
    })
    .optional()
    .describe('Configuration for event type filtering in the manage feature.'),
  device_management_confirmation: z
    .object({
      title: z
        .string()
        .optional()
        .describe('Custom title for the confirmation modal.'),
      body: z
        .string()
        .optional()
        .describe(
          'Custom body text for the confirmation modal. May include the {count} token, which is replaced with the number of devices that will begin being managed.',
        ),
      confirm_button_label: z
        .string()
        .optional()
        .describe('Custom label for the confirm button.'),
      cancel_button_label: z
        .string()
        .optional()
        .describe('Custom label for the cancel button.'),
    })
    .optional().describe(`
      Custom copy for the confirmation modal shown before unmanaged devices are added to a space and begin being managed (and billed). Only takes effect when the MANAGE_DEVICES_CONFIRMATION_MODAL feature flag is enabled for the workspace. Any omitted string falls back to a localized default.
    `),
})

const base_organize_feature = base_feature

const base_configure_feature = base_feature.extend({
  allow_access_automation_rule_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize the access automation rules for their properties.',
    ),
  allow_climate_automation_rule_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize the climate automation rules for their properties.',
    ),
  allow_sound_automation_rule_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize the sound automation rules for their properties.',
    ),
  allow_sensor_automation_rule_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize the sensor automation rules for their properties.',
    ),
  allow_pool_automation_rule_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize the pool heating automation rules for their properties.',
    ),
  allow_instant_key_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize the Instant Key profile for their properties.',
    ),
  allow_notification_customization: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can customize their notification settings, such as the low-battery alert threshold.',
    ),
  allow_bridge_replacement: z
    .boolean()
    .default(false)
    .describe(
      'Indicates whether the customer can move a connected account to a new Seam Bridge when its current bridge is disconnected.',
    ),
})

const base_features = z.object({
  connect: base_connect_feature
    .default({})
    .describe('Configuration for the connect accounts feature.'),
  manage: base_manage_feature
    .default({})
    .describe('Configuration for the manage feature.'),
  manage_devices: base_manage_devices_feature.default({}).describe(`
      ---
      deprecated: Use \`manage\` instead.
      end_of_life: "2026-11-09"
      ---
      Configuration for the manage devices feature.
    `),
  organize: base_organize_feature
    .default({})
    .describe('Configuration for the organize feature.'),
  configure: base_configure_feature
    .default({})
    .describe('Configuration for the configure feature.'),
})

export const customer_portal_features = z
  .object({
    connect: base_connect_feature
      .partial()
      .describe('Configuration for the connect accounts feature.'),
    manage: base_manage_feature
      .partial()
      .describe('Configuration for the manage feature.'),
    manage_devices: base_manage_devices_feature.partial().describe(`
      ---
      deprecated: Use \`manage\` instead.
      end_of_life: "2026-11-09"
      ---
      Configuration for the manage devices feature.
    `),
    organize: base_organize_feature
      .partial()
      .describe('Configuration for the organize feature.'),
    configure: base_configure_feature
      .partial()
      .describe('Configuration for the configure feature.'),
  })
  .partial()
  .describe('Customer portal features. Settings you omit use the Seam default.')

export const portal_configuration_base = z.object({
  features: base_features.default({}),
  is_embedded: z
    .boolean()
    .default(false)
    .describe('Whether the portal is embedded in another application.'),
  read_only: z
    .boolean()
    .default(false)
    .describe(
      "Whether the portal is read-only. When true, the customer can browse the portal but cannot perform any mutating action; write requests made with the portal's client session are rejected.",
    ),
  landing_page: z
    .object({
      manage: z
        .union([location_key_aliases, access_grant_key_aliases])
        .optional(),
    })
    .optional()
    .describe('Configuration for the landing page when the portal loads.'),
  locale: ui_locale.optional().describe('The locale to use for the portal.'),
  exclude_locale_picker: z
    .boolean()
    .default(false)
    .describe(
      'Whether to exclude the option to select a locale within the portal UI.',
    ),
  customization_profile_id: z
    .string()
    .uuid()
    .optional()
    .describe('The ID of the customization profile to use for the portal.'),
  customer_resources_filters: z
    .array(
      z.object({
        field: z
          .string()
          .regex(/^[a-zA-Z_]\w*$/, {
            message:
              'Field names must start with a letter or underscore and contain only alphanumeric characters and underscores',
          })
          .describe('The custom_metadata field name to filter on.'),
        operation: z
          .literal('=')
          .describe(
            "The comparison operation. Currently only '=' is supported.",
          ),
        value: z
          .union([z.string(), z.boolean()])
          .describe('The value to compare against.'),
      }),
    )
    .optional()
    .describe(
      'Filter configuration for resources based on their custom_metadata. Each filter specifies a field, operation, and value to match against resource custom_metadata.',
    ),
  navigation_mode: z
    .enum(['full', 'restricted'])
    .default('full')
    .describe(
      "Navigation mode for the portal. 'restricted' tells frontend to hide navigation UI, typically used for embedded deep links.",
    ),
  deep_link: z
    .discriminatedUnion('resource_type', [
      z.object({
        resource_type: z.literal('reservation'),
        resource_key: z.string(),
      }),
      z.object({
        resource_type: z.literal('space'),
        resource_key: z.string(),
      }),
      z.object({
        resource_type: z.literal('device'),
        resource_id: z.string(),
      }),
      z.object({
        resource_type: z.literal('acs_entrance'),
        resource_id: z.string(),
      }),
      z.object({
        resource_type: z.literal('card_scan'),
      }),
    ])
    .optional().describe(`
      ---
      undocumented: Internal endpoint for customer portals.
      ---
      Deep link target resource for initial redirect. When set, the portal will navigate directly to the specified resource.
    `),
})

export const portal_configuration = portal_configuration_base
  .extend({
    // TODO: Remove _ prop
    _dev: z.boolean().default(false).describe(`
        ---
        undocumented: Internal developer mode flag.
        ---
        Whether the portal is in developer mode. Only available for Seam employees.
      `),
  })
  .default({
    features: {
      connect: { exclude: false },
      organize: { exclude: false },
      manage: {
        exclude: false,
        exclude_reservation_management: false,
        exclude_reservation_technical_details: false,
        exclude_staff_management: false,
        exclude_device_management: false,
        exclude_card_scanning: false,
      },
      manage_devices: {
        exclude: false,
      },
      configure: {
        exclude: false,
        allow_instant_key_customization: false,
        allow_access_automation_rule_customization: false,
        allow_climate_automation_rule_customization: false,
        allow_sound_automation_rule_customization: false,
        allow_sensor_automation_rule_customization: false,
        allow_pool_automation_rule_customization: false,
        allow_notification_customization: false,
        allow_bridge_replacement: false,
      },
    },
    is_embedded: false,
    read_only: false,
    exclude_locale_picker: false,
    locale: undefined,
    customer_resources_filters: undefined,
  })
  .describe(`Configuration for a customer portal`)

export type PortalConfiguration = z.infer<typeof portal_configuration>

export type CustomerResourcesFilters = Array<{
  field: string
  operation: '='
  value: string | boolean
}>
