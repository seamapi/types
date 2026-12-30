import * as z from 'zod/v3'

import { custom_metadata } from '../custom-metadata.js'
import { datetime } from '../datetime.js'
import { temperature_controller_mode } from '../devices/temperature-controller.js'
import { climate_setting } from '../thermostats/climate-preset.js'
import {
  common_event,
  common_event_error,
  common_event_warning,
  lock_access_denied_reason,
  lock_actuation_label,
} from './common.js'

const device_event = common_event.extend({
  device_id: z.string().uuid().describe('ID of the affected device.'),
  connected_account_id: z
    .string()
    .uuid()
    .describe('ID of the connected account associated with the event.'),
  customer_key: z
    .string()
    .optional()
    .describe('The customer key associated with the device, if any.'),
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

const battery_level = z
  .number()
  .min(0)
  .max(1)
  .describe(
    'Number in the range 0 to 1.0 indicating the amount of battery in the affected device, as reported by the device.',
  )

const device_battery_status = z
  .enum(['critical', 'low', 'good', 'full'])
  .describe(
    'Battery status of the affected device, calculated from the numeric `battery_level` value.',
  )

const device_battery_level = z
  .number()
  .min(0)
  .max(1)
  .describe(
    "Number in the range 0 to 1.0 indicating the affected device's own battery level, when known.",
  )

const accessory_keypad_battery_level = z
  .number()
  .min(0)
  .max(1)
  .describe(
    "Number in the range 0 to 1.0 indicating the battery level of the affected device's paired accessory keypad, when the device has one and its level is known.",
  )

const disconnection_error_code = z
  .enum([
    'account_disconnected',
    'hub_disconnected',
    'device_disconnected',
    'bridge_disconnected',
  ])
  .describe('Error code associated with the disconnection event, if any.')

const device_event_issue_properties = {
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
}

export const lock_method = z
  .enum([
    'keycode',
    'manual',
    'automatic',
    'unknown',
    'remote',
    'card',
    'mobile_key',
  ])
  .describe(
    "Method by which the affected lock device was locked or unlocked. `keycode`: locked or unlocked using an access code (see `access_code_id`). `manual`: a direct physical action, such as turning a thumbturn or pressing a button. `remote`: a remote action initiated via an app, Bluetooth, or the Seam API (see `action_attempt_id` for Seam-initiated actions; see `is_via_bluetooth` or `is_via_nfc` for the specific transport). `automatic`: triggered automatically without user interaction, for example by an auto-relock timer. `card`: a physical credential (RFID card or NFC wallet pass) was presented at the reader. `mobile_key`: a phone-based mobile credential in the provider's app was presented at the lock (see `is_via_bluetooth` or `is_via_nfc` for the transport). `unknown`: the method could not be determined from the provider event.",
  )
export type LockMethod = z.infer<typeof lock_method>

export const device_connected_event = device_event.extend({
  event_type: z.literal('device.connected'),
}).describe(`
  ---
  route_path: /devices
  ---
  The status of a device changed from offline to online. That is, the \`device.properties.online\` property changed from \`false\` to \`true\`. Note that some devices operate entirely in offline mode, so Seam never emits a \`device.connected\` event for these devices.
`)

export type DeviceConnectedEvent = z.infer<typeof device_connected_event>

export const device_added_event = device_event.extend({
  event_type: z.literal('device.added'),
}).describe(`
  ---
  route_path: /devices
  ---
  A device was added to Seam or was re-added to Seam after having been removed.
`)

export type DeviceAddedEvent = z.infer<typeof device_added_event>

export const device_converted_to_unmanaged_event = device_event.extend({
  event_type: z.literal('device.converted_to_unmanaged'),
}).describe(`
  ---
  route_path: /devices
  ---
  A managed device was successfully converted to an [unmanaged device](https://www.seam.co/docs/core-concepts/devices/managed-and-unmanaged-devices).
`)

export type DeviceConvertedToUnmanagedEvent = z.infer<
  typeof device_converted_to_unmanaged_event
>

export const unmanaged_device_converted_to_managed_event = device_event.extend({
  event_type: z.literal('device.unmanaged.converted_to_managed'),
}).describe(`
  ---
  route_path: /devices/unmanaged
  ---
  An [unmanaged device](https://www.seam.co/docs/core-concepts/devices/managed-and-unmanaged-devices) was successfully converted to a managed device.
`)

export type UnmanagedDeviceConvertedToManagedEvent = z.infer<
  typeof unmanaged_device_converted_to_managed_event
>

export const unmanaged_device_connected_event = device_event.extend({
  event_type: z.literal('device.unmanaged.connected'),
}).describe(`
  ---
  route_path: /devices/unmanaged
  ---
  The status of an [unmanaged device](https://www.seam.co/docs/core-concepts/devices/managed-and-unmanaged-devices) changed from offline to online. That is, the \`device.properties.online\` property changed from \`false\` to \`true\`.
`)

export type UnmanagedDeviceConnectedEvent = z.infer<
  typeof unmanaged_device_connected_event
>

export const device_disconnected_event = device_event
  .extend({
    event_type: z.literal('device.disconnected'),
    error_code: disconnection_error_code,
  })
  .extend(device_event_issue_properties).describe(`
  ---
  route_path: /devices
  ---
  The status of a device changed from online to offline. That is, the \`device.properties.online\` property changed from \`true\` to \`false\`.
`)

export type DeviceDisconnectedEvent = z.infer<typeof device_disconnected_event>

export const unmanaged_device_disconnected_event = device_event
  .extend({
    event_type: z.literal('device.unmanaged.disconnected'),
    error_code: disconnection_error_code,
  })
  .extend(device_event_issue_properties).describe(`
  ---
  route_path: /devices/unmanaged
  ---
  The status of an [unmanaged device](https://www.seam.co/docs/core-concepts/devices/managed-and-unmanaged-devices) changed from online to offline. That is, the \`device.properties.online\` property changed from \`true\` to \`false\`.
`)

export type UnmanagedDeviceDisconnectedEvent = z.infer<
  typeof unmanaged_device_disconnected_event
>

export const device_tampered_event = device_event.extend({
  event_type: z.literal('device.tampered'),
  is_detached_from_mounting_plate: z
    .boolean()
    .optional()
    .describe(
      'Whether the device was detached from its mounting plate at the time of the event. Omitted when the provider did not report this state.',
    ),
  is_casing_tampered_with: z
    .boolean()
    .optional()
    .describe(
      'Whether the device casing was tampered with at the time of the event. Omitted when the provider did not report this state.',
    ),
}).describe(`
  ---
  route_path: /devices
  ---
  A device detected that it was tampered with, for example, opened or moved.
`)

export type DeviceTamperedEvent = z.infer<typeof device_tampered_event>

export const sensor_smoking_detected_event = device_event.extend({
  event_type: z.literal('sensor.smoking_detected'),
}).describe(`
  ---
  route_path: /devices
  ---
  A sensor reported smoking. Emitted once when \`is_smoking_detected\` becomes true. No event is emitted when it returns to false; re-read the device for the current value.
`)

export type SensorSmokingDetectedEvent = z.infer<
  typeof sensor_smoking_detected_event
>

export const device_low_battery_event = device_event.extend({
  event_type: z.literal('device.low_battery'),
  battery_level: battery_level.describe(`
    ---
    deprecated: Use device_battery_level and accessory_keypad_battery_level, which distinguish the device's own battery from a paired accessory keypad's battery.
    end_of_life: "2026-11-09"
    ---
    Number in the range 0 to 1.0 indicating the level of the battery whose drop triggered this event.
  `),
  device_battery_level: device_battery_level.optional(),
  accessory_keypad_battery_level: accessory_keypad_battery_level.optional(),
}).describe(`
  ---
  route_path: /devices
  ---
  A device battery level dropped below the low threshold.
`)

export type DeviceLowBatteryEvent = z.infer<typeof device_low_battery_event>

export const device_battery_status_changed_event = device_event.extend({
  event_type: z.literal('device.battery_status_changed'),
  battery_status: device_battery_status,
  battery_level,
}).describe(`
  ---
  route_path: /devices
  ---
  A device battery status changed since the last \`battery_status_changed\` event.
`)

export type DeviceBatteryStatusChangedEvent = z.infer<
  typeof device_battery_status_changed_event
>

export const device_removed_event = device_event.extend({
  event_type: z.literal('device.removed'),
}).describe(`
  ---
  route_path: /devices
  ---
  A device was removed externally from the connected account.
`)

export type DeviceRemovedEvent = z.infer<typeof device_removed_event>

export const device_deleted_event = device_event.extend({
  event_type: z.literal('device.deleted'),
  device_name: z
    .string()
    .nullable()
    .optional()
    .describe(
      'Name of the deleted device, captured at deletion time. The device record no longer exists when this event fires, so the name is preserved here. Null when the device had no resolvable name.',
    ),
}).describe(`
  ---
  route_path: /devices
  ---
  A device was deleted.
`)

export type DeviceDeletedEvent = z.infer<typeof device_deleted_event>

export const device_third_party_integration_detected_event =
  device_event.extend({
    event_type: z.literal('device.third_party_integration_detected'),
  }).describe(`
    ---
    route_path: /devices
    ---
    Seam detected that a device is using a third-party integration that will interfere with Seam device management.
  `)

export type DeviceThirdPartyIntegrationDetectedEvent = z.infer<
  typeof device_third_party_integration_detected_event
>

export const device_third_party_integration_no_longer_detected_event =
  device_event.extend({
    event_type: z.literal('device.third_party_integration_no_longer_detected'),
  }).describe(`
    ---
    route_path: /devices
    ---
    Seam detected that a device is no longer using a third-party integration that was interfering with Seam device management.
  `)

export type DeviceThirdPartyIntegrationNoLongerDetectedEvent = z.infer<
  typeof device_third_party_integration_no_longer_detected_event
>

export const device_salto_privacy_mode_activated_event = device_event.extend({
  event_type: z.literal('device.salto.privacy_mode_activated'),
}).describe(`
  ---
  route_path: /devices
  ---
  A [Salto device](https://www.seam.co/docs/device-and-system-integration-guides/salto-locks) activated privacy mode.
`)

export type DeviceSaltoPrivacyModeActivatedEvent = z.infer<
  typeof device_salto_privacy_mode_activated_event
>

export const device_salto_privacy_mode_deactivated_event = device_event.extend({
  event_type: z.literal('device.salto.privacy_mode_deactivated'),
}).describe(`
  ---
  route_path: /devices
  ---
  A [Salto device](https://www.seam.co/docs/device-and-system-integration-guides/salto-locks) deactivated privacy mode.
`)

export type DeviceSaltoPrivacyModeDeactivatedEvent = z.infer<
  typeof device_salto_privacy_mode_deactivated_event
>

export const device_connection_became_flaky_event = device_event
  .extend({
    event_type: z.literal('device.connection_became_flaky'),
  })
  .extend(device_event_issue_properties).describe(`
  ---
  route_path: /devices
  ---
  Seam detected a flaky device connection.
`)

export type DeviceConnectionBecameFlakyEvent = z.infer<
  typeof device_connection_became_flaky_event
>

export const device_connection_stabilized_event = device_event.extend({
  event_type: z.literal('device.connection_stabilized'),
}).describe(`
  ---
  route_path: /devices
  ---
  Seam detected that a previously-flaky device connection stabilized.
`)

export type DeviceConnectionStabilizedEvent = z.infer<
  typeof device_connection_stabilized_event
>

export const device_error_subscription_required_event = device_event
  .extend({
    event_type: z.literal('device.error.subscription_required'),
  })
  .extend(device_event_issue_properties).describe(`
  ---
  route_path: /devices
  ---
  A third-party subscription is required to use all device features.
`)

export type DeviceErrorSubscriptionRequiredEvent = z.infer<
  typeof device_error_subscription_required_event
>

export const device_error_subscription_required_resolved_event =
  device_event.extend({
    event_type: z.literal('device.error.subscription_required.resolved'),
  }).describe(`
    ---
    route_path: /devices
    ---
    A third-party subscription is active or no longer required to use all device features.
  `)

export type DeviceErrorSubscriptionRequiredResolvedEvent = z.infer<
  typeof device_error_subscription_required_resolved_event
>

export const device_accessory_keypad_connected_event = device_event.extend({
  event_type: z.literal('device.accessory_keypad_connected'),
}).describe(`
  ---
  route_path: /devices
  ---
  An accessory keypad was connected to a device.
`)

export type DeviceAccessoryKeypadConnectedEvent = z.infer<
  typeof device_accessory_keypad_connected_event
>

export const device_accessory_keypad_disconnected_event = device_event
  .extend({
    event_type: z.literal('device.accessory_keypad_disconnected'),
  })
  .extend(device_event_issue_properties).describe(`
  ---
  route_path: /devices
  ---
  An accessory keypad was disconnected from a device.
`)

export type DeviceAccessoryKeypadDisconnectedEvent = z.infer<
  typeof device_accessory_keypad_disconnected_event
>

export const noise_sensor_noise_threshold_triggered_event = device_event.extend(
  {
    event_type: z.literal('noise_sensor.noise_threshold_triggered'),
    noise_level_decibels: z
      .number()
      .optional()
      .describe('Detected noise level in decibels.'),
    noise_level_nrs: z
      .number()
      .optional()
      .describe('Detected noise level in Noiseaware Noise Risk Score (NRS).'),
    noise_threshold_id: z
      .string()
      .uuid()
      .optional()
      .describe('ID of the noise threshold that was triggered.'),
    noise_threshold_name: z
      .string()
      .optional()
      .describe('Name of the noise threshold that was triggered.'),
    // TODO: remove metadata from this event
    noiseaware_metadata: z
      .record(z.unknown())
      .optional()
      .describe('Metadata from Noiseaware.'),
    minut_metadata: z
      .record(z.unknown())
      .optional()
      .describe('Metadata from Minut.'),
  },
).describe(`
    ---
    route_path: /noise_sensors/noise_thresholds
    ---
    Extended periods of noise or noise exceeding a [threshold](https://www.seam.co/docs/capability-guides/noise-sensors#what-is-a-threshold) were detected.
  `)

export type NoiseSensorNoiseThresholdTriggeredEvent = z.infer<
  typeof noise_sensor_noise_threshold_triggered_event
>

export const lock_locked_event = device_event.extend({
  event_type: z.literal('lock.locked'),
  access_code_id: z
    .string()
    .uuid()
    .optional()
    .describe('ID of the access code that was used to lock the device.'),
  code: z.string().optional().describe(`
      Code (PIN) that was used to lock the device, if known. Taken from the matched managed or unmanaged access code, or from the code reported by the provider when no access code matched.
    `),
  access_code_is_managed: z
    .boolean()
    .optional()
    .describe(
      'Whether the access code is managed by Seam (true) or unmanaged (false). Only present when access_code_id is set.',
    ),
  action_attempt_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the Seam action attempt that triggered this lock. Present only when the lock was initiated through Seam (via a `LOCK_DOOR` action attempt).',
    ),
  method: lock_method.describe(
    'Method by which the lock was locked. `keycode`: an access code was used (see `access_code_id`). `manual`: a physical action such as a thumbturn or button press. `remote`: a remote action via an app, Bluetooth, or the Seam API (see `action_attempt_id` if Seam-initiated; see `is_via_bluetooth` or `is_via_nfc` for the transport). `automatic`: triggered automatically, for example by an auto-relock timer. `unknown`: could not be determined.',
  ),
  user_identity_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the user identity associated with the lock event.
    `),
  acs_system_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS system associated with the lock event.
    `),
  acs_user_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS user associated with the lock event.
    `),
  acs_entrance_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS entrance associated with the lock event.
    `),
  is_via_bluetooth: z.boolean().optional().describe(`
      Whether the lock action was performed over Bluetooth by a remote client (such as the provider's mobile app), rather than a direct physical interaction or a Seam-initiated remote action.
    `),
  is_via_nfc: z.boolean().optional().describe(`
      Whether the lock action was performed by an NFC credential tap (such as an Apple Home Key or an NFC key fob) presented to the lock, rather than a direct physical interaction or a Seam-initiated remote action.
    `),
  actuation_labels: z
    .array(lock_actuation_label)
    .optional()
    .describe(
      'Labels describing how the lock was locked, based on what the provider reports. They can name the physical control used for a `manual` lock (`thumbturn`, `inside_button`, `keypad_lock_button`, `mechanical_key`, `interior_handle`, `exterior_handle`, `request_to_exit`) and the side of the door it came from (`inside` or `outside`). For example, an access code is labeled `outside`. Omitted when there are no labels, including for `remote` and `automatic` locks.',
    ),
}).describe(`
  ---
  route_path: /locks
  ---
  A [lock](https://www.seam.co/docs/low-level-apis/smart-locks) was locked.
`)

