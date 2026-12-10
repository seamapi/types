import * as z from 'zod/v3'

import type { ProviderCapability } from '../provider-capability.js'
import { device_capability_flags } from './device.js'

export const DEVICE_PROVIDERS = {
  HOTEK: 'hotek',
  DORMAKABA_COMMUNITY: 'dormakaba_community',
  LEGIC_CONNECT: 'legic_connect',
  AKUVOX: 'akuvox',
  AUGUST: 'august',
  AVIGILON_ALTA: 'avigilon_alta',
  BRIVO: 'brivo',
  BUTTERFLYMX: 'butterflymx',
  SCHLAGE: 'schlage',
  SMARTTHINGS: 'smartthings',
  YALE: 'yale',
  YALE_ACCESS: 'yale_access',
  YALE_HOME: 'yale_home',
  GENIE: 'genie',
  DOORKING: 'doorking',
  SALTO: 'salto',
  SALTO_KS: 'salto_ks',
  SALTO_KS_ACCEPT: 'salto_ks_accept',
  LOCKLY: 'lockly',
  TTLOCK: 'ttlock',
  LINEAR: 'linear',
  NOISEAWARE: 'noiseaware',
  NUKI: 'nuki',
  IGLOO: 'igloo',
  KWIKSET: 'kwikset',
  MINUT: 'minut',
  MY_2N: 'my_2n',
  CONTROLBYWEB: 'controlbyweb',
  NEST: 'nest',
  IGLOOHOME: 'igloohome',
  ECOBEE: 'ecobee',
  FOUR_SUITES: 'four_suites',
  DORMAKABA_ORACODE: 'dormakaba_oracode',
  DORMAKABA_ORACODE_IHO: 'dormakaba_oracode_iho',
  DORMAKABA_LYAZON: 'dormakaba_lyazon',
  PTI: 'pti',
  WYZE: 'wyze',
  SEAM_PASSPORT: 'seam_passport',
  VISIONLINE: 'visionline',
  ASSA_ABLOY_CREDENTIAL_SERVICE: 'assa_abloy_credential_service',
  TEDEE: 'tedee',
  HONEYWELL_RESIDEO: 'honeywell_resideo',
  HONEYWELL_TCC: 'honeywell_tcc',
  NEXIA: 'nexia',
  TRANE_HOME: 'trane_home',
  AMERICAN_STANDARD_HOME: 'american_standard_home',
  FIRST_ALERT: 'first_alert',
  LATCH: 'latch',
  AKILES: 'akiles',
  VOSTIO: 'assa_abloy_vostio',
  ASSA_ABLOY_VOSTIO_CREDENTIAL_SERVICE: 'assa_abloy_vostio_credential_service',
  TADO: 'tado',
  SALTO_SPACE: 'salto_space',
  SENSI: 'sensi',
  SENSIBO: 'sensibo',
  CIELO: 'cielo',
  KEYNEST: 'keynest',
  KORELOCK: 'korelock',
  KEYINCODE: 'keyincode',
  DORMAKABA_AMBIANCE: 'dormakaba_ambiance',
  ULTRALOQ: 'ultraloq',
  YACAN: 'yacan',
  DUSAW: 'dusaw',
  SIFELY: 'sifely',
  THIRTY_THREE_LOCK: 'thirty_three_lock',
  RING: 'ring',
  TAPO: 'tapo',
  ARLO: 'arlo',
  REOLINK: 'reolink',
  UNIFI_PROTECT: 'unifi_protect',
  YALE_CONNECT: 'yale_connect',
  ALERTIFY: 'alertify',
  ICAL: 'ical',
  LODGIFY: 'lodgify',
  HOSTAWAY: 'hostaway',
  GUESTY: 'guesty',
  ACUITY_SCHEDULING: 'acuity_scheduling',
  OMNITEC: 'omnitec',
  KISI: 'kisi',
  AQARA: 'aqara',
  EUFY: 'eufy',
  SONOS: 'sonos',
  HAYWARD_OMNILOGIC: 'hayward_omnilogic',
  JANDY_IAQUALINK: 'jandy_iaqualink',
  PENTAIR_INTELLICENTER: 'pentair_intellicenter',
  HIKVISION: 'hikvision',
  TUYA: 'tuya',
} as const

export type DeviceProviderName =
  (typeof DEVICE_PROVIDERS)[keyof typeof DEVICE_PROVIDERS]

export const ALL_DEVICE_PROVIDERS: [
  DeviceProviderName,
  ...DeviceProviderName[],
] = Object.values(DEVICE_PROVIDERS) as any

export type ProviderCategory = keyof typeof PROVIDER_CATEGORY_MAP

