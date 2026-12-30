import * as z from 'zod/v3'

import { connected_account_error } from '../connected-accounts/index.js'
import { custom_metadata } from '../custom-metadata.js'
import { datetime } from '../datetime.js'
import { capabilities } from './capabilities-supported.js'
import { capability_properties } from './capability-properties/index.js'
import { device_metadata } from './device-metadata.js'
import { any_device_type } from './device-type.js'
import { phone_specific_properties } from './phone-properties.js'
import { pool_fields, pool_system_fields } from './pool.js'
import { switching_fields } from './switching.js'
import { temperature_controller_fields } from './temperature-controller.js'

export const device_capability_flags = z
  .object({
    can_remotely_unlock: z
      .boolean()
      .describe('Indicates whether the device supports remote unlocking.'),
    can_remotely_lock: z
      .boolean()
      .describe('Indicates whether the device supports remote locking.'),
    can_program_offline_access_codes: z
      .boolean()
      .describe(
        'Indicates whether the device supports programming offline access codes.',
      ),
    can_program_online_access_codes: z
      .boolean()
      .describe(
        'Indicates whether the device supports programming online access codes.',
      ),
    can_hvac_heat: z
      .boolean()
      .describe('Indicates whether the thermostat supports heating.'),
    can_hvac_cool: z
      .boolean()
      .describe('Indicates whether the thermostat supports cooling.'),
    can_hvac_heat_cool: z
      .boolean()
      .describe(
        'Indicates whether the thermostat supports simultaneous heating and cooling.',
      ),
    can_turn_off_hvac: z
      .boolean()
      .describe('Indicates whether the thermostat can be turned off.'),
    can_activate_weekly_program: z
      .boolean()
      .describe(
        'Indicates whether the thermostat can be returned to its weekly program, the schedule that is configured on the device itself, releasing any hold that Seam has set.',
      ),
    can_simulate_removal: z
      .boolean()
      .describe(
        'Indicates whether the device supports simulating removal in a sandbox.',
      ),
    can_simulate_connection: z
      .boolean()
      .describe(
        'Indicates whether the device supports simulating connection in a sandbox.',
      ),
    can_simulate_disconnection: z
      .boolean()
      .describe(
        'Indicates whether the device supports simulating disconnection in a sandbox.',
      ),
    can_unlock_with_code: z
      .boolean()
      .describe(
        'Indicates whether the lock supports unlocking with an access code.',
      ),
    can_run_thermostat_programs: z
      .boolean()
      .describe(
        'Indicates whether the thermostat supports running climate programs.',
      ),
    can_program_thermostat_programs_as_weekday_weekend: z
      .boolean()
      .describe(
        'Indicates whether the thermostat supports weekday/weekend climate programs.',
      ),
    can_program_thermostat_programs_as_different_each_day: z
      .boolean()
      .describe(
        'Indicates whether the thermostat supports different climate programs for each day of the week.',
      ),
    can_program_thermostat_programs_as_same_each_day: z
      .boolean()
      .describe(
        'Indicates whether the thermostat supports a single climate program applied to every day.',
      ),
    can_simulate_hub_connection: z
      .boolean()
      .describe(
        'Indicates whether the hub supports simulating connection in a sandbox.',
      ),
    can_simulate_hub_disconnection: z
      .boolean()
      .describe(
        'Indicates whether the hub supports simulating disconnection in a sandbox.',
      ),
    can_simulate_paid_subscription: z
      .boolean()
      .describe(
        'Indicates whether the device supports simulating a paid subscription in a sandbox.',
      ),
    can_configure_auto_lock: z
      .boolean()
      .describe(
        'Indicates whether the lock supports configuring automatic locking.',
      ),
    can_stream_live_video: z
      .boolean()
      .describe(
        'Indicates whether the camera can stream live video through a camera live view session. `false` while the camera is offline.',
      ),
    can_set_speaker_volume: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports setting its volume.
      `),
    can_mute_speaker: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports muting.
      `),
    can_unmute_speaker: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports unmuting.
      `),
    can_pause_speaker_playback: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports pausing playback.
      `),
    can_resume_speaker_playback: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports resuming playback.
      `),
    can_play_speaker_chime: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports playing a chime.
      `),
    can_play_speaker_favorite: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports listing and playing the favorites saved in the speaker manufacturer's app, such as playlists and radio stations.
      `),
    can_play_speaker_audio_clip: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the speaker supports playing an audio clip from a URL.
      `),
    can_control_temperature: z
      .boolean()
      .describe(
        `Indicates whether the device supports controlling its primary target temperature.`,
      ),
    can_switch_on: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the device supports being switched on.
      `),
    can_switch_off: z.boolean().describe(`
      ---
      undocumented: Unreleased.
      ---
      Indicates whether the device supports being switched off.
      `),
  })
  .partial()

export const battery_status = z.enum(['critical', 'low', 'good', 'full'])
  .describe(`Represents the current status of the battery charge level. Values are \`critical\`, which indicates an extremely low level, suggesting imminent shutdown or an urgent need for charging; \`low\`, which signifies that the battery is under the preferred threshold and should be charged soon; \`good\`, which denotes a satisfactory charge level, adequate for normal use without the immediate need for recharging; and \`full\`, which represents a battery that is fully charged, providing the maximum duration of usage.
          `)