export type LockLockedEvent = z.infer<typeof lock_locked_event>

export const lock_unlocked_event = device_event.extend({
  event_type: z.literal('lock.unlocked'),
  access_code_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the access code that was used to unlock the affected device.',
    ),
  code: z.string().optional().describe(`
      Code (PIN) that was used to unlock the affected device, if known. Taken from the matched managed or unmanaged access code, or from the code reported by the provider when no access code matched.
    `),
  access_code_is_managed: z
    .boolean()
    .optional()
    .describe(
      'Whether the access code is managed by Seam (true) or unmanaged (false). Only present when access_code_id is set.',
    ),
  action_attempt_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the Seam action attempt that triggered this unlock. Present only when the unlock was initiated through Seam (via an `UNLOCK_DOOR` action attempt).',
    ),
  method: lock_method.describe(
    'Method by which the lock was unlocked. `keycode`: an [access code](https://www.seam.co/docs/low-level-apis/smart-locks/access-codes) was used (see `access_code_id`). `manual`: a physical action such as a thumbturn or handle press. `remote`: a remote action via an app, Bluetooth, or the Seam API (see `action_attempt_id` if Seam-initiated; see `is_via_bluetooth` or `is_via_nfc` for the transport). `automatic`: triggered automatically, for example by a time-based schedule. `unknown`: could not be determined.',
  ),
  user_identity_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the user identity associated with the unlock event.
    `),
  acs_system_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS system associated with the unlock event.
    `),
  acs_user_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS user associated with the unlock event.
    `),
  acs_entrance_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS entrance associated with the unlock event.
    `),
  device_id: z
    .string()
    .uuid()
    .optional()
    .describe('ID of the affected device.'),
  is_via_bluetooth: z.boolean().optional().describe(`
      Whether the unlock action was performed over Bluetooth by a remote client (such as the provider's mobile app), rather than a direct physical interaction or a Seam-initiated remote action.
    `),
  is_via_nfc: z.boolean().optional().describe(`
      Whether the unlock action was performed by an NFC credential tap (such as an Apple Home Key or an NFC key fob) presented to the lock, rather than a direct physical interaction or a Seam-initiated remote action.
    `),
  actuation_labels: z
    .array(lock_actuation_label)
    .optional()
    .describe(
      'Labels describing how the lock was unlocked, based on what the provider reports. They can name the physical control used for a `manual` unlock (`thumbturn`, `inside_button`, `keypad_lock_button`, `mechanical_key`, `interior_handle`, `exterior_handle`, `request_to_exit`) and the side of the door it came from (`inside` or `outside`). For example, an access code is labeled `outside`. Omitted when there are no labels, including for `remote` and `automatic` unlocks.',
    ),
}).describe(`
  ---
  route_path: /locks
  ---
  A [lock](https://www.seam.co/docs/low-level-apis/smart-locks) was unlocked.
`)