export const PROVIDER_CATEGORY_MAP = {
  stable: [
    'august',
    'brivo',
    'schlage',
    'smartthings',
    'yale',
    'nuki',
    'salto_ks',
    'salto_space',
    'minut',
    'my_2n',
    'kwikset',
    'ttlock',
    'noiseaware',
    'igloohome',
    'ecobee',
    'lockly',
    'wyze',
    'nest',
    'tedee',
    'honeywell_resideo',
    'first_alert',
    'visionline',
    'assa_abloy_credential_service',
    'dormakaba_ambiance',
    'latch',
    'akiles',
    'sensi',
    'sensibo',
    'tado',
    'cielo',
    'nexia',
    'trane_home',
    'american_standard_home',
    'assa_abloy_vostio',
    'avigilon_alta',
    'kisi',
    'keynest',
    'hotek',
    'ultraloq',
    'dormakaba_oracode',
    'ring',
    'tapo',
    'arlo',
    'reolink',
    'unifi_protect',
    'korelock',
    'keyincode',
    'omnitec',
    'dusaw',
    'thirty_three_lock',
    'yacan',
    'hayward_omnilogic',
    'jandy_iaqualink',
    'pentair_intellicenter',
    'hikvision',
  ],

  consumer_smartlocks: [
    'akiles',
    'august',
    'schlage',
    'yale',
    'smartthings',
    'nuki',
    'ttlock',
    'kwikset',
    'igloohome',
    'wyze',
    'lockly',
    'tedee',
    'ultraloq',
    'dormakaba_oracode',
    'korelock',
    'dusaw',
    'keyincode',
    'thirty_three_lock',
    'yacan',
  ],

  beta: [
    'salto_ks_accept',
    'aqara',
    'tapo',
    'arlo',
    'sifely',
    'reolink',
    'unifi_protect',
    'yale_connect',
    'alertify',
    'tuya',
    'dormakaba_lyazon',
  ],

  thermostats: [
    'ecobee',
    'nest',
    'sensi',
    'honeywell_resideo',
    'first_alert',
    'tado',
    'sensibo',
    'cielo',
    'honeywell_tcc',
    'nexia',
    'trane_home',
    'american_standard_home',
  ],
  noise_sensors: ['minut', 'noiseaware'],
  access_control_systems: [
    'brivo',
    'visionline',
    'assa_abloy_credential_service',
    'latch',
    'salto_ks',
    'assa_abloy_vostio',
    'salto_space',
    'dormakaba_ambiance',
    'dormakaba_community',
    'legic_connect',
    'hotek',
    'hikvision',
  ],

  cameras: ['ring', 'tapo', 'arlo', 'reolink', 'unifi_protect'],

  connectors: ['ical', 'lodgify', 'hostaway', 'guesty', 'acuity_scheduling'],

  internal_beta: ALL_DEVICE_PROVIDERS,
} as const satisfies Record<string, readonly DeviceProviderName[]>

export const PROVIDER_CATEGORIES: [ProviderCategory, ...ProviderCategory[]] =
  Object.keys(PROVIDER_CATEGORY_MAP) as any

export const PUBLIC_PROVIDER_CATEGORIES: typeof PROVIDER_CATEGORIES =
  PROVIDER_CATEGORIES.filter((category) => category !== 'internal_beta') as any

export const device_provider = z
  .object({
    device_provider_name: z
      .enum(ALL_DEVICE_PROVIDERS)
      .describe('Name of the device provider.'),
    display_name: z.string().describe('Display name for the device provider.'),
    image_url: z.string().describe('Image URL for the device provider.'),
    provider_categories: z
      .array(z.enum(PUBLIC_PROVIDER_CATEGORIES))
      .describe(
        'List of provider categories to which the device provider belongs, such as `stable`, `consumer_smartlocks`, `thermostats`, and so on.',
      ),
  })
  .extend(device_capability_flags.shape).describe(`
    ---
    route_path: /devices
    ---
  `)

export type DeviceProvider = z.infer<typeof device_provider>

export const PROVIDER_CATEGORY_CAPABILITY_MAP: Record<
  ProviderCategory,
  ProviderCapability[]
> = {
  stable: ['lock', 'thermostat', 'noise_sensor', 'access_control'],
  consumer_smartlocks: ['lock'],
  beta: ['lock', 'thermostat', 'noise_sensor', 'access_control', 'camera'],
  thermostats: ['thermostat'],
  noise_sensors: ['noise_sensor'],
  access_control_systems: ['access_control'],
  cameras: ['camera'],
  connectors: [],
  internal_beta: [
    'lock',
    'thermostat',
    'noise_sensor',
    'access_control',
    'camera',
    'speaker',
    'pool',
  ],
}
