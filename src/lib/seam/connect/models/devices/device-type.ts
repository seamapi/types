import * as z from 'zod/v3'

export const LOCK_DEVICE_TYPE = {
  AKUVOX_LOCK: 'akuvox_lock',
  /** @deprecated Use YALE_ACCESS_LOCK or YALE_HOME_LOCK. */
  AUGUST_LOCK: 'august_lock',
  BRIVO_ACCESS_POINT: 'brivo_access_point',
  BUTTERFLYMX_PANEL: 'butterflymx_panel',
  AVIGILON_ALTA_ENTRY: 'avigilon_alta_entry',
  DOORKING_LOCK: 'doorking_lock',
  GENIE_DOOR: 'genie_door',
  IGLOO_LOCK: 'igloo_lock',
  LINEAR_LOCK: 'linear_lock',
  LOCKLY_LOCK: 'lockly_lock',
  KWIKSET_LOCK: 'kwikset_lock',
  NUKI_LOCK: 'nuki_lock',
  SALTO_LOCK: 'salto_lock',
  SCHLAGE_LOCK: 'schlage_lock',
  SMARTTHINGS_LOCK: 'smartthings_lock',
  WYZE_LOCK: 'wyze_lock',
  /** @deprecated Use YALE_ACCESS_LOCK or YALE_HOME_LOCK. */
  YALE_LOCK: 'yale_lock',
  YALE_ACCESS_LOCK: 'yale_access_lock',
  YALE_HOME_LOCK: 'yale_home_lock',
  YALE_CONNECT_LOCK: 'yale_connect_lock',
  TWO_N_INTERCOM: 'two_n_intercom',
  CONTROLBYWEB_DEVICE: 'controlbyweb_device',
  TTLOCK_LOCK: 'ttlock_lock',
  IGLOOHOME_LOCK: 'igloohome_lock',
  FOUR_SUITES_DOOR: 'four_suites_door',
  DORMAKABA_ORACODE_DOOR: 'dormakaba_oracode_door',
  DORMAKABA_LYAZON_LOCK: 'dormakaba_lyazon_lock',
  TEDEE_LOCK: 'tedee_lock',
  AKILES_LOCK: 'akiles_lock',
  ULTRALOQ_LOCK: 'ultraloq_lock',
  YACAN_LOCK: 'yacan_lock',
  KEYINCODE_LOCK: 'keyincode_lock',
  OMNITEC_LOCK: 'omnitec_lock',
  KISI_LOCK: 'kisi_lock',
  AQARA_LOCK: 'aqara_lock',
  TUYA_LOCK: 'tuya_lock',
  EUFY_LOCK: 'eufy_lock',
} as const

type LockDeviceTypeFromMapping =
  (typeof LOCK_DEVICE_TYPE)[keyof typeof LOCK_DEVICE_TYPE]

export const LOCK_DEVICE_TYPE_LIST = Object.values(
  LOCK_DEVICE_TYPE,
) as LockDeviceTypeFromMapping[]

export const lock_device_type = z.enum(
  Object.values(LOCK_DEVICE_TYPE) as [LockDeviceTypeFromMapping],
).describe(`Device type for smartlocks.
          `)

export type LockDeviceType = z.infer<typeof lock_device_type>

export const KEY_DEVICE_TYPE = {
  KEYNEST_KEY: 'keynest_key',
} as const

type KeyDeviceTypeFromMapping =
  (typeof KEY_DEVICE_TYPE)[keyof typeof KEY_DEVICE_TYPE]

export const KEY_DEVICE_TYPE_LIST = Object.values(KEY_DEVICE_TYPE)

export const key_device_type = z.enum(
  Object.values(KEY_DEVICE_TYPE) as [KeyDeviceTypeFromMapping],
).describe(`Device type for keys.
          `)

export type KeyDeviceType = z.infer<typeof key_device_type>

export const NOISE_SENSOR_DEVICE_TYPE = {
  NOISEAWARE_ACTIVITY_ZONE: 'noiseaware_activity_zone',
  MINUT_SENSOR: 'minut_sensor',
} as const

type NoiseSensorDeviceTypeFromMapping =
  (typeof NOISE_SENSOR_DEVICE_TYPE)[keyof typeof NOISE_SENSOR_DEVICE_TYPE]