export type LockUnlockedEvent = z.infer<typeof lock_unlocked_event>

export const lock_access_denied_event = device_event.extend({
  event_type: z.literal('lock.access_denied'),
  access_code_id: z
    .string()
    .uuid()
    .optional()
    .describe('ID of the access code that was used in the unlock attempts.'),
  user_identity_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the user identity associated with the access-denied event.
    `),
  acs_system_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS system associated with the access-denied event.
    `),
  acs_user_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS user associated with the access-denied event.
    `),
  acs_entrance_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the ACS entrance associated with the access-denied event.
    `),
  device_id: z
    .string()
    .uuid()
    .optional()
    .describe('ID of the affected device.'),
  reason: z
    .object({
      reason_code: lock_access_denied_reason,
      message: z
        .string()
        .describe('Human-readable explanation of why access was denied.'),
    })
    .optional()
    .describe(
      'Why access was denied, when the provider reports a determinable cause. Omitted when unknown.',
    ),
}).describe(`
  ---
  route_path: /locks
  ---
  The [lock](https://www.seam.co/docs/low-level-apis/smart-locks) denied access to a user after one or more consecutive invalid attempts to unlock the device.
`)

export type LockAccessDeniedEvent = z.infer<typeof lock_access_denied_event>

export const lock_jammed_event = device_event.extend({
  event_type: z.literal('lock.jammed'),
  action_attempt_id: z
    .string()
    .uuid()
    .optional()
    .describe(
      'ID of the Seam action attempt that failed because the lock jammed. Present only when the jam was reported in response to a `LOCK_DOOR` or `UNLOCK_DOOR` action attempt.',
    ),
}).describe(`
  ---
  route_path: /locks
  ---
  The [lock](https://www.seam.co/docs/low-level-apis/smart-locks) reported that its bolt is jammed.
`)