export type BatteryStatus = z.infer<typeof battery_status>

const common_device_error = z.object({
  message: z
    .string()
    .describe(
      'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
    ),
  is_device_error: z
    .literal(true)
    .describe('Indicates that the error is a device error.'),
  created_at: datetime.describe(
    'Date and time at which Seam created the error.',
  ),
})

const error_code_description =
  'Unique identifier of the type of error. Enables quick recognition and categorization of the issue.'

const device_offline = common_device_error
  .extend({
    error_code: z.literal('device_offline').describe(error_code_description),
  })
  .describe(
    `
    ---
    resource_type: device
    deprecated: Use \`device_disconnected\` instead.
    ---
    Indicates that the device is offline.
    `,
  )

const device_removed = common_device_error.extend({
  error_code: z.literal('device_removed').describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    ---
    Indicates that the device has been removed.
    `)

const hub_disconnected = common_device_error.extend({
  error_code: z.literal('hub_disconnected').describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    ---
    Indicates that the hub is disconnected.
    `)

const device_disconnected = common_device_error.extend({
  error_code: z.literal('device_disconnected').describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    ---
    Indicates that the device is disconnected.
    `)

const account_disconnected = common_device_error.extend({
  error_code: z
    .literal('account_disconnected')
    .describe(error_code_description),
  is_connected_account_error: z
    .literal(true)
    .describe(
      'Indicates that the error is a [connected account](https://www.seam.co/docs/api/connected_accounts/object) error.',
    ),
  is_device_error: z
    .literal(false)
    .describe('Indicates that the error is not a device error.'),
}).describe(`
    ---
    resource_type: connected_account
    ---
    Indicates that the account is disconnected.
    `)

const empty_backup_access_code_pool = common_device_error.extend({
  error_code: z
    .literal('empty_backup_access_code_pool')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    variant_group_key: access_codes
    ---
    Indicates that the [backup access code pool](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes/backup-access-codes) is empty.
    `)

const august_lock_not_authorized = common_device_error.extend({
  error_code: z
    .literal('august_lock_not_authorized')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    variant_group_key: locks
    ---
    Indicates that the user is not authorized to use the August lock.
    `)

const low_battery = common_device_error.extend({
  error_code: z.literal('low_battery').describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    variant_group_key: locks
    ---
    Indicates that the lock has about one week, two days, or a critically low amount of battery life remaining. Replace the lock's batteries promptly to avoid losing access.
    `)

const salto_ks_subscription_limit_exceeded = common_device_error.extend({
  error_code: z
    .literal('salto_ks_subscription_limit_exceeded')
    .describe(error_code_description),
  is_connected_account_error: z
    .literal(true)
    .describe(
      'Indicates that the error is a [connected account](https://www.seam.co/docs/api/connected_accounts/object) error.',
    ),
  is_device_error: z
    .literal(false)
    .describe('Indicates that the error is not a device error.'),
}).describe(`
    ---
    resource_type: connected_account
    variant_group_key: locks
    ---
    Indicates that the Salto site user limit has been reached.
    `)

const dormakaba_sites_disconnected = common_device_error.extend({
  error_code: z
    .literal('dormakaba_sites_disconnected')
    .describe(error_code_description),
  is_connected_account_error: z
    .literal(true)
    .describe(
      'Indicates that the error is a [connected account](https://www.seam.co/docs/api/connected_accounts/object) error.',
    ),
  is_device_error: z
    .literal(false)
    .describe('Indicates that the error is not a device error.'),
}).describe(`
    ---
    resource_type: connected_account
    variant_group_key: locks
    ---
    Indicates that one or more dormakaba sites associated with the connected account could not be connected. Contact dormakaba support.
    `)

const missing_device_credentials = common_device_error.extend({
  error_code: z
    .literal('missing_device_credentials')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    ---
    Indicates that device credentials are missing.
    `)

const auxiliary_heat_running = common_device_error.extend({
  error_code: z
    .literal('auxiliary_heat_running')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    variant_group_key: thermostats
    ---
    Indicates that the auxiliary heat is running.
    `)

const subscription_required = common_device_error.extend({
  error_code: z
    .literal('subscription_required')
    .describe(error_code_description),
}).describe(`
    ---
    resource_type: device
    ---
    Indicates that a subscription is required to connect.
    `)

const insufficient_permissions = common_device_error.extend({
  error_code: z
    .literal('insufficient_permissions')
    .describe(error_code_description),
  is_connected_account_error: z
    .literal(true)
    .describe(
      'Indicates that the error is a [connected account](https://www.seam.co/docs/api/connected_accounts/object) error.',
    ),
  is_device_error: z
    .literal(false)
    .describe('Indicates that the error is not a device error.'),
}).describe(`
    ---
    resource_type: connected_account
    ---
    Indicates that the provider's system to which this device belongs is not letting Seam act on it, so Seam cannot manage access codes or unlock the device. The error message says which of three causes applies. Seam's integration user may not have sufficient permissions on the provider's system, or may have been suspended there: grant the integration user the required permissions in the provider's system, or reauthorize the connected account in Seam. The provider account or site may not have a valid subscription with the provider: set up or renew that subscription with the provider. Or the provider may have rejected the credential Seam uses to operate the device's hub: contact Seam support to re-activate it.
    `)

export const device_error = z
  .discriminatedUnion('error_code', [
    account_disconnected,
    salto_ks_subscription_limit_exceeded,
    insufficient_permissions,
    dormakaba_sites_disconnected,
    device_offline,
    device_removed,
    hub_disconnected,
    device_disconnected,
    empty_backup_access_code_pool,
    august_lock_not_authorized,
    low_battery,
    missing_device_credentials,
    auxiliary_heat_running,
    subscription_required,
  ])
  .describe('Error associated with the device.')

export type DeviceError = z.infer<typeof device_error>

export const device_error_map = z.object({
  device_offline: device_offline.optional(),
  device_removed: device_removed.optional(),
  hub_disconnected: hub_disconnected.optional(),
  device_disconnected: device_disconnected.optional(),
  account_disconnected: account_disconnected.optional(),
  empty_backup_access_code_pool: empty_backup_access_code_pool.optional(),
  august_lock_not_authorized: august_lock_not_authorized.optional(),
  low_battery: low_battery.optional(),
  salto_ks_subscription_limit_exceeded:
    salto_ks_subscription_limit_exceeded.optional(),
  insufficient_permissions: insufficient_permissions.optional(),
  dormakaba_sites_disconnected: dormakaba_sites_disconnected.optional(),
  missing_device_credentials: missing_device_credentials.optional(),
  auxiliary_heat_running: auxiliary_heat_running.optional(),
  subscription_required: subscription_required.optional(),
})

export type DeviceErrorMap = z.infer<typeof device_error_map>

const warning_code_description =
  'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.'

const common_device_warning = z.object({
  message: z
    .string()
    .describe(
      'Detailed description of the warning. Provides insights into the issue and potentially how to rectify it.',
    ),
  created_at: datetime.describe(
    'Date and time at which Seam created the warning.',
  ),
})

const partial_backup_access_code_pool = common_device_warning.extend({
  warning_code: z
    .literal('partial_backup_access_code_pool')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates that the backup access code is unhealthy.
    `)

const many_active_backup_codes = common_device_warning.extend({
  warning_code: z
    .literal('many_active_backup_codes')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates that there are too many backup codes.
    `)

const salto_ks_office_mode = common_device_warning.extend({
  warning_code: z
    .literal('salto_ks_office_mode')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates that the Salto KS lock is in Office Mode. Access Codes will not unlock doors.
  `)

const salto_ks_privacy_mode = common_device_warning.extend({
  warning_code: z
    .literal('salto_ks_privacy_mode')
    .describe(warning_code_description),
}).describe(`
    ---
    deprecated: Use \`privacy_mode\` instead.
    variant_group_key: access_codes
    ---
    Indicates that the Salto KS lock is in Privacy Mode. Access Codes will not unlock doors.
  `)

const privacy_mode = common_device_warning.extend({
  warning_code: z.literal('privacy_mode').describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates that the lock is in Privacy Mode. Access codes and remote unlock are blocked until Privacy Mode is disabled.
  `)

const salto_ks_subscription_limit_almost_reached = common_device_warning.extend(
  {
    warning_code: z
      .literal('salto_ks_subscription_limit_almost_reached')
      .describe(warning_code_description),
  },
).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the Salto KS site has exceeded 80% of the maximum number of allowed users. Increase your subscription limit or delete some users from your site.
    `)

const salto_ks_lock_access_code_support_removed = common_device_warning.extend({
  warning_code: z
    .literal('salto_ks_lock_access_code_support_removed')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates that a change in the reported device model has been detected for this Salto KS lock, which may occur after an IQ hub reset. Access code support may be affected. See https://www.seam.co/help/salto-ks-lock-loses-access-code-support for troubleshooting steps.
  `)

const third_party_integration_detected = common_device_warning
  .extend({
    warning_code: z
      .literal('third_party_integration_detected')
      .describe(warning_code_description),
  })
  .describe('Indicates that a third-party integration has been detected.')

const ttlock_lock_gateway_unlocking_not_enabled = common_device_warning.extend({
  warning_code: z
    .literal('ttlock_lock_gateway_unlocking_not_enabled')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the Remote Unlock feature is not enabled in the settings."
    `)

const ttlock_weak_gateway_signal = common_device_warning.extend({
  warning_code: z
    .literal('ttlock_weak_gateway_signal')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the gateway signal is weak.
    `)

const power_saving_mode = common_device_warning.extend({
  warning_code: z
    .literal('power_saving_mode')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the device is in power saving mode and may have limited functionality.
    `)

const temperature_threshold_exceeded = common_device_warning.extend({
  warning_code: z
    .literal('temperature_threshold_exceeded')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: thermostats
    ---
    Indicates that the temperature threshold has been exceeded.
    `)

const weekly_program_not_confirmed = common_device_warning.extend({
  warning_code: z
    .literal('weekly_program_not_confirmed')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: thermostats
    undocumented: Unreleased.
    ---
    Indicates that the thermostat accepted a weekly program from \`/thermostats/replace_weekly_program\`, but Seam hasn't yet read it back from the thermostat. \`properties.weekly_program\` shows the week the thermostat last reported. Seam reads the week again, and the warning clears once the thermostat reports the week that was set.
    `)

const device_communication_degraded = common_device_warning
  .extend({
    warning_code: z
      .literal('device_communication_degraded')
      .describe(warning_code_description),
  })
  .describe('Indicates that the device appears to be unresponsive.')

const scheduled_maintenance_window = common_device_warning
  .extend({
    warning_code: z
      .literal('scheduled_maintenance_window')
      .describe(warning_code_description),
  })
  .describe('Indicates that a scheduled maintenance window has been detected.')

const device_has_flaky_connection = common_device_warning
  .extend({
    warning_code: z
      .literal('device_has_flaky_connection')
      .describe(warning_code_description),
  })
  .describe('Indicates that the device has a flaky connection.')

const lockly_time_zone_not_configured = common_device_warning.extend({
  warning_code: z
    .literal('lockly_time_zone_not_configured')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that Seam detected that the Lockly device does not have a time zone configured. Time-bound codes may not work as expected.
    `)

const ultraloq_time_zone_unknown = common_device_warning.extend({
  warning_code: z
    .literal('ultraloq_time_zone_unknown')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that Seam does not know the time zone of the Ultraloq device. Set a time zone to enable time-bound access codes.
    `)

const time_zone_unknown = common_device_warning.extend({
  warning_code: z
    .literal('time_zone_unknown')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that Seam does not know the device's time zone. Set a time zone to enable time-bound access codes.
    `)

const time_zone_mismatch = common_device_warning.extend({
  warning_code: z
    .literal('time_zone_mismatch')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the device's configured time zone does not match its hardware UTC offset. Time-bound access codes may activate at the wrong local time.
    `)

const two_n_device_missing_timezone = common_device_warning.extend({
  warning_code: z
    .literal('two_n_device_missing_timezone')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the 2N device does not have a time zone configured. Configure a time zone on the device to enable access codes.
    `)

export const unknown_issue_with_phone = common_device_warning.extend({
  warning_code: z
    .literal('unknown_issue_with_phone')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: phones
    ---
    Indicates that an unknown issue occurred while syncing the state of the phone with the provider. This issue may affect the proper functioning of the phone.
    `)

const hub_required_for_additional_capabilities = common_device_warning.extend({
  warning_code: z
    .literal('hub_required_for_additional_capabilities')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that a hub or relay must be connected to unlock additional capabilities such as remote unlock.
    `)

const service_mode = common_device_warning.extend({
  warning_code: z.literal('service_mode').describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: pools
    ---
    Indicates that a technician has put the pool controller in service mode. Schedules and remote changes will not run until it is switched back.
    `)

const water_not_circulating = common_device_warning.extend({
  warning_code: z
    .literal('water_not_circulating')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: pools
    ---
    Indicates that heating is on but the pool or spa water is not circulating, so the heater cannot heat it. The warning clears once the water circulates or heating is turned off. To have Seam start circulation when you request heating, pass \`will_start_circulation\` to \`/pools/heat\`. Pool schedules start circulation by default where the pool or spa supports it.
    `)

const provider_issue = common_device_warning.extend({
  warning_code: z.literal('provider_issue').describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates a provider-specific issue that may affect device functionality.
    `)

const keynest_unsupported_locker = common_device_warning.extend({
  warning_code: z
    .literal('keynest_unsupported_locker')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the key is in a locker that does not support the access codes API.
    `)

const accessory_keypad_setup_required = common_device_warning.extend({
  warning_code: z
    .literal('accessory_keypad_setup_required')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the accessory keypad exists, but is not linked to the Igloohome Bridge. Online access code programming will fail until the keypad is linked to the Igloohome Bridge in the Igloohome app.
    `)

const accessory_keypad_low_battery = common_device_warning.extend({
  warning_code: z
    .literal('accessory_keypad_low_battery')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the accessory keypad paired with this lock has a low or critically low battery. Replace its batteries so guests can keep entering their access codes.
    `)

const battery_replacement_recommended = common_device_warning.extend({
  warning_code: z
    .literal('battery_replacement_recommended')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the lock has about two weeks of battery life remaining or the provider otherwise recommends replacing the lock's batteries soon.
    `)

const unreliable_online_status = common_device_warning.extend({
  warning_code: z
    .literal('unreliable_online_status')
    .describe(warning_code_description),
}).describe(`
    ---
    variant_group_key: locks
    ---
    Indicates that the device may optimistically be reported as online because the provider does not reliably report its online status.
    `)

const max_access_codes_reached = common_device_warning.extend({
  warning_code: z
    .literal('max_access_codes_reached')
    .describe(warning_code_description),
  active_access_code_count: z
    .number()
    .int()
    .describe(
      'Number of active access codes on the device when the warning was set.',
    ),
  max_active_access_code_count: z
    .number()
    .int()
    .describe('Maximum number of active access codes supported by the device.'),
}).describe(`
    ---
    variant_group_key: access_codes
    ---
    Indicates that the device has reached its maximum number of active access codes. Delete existing codes before creating new ones.
    `)

const subscription_required_for_additional_capabilities = common_device_warning
  .extend({
    warning_code: z
      .literal('subscription_required_for_additional_capabilities')
      .describe(warning_code_description),
  })
  .describe(
    'Indicates that a third-party subscription is required to enable additional device capabilities.',
  )

const cloud_recording_not_enabled = common_device_warning.extend({
  warning_code: z
    .literal('cloud_recording_not_enabled')
    .describe(warning_code_description),
}).describe(`
    ---
    deprecated: Use \`subscription_required_for_additional_capabilities\`.
    ---
    Indicates that the camera's account plan does not include cloud recording, so event media such as motion clips is unavailable.
  `)

const device_warning = z.discriminatedUnion('warning_code', [
  partial_backup_access_code_pool,
  many_active_backup_codes,
  third_party_integration_detected,
  ttlock_lock_gateway_unlocking_not_enabled,
  ttlock_weak_gateway_signal,
  power_saving_mode,
  temperature_threshold_exceeded,
  weekly_program_not_confirmed,
  device_communication_degraded,
  scheduled_maintenance_window,
  device_has_flaky_connection,
  salto_ks_office_mode,
  salto_ks_privacy_mode,
  privacy_mode,
  salto_ks_subscription_limit_almost_reached,
  salto_ks_lock_access_code_support_removed,
  unknown_issue_with_phone,
  lockly_time_zone_not_configured,
  ultraloq_time_zone_unknown,
  time_zone_unknown,
  time_zone_mismatch,
  two_n_device_missing_timezone,
  hub_required_for_additional_capabilities,
  service_mode,
  water_not_circulating,
  provider_issue,
  keynest_unsupported_locker,
  accessory_keypad_setup_required,
  accessory_keypad_low_battery,
  battery_replacement_recommended,
  unreliable_online_status,
  max_access_codes_reached,
  subscription_required_for_additional_capabilities,
  cloud_recording_not_enabled,
])

export type DeviceWarning = z.infer<typeof device_warning>

export const device_warning_map = z.object({
  partial_backup_access_code_pool: partial_backup_access_code_pool.optional(),
  many_active_backup_codes: many_active_backup_codes.optional(),
  device_has_flaky_connection: device_has_flaky_connection.optional(),
  third_party_integration_detected: third_party_integration_detected.optional(),
  ttlock_lock_gateway_unlocking_not_enabled:
    ttlock_lock_gateway_unlocking_not_enabled.optional(),
  ttlock_weak_gateway_signal: ttlock_weak_gateway_signal.optional(),
  power_saving_mode: power_saving_mode.optional(),
  temperature_threshold_exceeded: temperature_threshold_exceeded.optional(),
  weekly_program_not_confirmed: weekly_program_not_confirmed.optional(),
  device_communication_degraded: device_communication_degraded.optional(),
  scheduled_maintenance_window: scheduled_maintenance_window.optional(),
  salto_ks_office_mode: salto_ks_office_mode.optional(),
  salto_ks_privacy_mode: salto_ks_privacy_mode.optional(),
  privacy_mode: privacy_mode.optional(),
  salto_ks_subscription_limit_almost_reached:
    salto_ks_subscription_limit_almost_reached.optional(),
  salto_ks_lock_access_code_support_removed:
    salto_ks_lock_access_code_support_removed.optional(),
  unknown_issue_with_phone: unknown_issue_with_phone.optional(),
  lockly_time_zone_not_configured: lockly_time_zone_not_configured.optional(),
  ultraloq_time_zone_unknown: ultraloq_time_zone_unknown.optional(),
  time_zone_unknown: time_zone_unknown.optional(),
  time_zone_mismatch: time_zone_mismatch.optional(),
  two_n_device_missing_timezone: two_n_device_missing_timezone.optional(),
  hub_required_for_additional_capabilities:
    hub_required_for_additional_capabilities.optional(),
  service_mode: service_mode.optional(),
  water_not_circulating: water_not_circulating.optional(),
  provider_issue: provider_issue.optional(),
  keynest_unsupported_locker: keynest_unsupported_locker.optional(),
  accessory_keypad_setup_required: accessory_keypad_setup_required.optional(),
  accessory_keypad_low_battery: accessory_keypad_low_battery.optional(),
  battery_replacement_recommended: battery_replacement_recommended.optional(),
  unreliable_online_status: unreliable_online_status.optional(),
  max_access_codes_reached: max_access_codes_reached.optional(),
  subscription_required_for_additional_capabilities:
    subscription_required_for_additional_capabilities.optional(),
  cloud_recording_not_enabled: cloud_recording_not_enabled.optional(),
})

export type DeviceWarningMap = z.infer<typeof device_warning_map>

export const device_provider_info = z
  .object({
    provider_category: z
      .string()
      .describe(
        'Provider category. Indicates the third-party provider type, such as `stable`, for stable integrations, or `internal`, for internal integrations.',
      ),
    device_provider_name: z
      .string()
      .describe(
        'Device provider name. Corresponds to the integration type, such as `august`, `schlage`, `yale_access`, and so on.',
      ),
    display_name: z
      .string()
      .describe('Display name for the device provider type.'),
    image_url: z
      .string()
      .url()
      .optional()
      .describe('Image URL for the device provider.'),
  })
  .describe(
    'Provider of the device. Represents the third-party service through which the device is controlled.',
  )

export type DeviceProviderInfo = z.infer<typeof device_provider_info>

export const device_manufacturer_info = z
  .object({
    manufacturer: z
      .string()
      .describe(
        'Manufacturer identifier, such as `august`, `yale`, `salto`, and so on.',
      ),
    display_name: z
      .string()
      .describe(
        'Display name for the manufacturer, such as `August`, `Yale`, `Salto`, and so on.',
      ),
    image_url: z
      .string()
      .url()
      .optional()
      .describe('Image URL for the manufacturer logo.'),
  })
  .describe(
    'Manufacturer of the device. Represents the hardware brand, which may differ from the provider.',
  )

export type DeviceManufacturerInfo = z.infer<typeof device_manufacturer_info>

const sensor_measurements = z.object({
  temperature_celsius: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Temperature in °C, if the device measures temperature.
          `,
    )
    .optional(),
  temperature_fahrenheit: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Temperature in °F, if the device measures temperature.
          `,
    )
    .optional(),
  relative_humidity: z
    .number()
    .min(0)
    .max(1)
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Relative humidity, as a value between 0 and 1, inclusive, if the device measures humidity.
          `,
    )
    .optional(),
  noise_level_decibels: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Noise level in decibels, if the device measures noise.
          `,
    )
    .optional(),
  noise_level_nrs: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Noise level as a Noise Risk Score (NRS), if the device reports one.
          `,
    )
    .optional(),
  co2_ppm: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Carbon dioxide concentration in parts per million, if the device measures it.
          `,
    )
    .optional(),
  co_ppm: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Carbon monoxide concentration in parts per million, if the device measures it.
          `,
    )
    .optional(),
  air_quality_index: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Air quality index, if the device measures it.
          `,
    )
    .optional(),
  mold_risk_index: z
    .number()
    .min(0)
    .max(1)
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Mold risk index from 0 (no risk) to 1 (high risk), if the device measures it. Seam defines this scale and maps each provider onto it: 0 = low, 0.5 = medium, 1 = high for providers that report levels.
          `,
    )
    .optional(),
  mold_display_risk: z
    .string()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Display wording for the current mold risk, as reported by the provider or derived by Seam. The values are not stable and are only for display; use mold_risk_index for logic.
          `,
    )
    .optional(),
  is_occupancy_detected: z
    .boolean()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Indicates whether the device detects occupancy.
          `,
    )
    .optional(),
  estimated_occupant_count: z
    .number()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Estimated number of occupants detected by the device.
          `,
    )
    .optional(),
  is_smoking_detected: z
    .boolean()
    .describe(
      `
          ---
          property_group_key: sensors
          ---
          Indicates whether the device detects smoking, if the device measures it.
          `,
    )
    .optional(),
})

export const named_sensor = z.object({
  sensor_name: z.string().describe(`
          ---
          property_group_key: sensors
          ---
          Stable, hardware-defined name of the sensor, such as a port number.
          `),
  display_name: z.string().describe(`
          ---
          property_group_key: sensors
          ---
          Display name of the sensor. Defaults to \`sensor_name\`.
          `),
  ...sensor_measurements.shape,
}).describe(`
  ---
  property_groups:
    sensors:
      name: Sensors
  ---
  A sensor on the device, with the same measurement fields as the device.
`)

export const common_device_properties = z.object({
  online: z.boolean().describe('Indicates whether the device is online.'),
  name: z.string().describe(`
      ---
      deprecated: use device.display_name instead
      ---
      Name of the device.
      `),
  accessory_keypad: z
    .object({
      is_connected: z.boolean()
        .describe(`Indicates if an accessory keypad is connected to the device.
        `),
      battery: z
        .object({
          level: z.number().min(0).max(1),
        })
        .optional().describe(`Keypad battery properties.
          `),
    })
    .optional().describe(`
          ---
          property_group_key: hardware
          ---
          Accessory keypad properties and state.
          `),
  appearance: z.object({
    name: z
      .string()
      .describe(
        'Name of the device as seen from the provider API and application, not settable through Seam.',
      ),
  }).describe(`
          ---
          property_group_key: hardware
          ---
          Appearance-related properties, as reported by the device.
          `),
  model: z
    .object({
      can_connect_accessory_keypad: z.boolean().optional().describe(`
          Indicates whether the device can connect a accessory keypad.
      `),
      display_name: z.string().describe(`
          Display name of the device model.
      `),
      manufacturer_display_name: z.string().describe(`
          Display name that corresponds to the manufacturer-specific terminology for the device.
      `),
      has_built_in_keypad: z.boolean().optional().describe(`
          Indicates whether the device has a built in accessory keypad.
      `),
      offline_access_codes_supported: z.boolean().optional().describe(`
          ---
          deprecated: use device.can_program_offline_access_codes.
          end_of_life: "2026-11-09"
          ---
          `),
      online_access_codes_supported: z.boolean().optional().describe(`
          ---
          deprecated: use device.can_program_online_access_codes.
          end_of_life: "2026-11-09"
          ---
          `),
      accessory_keypad_supported: z.boolean().optional().describe(`
        ---
        deprecated: use device.properties.model.can_connect_accessory_keypad
        end_of_life: "2026-11-09"
        ---
        `),
    })
    .describe(`Device model-related properties.`),
  has_direct_power: z.boolean().optional().describe(`
          ---
          property_group_key: hardware
          ---
          Indicates whether the device has direct power.
          `),
  battery_level: z.number().min(0).max(1).optional().describe(`
          ---
          property_group_key: hardware
          ---
          Indicates the battery level of the device as a decimal value between 0 and 1, inclusive.
          `),
  battery: z
    .object({
      level: z.number().min(0).max(1)
        .describe(`Battery charge level as a value between 0 and 1, inclusive.
          `),
      status: battery_status,
    })
    .optional().describe(`
          ---
          property_group_key: hardware
          ---
          Represents the current status of the battery charge level.
          `),
  // todo: use enum
  manufacturer: z.string().optional().describe(`
          ---
          property_group_key: hardware
          ---
          Manufacturer of the device. When a device, such as a smart lock, is connected through a smart hub, the manufacturer of the device might be different from that of the smart hub.
    `),
  image_url: z.string().url().optional().describe(`
          ---
          property_group_key: hardware
          ---
          Image URL for the device.
          `),
  image_alt_text: z.string().optional().describe(`
          ---
          property_group_key: hardware
          ---
          Alt text for the device image.
          `),
  serial_number: z.string().optional().describe(`
          ---
          property_group_key: hardware
          ---
          Serial number of the device.
          `),

  online_access_codes_enabled: z
    .boolean()
    .describe(
      `
          ---
          property_group_key: access_codes
          deprecated: use device.can_program_online_access_codes
          end_of_life: "2026-11-09"
          ---
          Indicates whether it is currently possible to use online access codes for the device.
          `,
    )
    .optional(),
  offline_access_codes_enabled: z
    .boolean()
    .describe(
      `
          ---
          property_group_key: access_codes
          deprecated: use device.can_program_offline_access_codes
          end_of_life: "2026-11-09"
          ---
          Indicates whether it is currently possible to use offline access codes for the device.
          `,
    )
    .optional(),

  supports_accessory_keypad: z
    .boolean()
    .describe(
      `
      ---
      deprecated: use device.properties.model.can_connect_accessory_keypad
      end_of_life: "2026-11-09"
      property_group_key: access_codes
      ---
      `,
    )
    .optional(),
  supports_offline_access_codes: z
    .boolean()
    .describe(
      `
      ---
      deprecated: use offline_access_codes_enabled
      end_of_life: "2026-11-09"
      property_group_key: access_codes
      ---
      `,
    )
    .optional(),
  noise_level_decibels: z
    .number()
    .describe(
      `
          ---
          property_group_key: noise_sensors
          ---
          Indicates current noise level in decibels, if the device supports noise detection.
          `,
    )
    .optional(),
  currently_triggering_noise_threshold_ids: z
    .array(z.string())
    .describe(
      `
          ---
          property_group_key: noise_sensors
          ---
          Array of noise threshold IDs that are currently triggering.
          `,
    )
    .optional(),
})

export const device_and_connected_account_error_options = [
  ...device_error.options,
  ...connected_account_error.options.filter(
    (_connected_account_error) =>
      !device_error.options.some(
        (_device_error) =>
          _device_error.shape.error_code.value ===
          _connected_account_error.shape.error_code.value,
      ),
  ),
]

export const device = z
  .object({
    device_id: z.string().uuid().describe('ID of the device.'),
    device_type: any_device_type.describe(
      'Type of the device. The `august_lock` and `yale_lock` values are deprecated. Use `yale_access_lock` in place of `august_lock`, and `yale_access_lock` or `yale_home_lock` in place of `yale_lock`.',
    ),
    space_ids: z
      .array(z.string().uuid())
      .describe('IDs of the spaces the device is in.'),
    nickname: z
      .string()
      .optional()
      .describe(
        'Optional nickname to describe the device, settable through Seam.',
      ),
    display_name: z
      .string()
      .describe(
        'Display name of the device, defaults to nickname (if it is set) or `properties.appearance.name`, otherwise. Enables administrators and users to identify the device easily, especially when there are numerous devices.',
      ),
    capabilities_supported: z.array(capabilities).describe(`
        Collection of capabilities that the device supports when connected to Seam. Values are \`access_code\`, which indicates that the device can manage and utilize digital PIN codes for secure access; \`lock\`, which indicates that the device controls a door locking mechanism, enabling the remote opening and closing of doors and other entry points; \`noise_detection\`, which indicates that the device supports monitoring and responding to ambient noise levels; \`thermostat\`, which indicates that the device can regulate and adjust indoor temperatures; \`battery\`, which indicates that the device can manage battery life and health; and \`phone\`, which indicates that the device is a mobile device, such as a smartphone. **Important:** Superseded by [capability flags](https://www.seam.co/docs/capability-guides/device-and-system-capabilities#capability-flags).
        `),
    is_online: z.boolean().describe(`
      ---
      property_group_key: hardware
      ---
      Indicates whether the device is online.
      `),
    is_door_locked: z.boolean().optional().describe(`
      ---
      undocumented: Unreleased.
      property_group_key: locks
      ---
      Indicates whether the lock is locked.
      `),
    is_detached_from_mounting_plate: z.boolean().optional().describe(`
      ---
      property_group_key: hardware
      ---
      Indicates whether the device was last reported as detached from its mounting plate. Omitted when Seam has no accepted observation, including when the device does not support mounting plate detection, reports an unknown status, or is offline. This is the last accepted provider observation, not a guarantee of current hardware state; check \`is_online\` before acting on it.
      `),
    is_casing_tampered_with: z.boolean().optional().describe(`
      ---
      property_group_key: hardware
      ---
      Indicates whether the device was last reported as having its casing opened or tampered with. Omitted when the provider reports no casing state, including when the device does not support casing tamper detection. This is independent of \`is_detached_from_mounting_plate\`.
      `),
    properties: common_device_properties
      .and(phone_specific_properties.partial())
      .and(device_metadata)
      .and(capability_properties)
      .optional().describe(`
    ---
    property_groups:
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
      speakers:
        name: Speakers
      phones:
        name: Phones
      provider_metadata:
        name: Provider Metadata
    ---
    Properties of the device.
  `),
    location: z
      .object({
        location_name: z.string().optional()
          .describe(`Name of the device location.
          `),
        room_name: z.string().optional()
          .describe(`Name of the room within the device location, when the provider reports one.
          `),
        time_zone: z.string().optional()
          .describe(`Time zone of the device location.
          `),
        timezone: z.string().optional().describe(`
          ---
          deprecated: Use \`time_zone\` instead.
          end_of_life: "2026-11-09"
          ---
          Time zone of the device location.
          `),
      })
      .optional().describe(`
          ---
          property_group_key: hardware
          ---
          Location information for the device.
          `),
    connected_account_id: z
      .string()
      .uuid()
      .describe(
        'Unique identifier for the account associated with the device.',
      ),
    workspace_id: z
      .string()
      .uuid()
      .describe(
        'Unique identifier for the Seam workspace associated with the device.',
      ),
    errors: z.array(
      z.discriminatedUnion('error_code', [
        ...device_error.options,
        ...connected_account_error.options.filter(
          (_connected_account_error) =>
            !device_error.options.some(
              (_device_error) =>
                _device_error.shape.error_code.value ===
                _connected_account_error.shape.error_code.value,
            ),
        ),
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
          pools:
            name: Pools
          phones:
            name: Phones
          provider_metadata:
            name: Provider Metadata
        ---
        Array of errors associated with the device. Each error object within the array contains two fields: \`error_code\` and \`message\`. \`error_code\` is a string that uniquely identifies the type of error, enabling quick recognition and categorization of the issue. \`message\` provides a more detailed description of the error, offering insights into the issue and potentially how to rectify it.
      `),
    warnings: z.array(device_warning).describe(`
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
          pools:
            name: Pools
          phones:
            name: Phones
          provider_metadata:
            name: Provider Metadata
        ---
        Array of warnings associated with the device. Each warning object within the array contains two fields: \`warning_code\` and \`message\`. \`warning_code\` is a string that uniquely identifies the type of warning, enabling quick recognition and categorization of the issue. \`message\` provides a more detailed description of the warning, offering insights into the issue and potentially how to rectify it.
      `),
    created_at: datetime.describe(
      'Date and time at which the device object was created.',
    ),
    is_managed: z
      .literal(true)
      .describe(
        'Indicates whether Seam manages the device. See also [Managed and Unmanaged Devices](https://www.seam.co/docs/core-concepts/devices/managed-and-unmanaged-devices).',
      ),
    custom_metadata,
    parent_device_id: z
      .string()
      .uuid()
      .optional()
      .describe(
        `ID of the parent device that this device belongs to, such as the pool controller of a pool or spa body of water. Omitted if the device does not have a parent.`,
      ),
    child_device_ids: z
      .array(z.string().uuid())
      .optional()
      .describe(
        `IDs of the child devices that belong to this device. Only present when the device has at least one child.`,
      ),
    device_provider: device_provider_info.optional().describe(`
      ---
      property_group_key: hardware
      ---
      Provider of the device. Represents the third-party service through which the device is controlled.
    `),
    device_manufacturer: device_manufacturer_info.optional().describe(`
      ---
      property_group_key: hardware
      ---
      Manufacturer of the device. Represents the hardware brand, which may differ from the provider.
    `),
    ...sensor_measurements.shape,
    ...temperature_controller_fields.shape,
    named_sensors: z
      .array(named_sensor)
      .describe(
        `
          ---
          property_group_key: sensors
          ---
          Additional sensors of the same kind on the device, each with a stable \`sensor_name\`. Present only when the device has more than one sensor of a kind or no single main sensor.
          `,
      )
      .optional(),
    ...pool_fields.shape,
    ...pool_system_fields.shape,
    ...switching_fields.shape,
  })
  .merge(device_capability_flags).describe(`
    ---
    route_path: /devices
    property_groups:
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
      sensors:
        name: Sensors
      temperature_controllers:
        name: Temperature Controllers
      speakers:
        name: Speakers
      pools:
        name: Pools
      switching:
        name: Switching
      phones:
        name: Phones
      provider_metadata:
        name: Provider Metadata
    ---
    Represents a [device](https://www.seam.co/docs/core-concepts/devices) that has been connected to Seam.
  `)

type DeviceFromSchema = z.infer<typeof device>

export type Device = Omit<DeviceFromSchema, 'properties'> & {
  properties: NonNullable<DeviceFromSchema['properties']>
}