export const NOISE_SENSOR_DEVICE_TYPE_LIST = Object.values(
  NOISE_SENSOR_DEVICE_TYPE,
) as NoiseSensorDeviceTypeFromMapping[]

export const noise_sensor_device_type = z.enum(
  Object.values(NOISE_SENSOR_DEVICE_TYPE) as [NoiseSensorDeviceTypeFromMapping],
).describe(`Device type for noise sensors.
          `)

export type NoiseSensorDeviceType = z.infer<typeof noise_sensor_device_type>

export const THERMOSTAT_DEVICE_TYPE = {
  ECOBEE_THERMOSTAT: 'ecobee_thermostat',
  NEST_THERMOSTAT: 'nest_thermostat',
  HONEYWELL_RESIDEO_THERMOSTAT: 'honeywell_resideo_thermostat',
  TADO_THERMOSTAT: 'tado_thermostat',
  SENSI_THERMOSTAT: 'sensi_thermostat',
  SENSIBO_THERMOSTAT: 'sensibo_thermostat',
  CIELO_THERMOSTAT: 'cielo_thermostat',
  HONEYWELL_TCC_THERMOSTAT: 'honeywell_tcc_thermostat',
  NEXIA_THERMOSTAT: 'nexia_thermostat',
  MYSA_THERMOSTAT: 'mysa_thermostat',
  SMARTTHINGS_THERMOSTAT: 'smartthings_thermostat',
  TUYA_THERMOSTAT: 'tuya_thermostat',
} as const

type ThermostatDeviceTypeFromMapping =
  (typeof THERMOSTAT_DEVICE_TYPE)[keyof typeof THERMOSTAT_DEVICE_TYPE]

export const THERMOSTAT_DEVICE_TYPE_LIST = Object.values(
  THERMOSTAT_DEVICE_TYPE,
) as ThermostatDeviceTypeFromMapping[]

export const thermostat_device_type = z.enum(
  Object.values(THERMOSTAT_DEVICE_TYPE) as [ThermostatDeviceTypeFromMapping],
).describe(`Device type for thermostats.
          `)

export type ThermostatDeviceType = z.infer<typeof thermostat_device_type>

export const PHONE_DEVICE_TYPE = {
  IOS_PHONE: 'ios_phone',
  ANDROID_PHONE: 'android_phone',
} as const

type PhoneDeviceTypeFromMapping =
  (typeof PHONE_DEVICE_TYPE)[keyof typeof PHONE_DEVICE_TYPE]

export const PHONE_DEVICE_TYPE_LIST = Object.values(
  PHONE_DEVICE_TYPE,
) as PhoneDeviceTypeFromMapping[]

export const phone_device_type = z.enum(
  Object.values(PHONE_DEVICE_TYPE_LIST) as [PhoneDeviceTypeFromMapping],
).describe(`Device type for phones.
          `)

export type PhoneDeviceType = z.infer<typeof phone_device_type>

export const CAMERA_DEVICE_TYPE = {
  RING_CAMERA: 'ring_camera',
  TAPO_CAMERA: 'tapo_camera',
  ARLO_CAMERA: 'arlo_camera',
  REOLINK_CAMERA: 'reolink_camera',
  HIKVISION_CAMERA: 'hikvision_camera',
  HIKVISION_NVR_CAMERA: 'hikvision_nvr_camera',
  UNIFI_PROTECT_CAMERA: 'unifi_protect_camera',
} as const

type CameraDeviceTypeFromMapping =
  (typeof CAMERA_DEVICE_TYPE)[keyof typeof CAMERA_DEVICE_TYPE]

export const CAMERA_DEVICE_TYPE_LIST = Object.values(CAMERA_DEVICE_TYPE)

export const camera_device_type = z
  .enum(Object.values(CAMERA_DEVICE_TYPE) as [CameraDeviceTypeFromMapping])
  .describe('Device type for cameras.')

export type CameraDeviceType = z.infer<typeof camera_device_type>

export const SPEAKER_DEVICE_TYPE = {
  SONOS_SPEAKER: 'sonos_speaker',
} as const

type SpeakerDeviceTypeFromMapping =
  (typeof SPEAKER_DEVICE_TYPE)[keyof typeof SPEAKER_DEVICE_TYPE]