export type LockJammedEvent = z.infer<typeof lock_jammed_event>

export const lock_door_opened_event = device_event.extend({
  event_type: z.literal('lock.door_opened'),
}).describe(`
  ---
  route_path: /locks
  ---
  The door sensor of the [lock](https://www.seam.co/docs/low-level-apis/smart-locks) reported that the door was opened.
`)

export type LockDoorOpenedEvent = z.infer<typeof lock_door_opened_event>

export const lock_door_closed_event = device_event.extend({
  event_type: z.literal('lock.door_closed'),
}).describe(`
  ---
  route_path: /locks
  ---
  The door sensor of the [lock](https://www.seam.co/docs/low-level-apis/smart-locks) reported that the door was closed.
`)

export type LockDoorClosedEvent = z.infer<typeof lock_door_closed_event>

export const thermostat_climate_preset_activated_event = device_event.extend({
  event_type: z.literal('thermostat.climate_preset_activated'),
  thermostat_schedule_id: z
    .string()
    .uuid()
    .nullable()
    .describe(
      'ID of the thermostat schedule that prompted the affected climate preset to be activated.',
    ),
  climate_preset_key: z
    .string()
    .describe('Key of the climate preset that was activated.'),
  is_fallback_climate_preset: z
    .boolean()
    .describe(
      'Indicates whether the climate preset that was activated is the fallback climate preset for the thermostat.',
    ),
}).describe(`
  ---
  route_path: /thermostats
  ---
  A thermostat [climate preset](https://www.seam.co/docs/capability-guides/thermostats/creating-and-managing-climate-presets) was activated.
`)

export type ThermostatClimatePresetActivatedEvent = z.infer<
  typeof thermostat_climate_preset_activated_event
>

export const thermostat_schedule_climate_preset_activation_may_fail_event =
  device_event
    .extend({
      event_type: z.literal(
        'thermostat_schedule.climate_preset_activation_may_fail',
      ),
      thermostat_schedule_id: z
        .string()
        .uuid()
        .describe(
          'ID of the thermostat schedule whose climate preset activation may fail.',
        ),
      thermostat_schedule_starts_at: datetime.describe(
        'Date and time at which the thermostat schedule starts, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.',
      ),
      thermostat_schedule_ends_at: datetime.describe(
        'Date and time at which the thermostat schedule ends, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format.',
      ),
    })
    .extend(device_event_issue_properties).describe(`
  ---
  route_path: /thermostats
  ---
  A [thermostat](https://www.seam.co/docs/capability-guides/thermostats) may fail to activate a [climate preset](https://www.seam.co/docs/capability-guides/thermostats/creating-and-managing-climate-presets) when a [thermostat schedule](https://www.seam.co/docs/capability-guides/thermostats/creating-and-managing-thermostat-schedules) starts or ends, because the thermostat was offline shortly before the scheduled time. While the thermostat stays offline, the thermostat schedule carries a \`climate_preset_activation_may_fail\` warning until the scheduled time.
`)