export const SPEAKER_DEVICE_TYPE_LIST = Object.values(SPEAKER_DEVICE_TYPE)

export const speaker_device_type = z
  .enum(Object.values(SPEAKER_DEVICE_TYPE) as [SpeakerDeviceTypeFromMapping])
  .describe('Device type for speakers.')

export type SpeakerDeviceType = z.infer<typeof speaker_device_type>

export const SENSOR_DEVICE_TYPE = {
  ALERTIFY_SENSOR: 'alertify_sensor',
} as const

type SensorDeviceTypeFromMapping =
  (typeof SENSOR_DEVICE_TYPE)[keyof typeof SENSOR_DEVICE_TYPE]

export const SENSOR_DEVICE_TYPE_LIST = Object.values(SENSOR_DEVICE_TYPE)

export const sensor_device_type = z
  .enum(Object.values(SENSOR_DEVICE_TYPE) as [SensorDeviceTypeFromMapping])
  .describe('Device type for environmental sensors.')

export type SensorDeviceType = z.infer<typeof sensor_device_type>
export const POOL_CONTROLLER_DEVICE_TYPE = {
  HAYWARD_POOL_CONTROLLER: 'hayward_pool_controller',
  JANDY_POOL_CONTROLLER: 'jandy_pool_controller',
  PENTAIR_POOL_CONTROLLER: 'pentair_pool_controller',
} as const

export const POOL_CONTROLLER_DEVICE_TYPE_LIST = Object.values(
  POOL_CONTROLLER_DEVICE_TYPE,
)

export const POOL_DEVICE_TYPE = {
  ...POOL_CONTROLLER_DEVICE_TYPE,
  HAYWARD_POOL: 'hayward_pool',
  JANDY_POOL: 'jandy_pool',
  PENTAIR_POOL: 'pentair_pool',
} as const

type PoolDeviceTypeFromMapping =
  (typeof POOL_DEVICE_TYPE)[keyof typeof POOL_DEVICE_TYPE]

export const POOL_DEVICE_TYPE_LIST = Object.values(POOL_DEVICE_TYPE)

export const pool_device_type = z
  .enum(Object.values(POOL_DEVICE_TYPE) as [PoolDeviceTypeFromMapping])
  .describe(`Device type for pool controllers, pools, and spas.`)

export type PoolDeviceType = z.infer<typeof pool_device_type>

const RELAY_CONTROLLER_DEVICE_TYPE = {
  SHELLY_RELAY_CONTROLLER: 'shelly_relay_controller',
  TUYA_RELAY_CONTROLLER: 'tuya_relay_controller',
} as const

const RELAY_OUTPUT_DEVICE_TYPE = {
  SHELLY_OUTPUT: 'shelly_output',
  TUYA_OUTPUT: 'tuya_output',
} as const

export const RELAY_CONTROLLER_DEVICE_TYPE_LIST = Object.values(
  RELAY_CONTROLLER_DEVICE_TYPE,
)

export const RELAY_OUTPUT_DEVICE_TYPE_LIST = Object.values(
  RELAY_OUTPUT_DEVICE_TYPE,
)

export const RELAY_DEVICE_TYPE = {
  ...RELAY_CONTROLLER_DEVICE_TYPE,
  ...RELAY_OUTPUT_DEVICE_TYPE,
} as const

type RelayDeviceTypeFromMapping =
  (typeof RELAY_DEVICE_TYPE)[keyof typeof RELAY_DEVICE_TYPE]

// oxlint-disable-next-line seam-custom-lint-rules/no-public-enum -- Approved in #engineering-decisions
export const relay_device_type = z.enum(
  Object.values(RELAY_DEVICE_TYPE) as [RelayDeviceTypeFromMapping],
).describe(`
    ---
    undocumented: Unreleased.
    ---
    Device type for the outputs that a relay switches and for the controllers of relays with more than one output.
    `)

export type RelayDeviceType = z.infer<typeof relay_device_type>

export const any_device_type = z.union([
  lock_device_type,
  key_device_type,
  noise_sensor_device_type,
  thermostat_device_type,
  phone_device_type,
  camera_device_type,
  speaker_device_type,
  sensor_device_type,
  pool_device_type,
  relay_device_type,
])

export type AnyDeviceType = z.infer<typeof any_device_type>