export type ThermostatScheduleClimatePresetActivationMayFailEvent = z.infer<
  typeof thermostat_schedule_climate_preset_activation_may_fail_event
>

export const thermostat_manually_adjusted_method = z
  .enum(['seam', 'external'])
  .describe(
    'Method used to adjust the affected thermostat manually. `seam` indicates that the Seam API, Seam CLI, or Seam Console was used to adjust the thermostat.',
  )

export const thermostat_manually_adjusted_event = device_event
  .extend({
    event_type: z.literal('thermostat.manually_adjusted'),
    method: thermostat_manually_adjusted_method,
  })
  .merge(
    climate_setting.pick({
      fan_mode_setting: true,
      hvac_mode_setting: true,
      cooling_set_point_celsius: true,
      heating_set_point_celsius: true,
      cooling_set_point_fahrenheit: true,
      heating_set_point_fahrenheit: true,
    }),
  ).describe(`
    ---
    route_path: /thermostats
    ---
    A [thermostat](https://www.seam.co/docs/capability-guides/thermostats) was adjusted manually.
  `)

export type ThermostatManuallyAdjustedEvent = z.infer<
  typeof thermostat_manually_adjusted_event
>

export const temperature_threshold_exceeded_event = device_event.extend({
  event_type: z.literal('thermostat.temperature_threshold_exceeded'),
  temperature_celsius: z
    .number()
    .describe('Temperature, in °C, reported by the affected thermostat.'),
  temperature_fahrenheit: z
    .number()
    .describe('Temperature, in °F, reported by the affected thermostat.'),
  upper_limit_celsius: z
    .number()
    .nullable()
    .describe('Upper temperature limit, in °C, defined by the set threshold.'),
  upper_limit_fahrenheit: z
    .number()
    .nullable()
    .describe('Upper temperature limit, in °F, defined by the set threshold.'),
  lower_limit_celsius: z
    .number()
    .nullable()
    .describe('Lower temperature limit, in °C, defined by the set threshold.'),
  lower_limit_fahrenheit: z
    .number()
    .nullable()
    .describe('Lower temperature limit, in °F, defined by the set threshold.'),
}).describe(`
  ---
  route_path: /thermostats
  ---
  A [thermostat's](https://www.seam.co/docs/capability-guides/thermostats) temperature reading exceeded the set [threshold](https://www.seam.co/docs/capability-guides/thermostats/setting-and-monitoring-temperature-thresholds).
`)

export type TemperatureThresholdExceededEvent = z.infer<
  typeof temperature_threshold_exceeded_event
>

export const temperature_threshold_no_longer_exceeded_event =
  device_event.extend({
    event_type: z.literal(
      'thermostat.temperature_threshold_no_longer_exceeded',
    ),
    temperature_celsius: z
      .number()
      .describe('Temperature, in °C, reported by the affected thermostat.'),
    temperature_fahrenheit: z
      .number()
      .describe('Temperature, in °F, reported by the affected thermostat.'),
    upper_limit_celsius: z
      .number()
      .nullable()
      .describe(
        'Upper temperature limit, in °C, defined by the set threshold.',
      ),
    upper_limit_fahrenheit: z
      .number()
      .nullable()
      .describe(
        'Upper temperature limit, in °F, defined by the set threshold.',
      ),
    lower_limit_celsius: z
      .number()
      .nullable()
      .describe(
        'Lower temperature limit, in °C, defined by the set threshold.',
      ),
    lower_limit_fahrenheit: z
      .number()
      .nullable()
      .describe(
        'Lower temperature limit, in °F, defined by the set threshold.',
      ),
  }).describe(`
    ---
    route_path: /thermostats
    ---
    A [thermostat's](https://www.seam.co/docs/capability-guides/thermostats) temperature reading no longer exceeds the set [threshold](https://www.seam.co/docs/capability-guides/thermostats/setting-and-monitoring-temperature-thresholds).
  `)

export type TemperatureThresholdNoLongerExceededEvent = z.infer<
  typeof temperature_threshold_no_longer_exceeded_event
>

export const temperature_reached_set_point_event = device_event.extend({
  event_type: z.literal('thermostat.temperature_reached_set_point'),
  temperature_celsius: z
    .number()
    .describe('Temperature, in °C, reported by the affected thermostat.'),
  temperature_fahrenheit: z
    .number()
    .describe('Temperature, in °F, reported by the affected thermostat.'),
  desired_temperature_celsius: z
    .number()
    .optional()
    .describe(
      "Desired temperature, in °C, defined by the affected thermostat's cooling or heating set point.",
    ),
  desired_temperature_fahrenheit: z
    .number()
    .optional()
    .describe(
      "Desired temperature, in °F, defined by the affected thermostat's cooling or heating set point.",
    ),
}).describe(`
  ---
  route_path: /thermostats
  ---
  A [thermostat's](https://www.seam.co/docs/capability-guides/thermostats) temperature reading is within 1 °C of the configured cooling or heating [set point](https://www.seam.co/docs/capability-guides/thermostats/understanding-thermostat-concepts/set-points).
`)

export type TemperatureReachedSetPointEvent = z.infer<
  typeof temperature_reached_set_point_event
>

export const temperature_changed_event = device_event.extend({
  event_type: z.literal('thermostat.temperature_changed'),
  temperature_celsius: z
    .number()
    .describe('Temperature, in °C, reported by the affected thermostat.'),
  temperature_fahrenheit: z
    .number()
    .describe('Temperature, in °F, reported by the affected thermostat.'),
}).describe(`
  ---
  route_path: /thermostats
  ---
  A [thermostat's](https://www.seam.co/docs/capability-guides/thermostats) reported temperature changed by at least 1 °C.
`)

export type TemperatureChangedEvent = z.infer<typeof temperature_changed_event>

export const pool_temperature_reached_set_point_event = device_event.extend({
  event_type: z.literal('pool.temperature_reached_set_point'),
  temperature_celsius: z
    .number()
    .describe(
      'Water temperature, in °C, reported by the affected pool or spa.',
    ),
  temperature_fahrenheit: z
    .number()
    .describe(
      'Water temperature, in °F, reported by the affected pool or spa.',
    ),
  desired_temperature_celsius: z
    .number()
    .describe(
      'Desired water temperature, in °C, defined by the heating set point of the affected pool or spa.',
    ),
  desired_temperature_fahrenheit: z
    .number()
    .describe(
      'Desired water temperature, in °F, defined by the heating set point of the affected pool or spa.',
    ),
}).describe(`
  ---
  route_path: /pools
  ---
  A heated pool or spa reached its heating set point: heating is on and the water temperature is within 1 °C of the set point or above it. Fires once per heating set point. It fires again only after heating is turned off and on again, or the heating set point changes.
`)

export type PoolTemperatureReachedSetPointEvent = z.infer<
  typeof pool_temperature_reached_set_point_event
>

export const pool_manually_adjusted_event = device_event.extend({
  event_type: z.literal('pool.manually_adjusted'),
  controller_mode: temperature_controller_mode
    .optional()
    .describe(
      'New heating mode of the affected pool or spa. Present only if the mode changed.',
    ),
  heating_set_point_celsius: z
    .number()
    .optional()
    .describe(
      'New heating set point, in °C, of the affected pool or spa. Present only if the set point changed.',
    ),
  heating_set_point_fahrenheit: z
    .number()
    .optional()
    .describe(
      'New heating set point, in °F, of the affected pool or spa. Present only if the set point changed.',
    ),
}).describe(`
  ---
  route_path: /pools
  ---
  The heating mode or heating set point of a pool or spa was changed outside Seam, such as in the manufacturer's app or at the controller. Changes made through \`/pools/heat\`, \`/pools/turn_off\`, or a reservation automation do not emit this event.
`)

export type PoolManuallyAdjustedEvent = z.infer<
  typeof pool_manually_adjusted_event
>

export const device_switched_on_event = device_event.extend({
  event_type: z.literal('device.switched_on'),
  action_attempt_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the action attempt that switched the device on. Present only when the change was made through Seam.
    `),
}).describe(`
  ---
  route_path: /devices
  undocumented: Unreleased.
  ---
  A device was switched on, through Seam or outside Seam.
`)

export type DeviceSwitchedOnEvent = z.infer<typeof device_switched_on_event>

export const device_switched_off_event = device_event.extend({
  event_type: z.literal('device.switched_off'),
  action_attempt_id: z.string().uuid().optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      ID of the action attempt that switched the device off. Present only when the change was made through Seam.
    `),
}).describe(`
  ---
  route_path: /devices
  undocumented: Unreleased.
  ---
  A device was switched off, through Seam or outside Seam, or its own timer switched it off.
`)

export type DeviceSwitchedOffEvent = z.infer<typeof device_switched_off_event>

export const device_name_changed_event = device_event.extend({
  event_type: z.literal('device.name_changed'),
  device_name: z.string().describe('The new name of the affected device.'),
}).describe(`
  ---
  route_path: /devices
  ---
  The name of a device was changed.
`)

export type DeviceNameChangedEvent = z.infer<typeof device_name_changed_event>

const camera_event_media_capabilities = {
  can_get_image: z
    .boolean()
    .optional()
    .describe(
      'Whether a representative still image was expected to be retrievable when the event occurred. False when images are normally supported but known to be unavailable; omitted when unsupported or not expected.',
    ),
  can_get_clip: z
    .boolean()
    .optional()
    .describe(
      'Whether a video clip was expected to be retrievable when the event occurred. False when clips are normally supported but known to be unavailable; omitted when unsupported or not expected.',
    ),
}

export const camera_activated_event = device_event.extend({
  ...camera_event_media_capabilities,
  event_type: z.literal('camera.activated'),
  is_motion_detected: z
    .boolean()
    .optional()
    .describe('Whether motion detection activated the camera, if known.'),
  detected_objects: z
    .array(z.enum(['human', 'vehicle', 'package']))
    .optional()
    .describe(
      'Unique objects detected by the camera. Omitted when no recognized object type was detected.',
    ),
  image_url: z.string().url().optional().describe(`
    ---
    deprecated: Use \`/cameras/get_image\` with \`event_id\` instead.
    ---
    URL to a thumbnail image captured at the time of activation.
  `),
  video_url: z.string().url().optional().describe(`
    ---
    deprecated: Use \`/cameras/get_clip\` with \`event_id\` instead.
    ---
    URL to a short video clip captured at the time of activation.
  `),
  media_ids: z.array(z.string().uuid()).optional().describe(`
    ---
    deprecated: Use \`/cameras/get_image\` or \`/cameras/get_clip\` with \`event_id\` instead.
    ---
    IDs of the media, such as a video clip and a thumbnail image, captured for this activation. Use \`/media/get\` to retrieve each one.
  `),
}).describe(`
  ---
  route_path: /devices
  ---
  A camera was activated, for example, by motion detection. For Ring cameras, this event is available only in the Seam Console, not through the API or webhooks.
`)

export type CameraActivatedEvent = z.infer<typeof camera_activated_event>

export const device_doorbell_rang_event = device_event.extend({
  ...camera_event_media_capabilities,
  event_type: z.literal('device.doorbell_rang'),
  image_url: z.string().url().optional().describe(`
    ---
    deprecated: Use \`/cameras/get_image\` with \`event_id\` instead.
    ---
    URL to a thumbnail image captured at the time the doorbell was pressed.
  `),
  video_url: z.string().url().optional().describe(`
    ---
    deprecated: Use \`/cameras/get_clip\` with \`event_id\` instead.
    ---
    URL to a short video clip captured at the time the doorbell was pressed.
  `),
  media_ids: z.array(z.string().uuid()).optional().describe(`
    ---
    deprecated: Use \`/cameras/get_image\` or \`/cameras/get_clip\` with \`event_id\` instead.
    ---
    IDs of the media, such as a video clip and a thumbnail image, captured when the doorbell was pressed. Use \`/media/get\` to retrieve each one.
  `),
}).describe(`
  ---
  route_path: /devices
  ---
  A doorbell button was pressed on a device. For Ring cameras, this event is available only in the Seam Console, not through the API or webhooks.
`)

export type DeviceDoorbellRangEvent = z.infer<typeof device_doorbell_rang_event>

export const device_events = [
  device_connected_event,
  device_added_event,
  device_converted_to_unmanaged_event,
  unmanaged_device_converted_to_managed_event,
  unmanaged_device_connected_event,
  device_disconnected_event,
  unmanaged_device_disconnected_event,
  device_tampered_event,
  sensor_smoking_detected_event,
  device_low_battery_event,
  device_battery_status_changed_event,
  device_removed_event,
  device_deleted_event,
  device_third_party_integration_detected_event,
  device_third_party_integration_no_longer_detected_event,
  device_salto_privacy_mode_activated_event,
  device_salto_privacy_mode_deactivated_event,
  device_connection_became_flaky_event,
  device_connection_stabilized_event,
  device_error_subscription_required_event,
  device_error_subscription_required_resolved_event,
  device_accessory_keypad_connected_event,
  device_accessory_keypad_disconnected_event,
  noise_sensor_noise_threshold_triggered_event,
  lock_locked_event,
  lock_unlocked_event,
  lock_access_denied_event,
  lock_jammed_event,
  lock_door_opened_event,
  lock_door_closed_event,
  thermostat_climate_preset_activated_event,
  thermostat_manually_adjusted_event,
  thermostat_schedule_climate_preset_activation_may_fail_event,
  temperature_threshold_exceeded_event,
  temperature_threshold_no_longer_exceeded_event,
  temperature_reached_set_point_event,
  temperature_changed_event,
  pool_temperature_reached_set_point_event,
  pool_manually_adjusted_event,
  device_switched_on_event,
  device_switched_off_event,
  device_name_changed_event,
  camera_activated_event,
  device_doorbell_rang_event,
] as const
