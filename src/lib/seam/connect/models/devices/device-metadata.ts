import * as z from 'zod/v3'

export const dormakaba_oracode_time_slot = z
  .object({
    name: z
      .string()
      .optional()
      .describe(`Name of a time slot for a dormakaba Oracode device.`),
    prefix: z
      .number()
      .optional()
      .describe(`Prefix for a time slot for a dormakaba Oracode device.`),
    check_in_time: z
      .string()
      .optional()
      .describe(
        `Check in time for a time slot for a dormakaba Oracode device.`,
      ),
    check_out_time: z
      .string()
      .optional()
      .describe(
        `Checkout time for a time slot for a dormakaba Oracode device.`,
      ),

    is_24_hour: z
      .boolean()
      .optional()
      .describe(
        `Indicates whether a time slot for a dormakaba Oracode device is a 24-hour time slot.`,
      ),
    is_biweekly_mode: z
      .boolean()
      .optional()
      .describe(
        `Indicates whether a time slot for a dormakaba Oracode device is in biweekly mode.`,
      ),
    is_one_shot: z
      .boolean()
      .optional()
      .describe(
        `Indicates whether a time slot for a dormakaba Oracode device is a one-shot time slot.`,
      ),
    is_master: z
      .boolean()
      .optional()
      .describe(
        `Indicates whether a time slot for a dormakaba Oracode device is a master time slot.`,
      ),

    dormakaba_oracode_user_level_prefix: z
      .number()
      .optional()
      .describe(`Prefix for a user level for a dormakaba Oracode device.`),
    dormakaba_oracode_user_level_id: z
      .string()
      .uuid()
      .optional()
      .describe(`ID of a user level for a dormakaba Oracode device.`),
  })
  .partial()
  .describe(`Time slot for a dormakaba Oracode device.`)

export const device_metadata = z
  .object({
    august_metadata: z
      .object({
        lock_id: z
          .string()
          .optional()
          .describe(`Lock ID for an August device.`),
        lock_name: z
          .string()
          .optional()
          .describe(`Lock name for an August device.`),
        house_name: z
          .string()
          .optional()
          .describe(`House name for an August device.`),
        has_keypad: z
          .boolean()
          .optional()
          .describe(`Indicates whether an August device has a keypad.`),
        keypad_battery_level: z
          .string()
          .optional()
          .describe(`Keypad battery level for an August device.`),
        model: z.string().optional().describe(`Model for an August device.`),
        house_id: z
          .string()
          .optional()
          .describe(`House ID for an August device.`),
      })
      .partial()
      .describe(`Metadata for an August device.`),

    avigilon_alta_metadata: z
      .object({
        entry_name: z
          .string()
          .optional()
          .describe(`Entry name for an Avigilon Alta system.`),
        org_name: z
          .string()
          .optional()
          .describe(`Organization name for an Avigilon Alta system.`),
        zone_id: z
          .number()
          .optional()
          .describe(`Zone ID for an Avigilon Alta system.`),
        zone_name: z
          .string()
          .optional()
          .describe(`Zone name for an Avigilon Alta system.`),
        site_id: z
          .number()
          .optional()
          .describe(`Site ID for an Avigilon Alta system.`),
        site_name: z
          .string()
          .optional()
          .describe(`Site name for an Avigilon Alta system.`),
        entry_relays_total_count: z
          .number()
          .optional()
          .describe(`Total count of entry relays for an Avigilon Alta system.`),
      })
      .partial()
      .describe(`Metadata for an Avigilon Alta system.`),

    schlage_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Schlage device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Schlage device.`),
        model: z.string().optional().describe(`Model for a Schlage device.`),
      })
      .partial()
      .describe(`Metadata for a Schlage device.`),

    smartthings_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a SmartThings device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a SmartThings device.`),
        model: z
          .string()
          .optional()
          .describe(`Model for a SmartThings device.`),
        location_id: z
          .string()
          .optional()
          .describe(`Location ID for a SmartThings device.`),
      })
      .partial()
      .describe(`Metadata for a SmartThings device.`),

    lockly_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Lockly device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Lockly device.`),
        model: z.string().optional().describe(`Model for a Lockly device.`),
      })
      .partial()
      .describe(`Metadata for a Lockly device.`),

    nuki_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Nuki device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Nuki device.`),
        keypad_battery_critical: z
          .boolean()
          .optional()
          .describe(
            `Indicates whether the keypad battery is in a critical state for a Nuki device.`,
          ),
        keypad_paired: z
          .boolean()
          .optional()
          .describe(
            `Indicates whether the keypad is paired for a Nuki device.`,
          ),
        keypad_2_paired: z
          .boolean()
          .optional()
          .describe(`Indicates whether keypad 2 is paired for a Nuki device.`),
      })
      .partial()
      .describe(`Metadata for a Nuki device.`),

    kwikset_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Kwikset device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Kwikset device.`),
        model_number: z
          .string()
          .optional()
          .describe(`Model number for a Kwikset device.`),
      })
      .partial()
      .describe(`Metadata for a Kwikset device.`),
    salto_metadata: z
      .object({
        lock_id: z.string().optional().describe(`Lock ID for a Salto device.`),
        customer_reference: z
          .string()
          .optional()
          .describe(`Customer reference for a Salto device.`),
        lock_type: z
          .string()
          .optional()
          .describe(`Lock type for a Salto device.`),
        battery_level: z
          .string()
          .optional()
          .describe(`Battery level for a Salto device.`),
        locked_state: z
          .string()
          .optional()
          .describe(`Locked state for a Salto device.`),
        model: z.string().optional().describe(`Model for a Salto device.`),
        site_id: z
          .string()
          .optional()
          .describe(
            `Site ID for the Salto KS site to which the device belongs.`,
          ),
        site_name: z
          .string()
          .optional()
          .describe(
            `Site name for the Salto KS site to which the device belongs.`,
          ),
      })
      .partial().describe(`
    ---
    deprecated: Use \`salto_ks_metadata\` instead.
    end_of_life: "2026-11-09"
    ---
    Metada for a Salto device.
    `),
    salto_ks_metadata: z
      .object({
        lock_id: z
          .string()
          .optional()
          .describe(`Lock ID for a Salto KS device.`),
        customer_reference: z
          .string()
          .optional()
          .describe(`Customer reference for a Salto KS device.`),
        lock_type: z
          .string()
          .optional()
          .describe(`Lock type for a Salto KS device.`),
        battery_level: z
          .string()
          .optional()
          .describe(`Battery level for a Salto KS device.`),
        locked_state: z
          .string()
          .optional()
          .describe(`Locked state for a Salto KS device.`),
        model: z.string().optional().describe(`Model for a Salto KS device.`),
        has_custom_pin_subscription: z
          .boolean()
          .optional()
          .describe(
            `Indicates whether the site has a Salto KS subscription that supports custom PINs.`,
          ),
        site_id: z
          .string()
          .optional()
          .describe(
            `Site ID for the Salto KS site to which the device belongs.`,
          ),
        site_name: z
          .string()
          .optional()
          .describe(
            `Site name for the Salto KS site to which the device belongs.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Salto KS device.`),

    genie_metadata: z
      .object({
        device_name: z
          .string()
          .optional()
          .describe(`Lock name for a Genie device.`),
        door_name: z
          .string()
          .optional()
          .describe(`Door name for a Genie device.`),
      })
      .partial()
      .describe(`Metadata for a Genie device.`),

    brivo_metadata: z
      .object({
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Brivo device.`),
        activation_enabled: z
          .boolean()
          .optional()
          .describe(
            `Indicates whether the Brivo access point has activation (remote unlock) enabled.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Brivo device.`),

    igloo_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for an igloo device.`),
        bridge_id: z
          .string()
          .optional()
          .describe(`Bridge ID for an igloo device.`),
        model: z.string().optional().describe(`Model for an igloo device.`),
      })
      .partial()
      .describe(`Metadata for an igloo device.`),

    noiseaware_metadata: z
      .object({
        device_model: z
          .enum(['indoor', 'outdoor'])
          .optional()
          .describe(`Device model for a NoiseAware device.`),
        noise_level_nrs: z
          .number()
          .optional()
          .describe(
            `Noise level, expressed as a Noise Risk Score (NRS), for a NoiseAware device.`,
          ),
        noise_level_decibel: z
          .number()
          .optional()
          .describe(`Noise level, in decibels, for a NoiseAware device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a NoiseAware device.`),
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a NoiseAware device.`),
      })
      .partial()
      .describe(`Metadata for a NoiseAware device.`),

    minut_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Minut device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Minut device.`),
        latest_sensor_values: z
          .object({
            temperature: z
              .object({
                time: z
                  .string()
                  .optional()
                  .describe(
                    `Time of latest temperature reading for a Minut device.`,
                  ),
                value: z
                  .number()
                  .optional()
                  .describe(
                    `Value of latest temperature reading for a Minut device.`,
                  ),
              })
              .partial()
              .describe(`Latest temperature reading for a Minut device.`),
            sound: z
              .object({
                time: z
                  .string()
                  .optional()
                  .describe(`Time of latest sound reading for a Minut device.`),
                value: z
                  .number()
                  .optional()
                  .describe(
                    `Value of latest sound reading for a Minut device.`,
                  ),
              })
              .partial()
              .describe(`Latest sound reading for a Minut device.`),
            humidity: z
              .object({
                time: z
                  .string()
                  .optional()
                  .describe(
                    `Time of latest humidity reading for a Minut device.`,
                  ),
                value: z
                  .number()
                  .optional()
                  .describe(
                    `Value of latest humidity reading for a Minut device.`,
                  ),
              })
              .partial()
              .describe(`Latest humidity reading for a Minut device.`),
            pressure: z
              .object({
                time: z
                  .string()
                  .optional()
                  .describe(
                    `Time of latest pressure reading for a Minut device.`,
                  ),
                value: z
                  .number()
                  .optional()
                  .describe(
                    `Value of latest pressure reading for a Minut device.`,
                  ),
              })
              .partial()
              .describe(`Latest pressure reading for a Minut device.`),
            accelerometer_z: z
              .object({
                time: z
                  .string()
                  .optional()
                  .describe(
                    `Time of latest accelerometer Z-axis reading for a Minut device.`,
                  ),
                value: z
                  .number()
                  .optional()
                  .describe(
                    `Value of latest accelerometer Z-axis reading for a Minut device.`,
                  ),
              })
              .partial()
              .describe(
                `Latest accelerometer Z-axis reading for a Minut device.`,
              ),
          })
          .partial()
          .describe(`Latest sensor values for a Minut device.`),
      })
      .partial()
      .describe(`Metadata for a Minut device.`),
    four_suites_metadata: z
      .object({
        device_id: z
          .number()
          .optional()
          .describe(`Device ID for a 4SUITES device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a 4SUITES device.`),
        reclose_delay_in_seconds: z
          .number()
          .optional()
          .describe(`Reclose delay, in seconds, for a 4SUITES device.`),
      })
      .partial()
      .describe(`Metadata for a 4SUITES device.`),

    two_n_metadata: z
      .object({
        device_id: z.number().optional().describe(`Device ID for a 2N device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a 2N device.`),
      })
      .partial()
      .describe(`Metadata for a 2N device.`),

    controlbyweb_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a ControlByWeb device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a ControlByWeb device.`),
        relay_name: z
          .string()
          .nullable()
          .optional()
          .describe(`Relay name for a ControlByWeb device.`),
      })
      .partial()
      .describe(`Metadata for a ControlByWeb device.`),

    ttlock_metadata: z
      .object({
        lock_id: z.number().optional().describe(`Lock ID for a TTLock device.`),
        lock_alias: z
          .string()
          .optional()
          .describe(`Lock alias for a TTLock device.`),
        feature_value: z
          .string()
          .optional()
          .describe(`Feature value for a TTLock device.`),
        features: z
          .object({
            passcode: z
              .boolean()
              .optional()
              .describe(
                `Indicates whether a TTLock device supports a passcode.`,
              ),
            passcode_management: z
              .boolean()
              .optional()
              .describe(
                `Indicates whether a TTLock device supports passcode management.`,
              ),
            unlock_via_gateway: z
              .boolean()
              .optional()
              .describe(
                `Indicates whether a TTLock device supports unlock via gateway.`,
              ),
            lock_command: z
              .boolean()
              .optional()
              .describe(
                `Indicates whether a TTLock device supports the lock command.`,
              ),
            incomplete_keyboard_passcode: z
              .boolean()
              .optional()
              .describe(
                `Indicates whether a TTLock device supports an incomplete keyboard passcode.`,
              ),
            wifi: z
              .boolean()
              .optional()
              .describe(`Indicates whether a TTLock device supports Wi-Fi.`),
            auto_lock_time_config: z
              .boolean()
              .optional()
              .describe(
                `Indicates whether a TTLock device supports auto-lock time configuration.`,
              ),
          })
          .partial()
          .describe(`Features for a TTLock device.`),
        has_gateway: z
          .boolean()
          .optional()
          .describe(`Indicates whether a TTLock device has a gateway.`),
        wireless_keypads: z
          .array(
            z
              .object({
                wireless_keypad_id: z
                  .number()
                  .optional()
                  .describe(`ID for a wireless keypad for a TTLock device.`),
                wireless_keypad_name: z
                  .string()
                  .optional()
                  .describe(`Name for a wireless keypad for a TTLock device.`),
              })
              .partial(),
          )
          .optional()
          .describe(`Wireless keypads for a TTLock device.`),
        timezone_raw_offset_ms: z
          .number()
          .nullable()
          .optional()
          .describe(
            `Lock-side timezone offset in milliseconds east of UTC, as configured in the TTLock app. Source of truth for the lock's wall-clock interpretation of access code start/end times — a misconfigured value here is the typical cause of customer "codes offset by N hours" reports. Diagnostic only; Seam does not convert times based on this value.`,
          ),
      })
      .partial()
      .describe(`Metadata for a TTLock device.`),

    seam_bridge_metadata: z
      .object({
        unlock_method: z
          .enum(['bridge', 'doorking'])
          .optional()
          .describe(`Unlock method for Seam Bridge.`),
        device_num: z
          .number()
          .optional()
          .describe(`Device number for Seam Bridge.`),
        name: z.string().optional().describe(`Name for Seam Bridge.`),
      })
      .partial()
      .describe(`Metadata for Seam Bridge.`),

    igloohome_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for an igloohome device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for an igloohome device.`),
        bridge_id: z
          .string()
          .optional()
          .describe(`Bridge ID for an igloohome device.`),
        bridge_name: z
          .string()
          .optional()
          .describe(`Bridge name for an igloohome device.`),
        keypad_id: z
          .string()
          .optional()
          .describe(`Keypad ID for an igloohome device.`),
        is_accessory_keypad_linked_to_bridge: z
          .boolean()
          .optional()
          .describe(
            `Indicates whether a keypad is linked to a bridge for an igloohome device.`,
          ),
      })
      .partial()
      .describe(`Metadata for an igloohome device.`),

    nest_metadata: z
      .object({
        nest_device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Google Nest device.`),
        nest_structure_id: z
          .string()
          .optional()
          .describe(`ID of the Google Nest structure containing the device.`),
        device_name: z
          .string()
          .optional()
          .describe(
            `Device name for a Google Nest device. Google sets this value.`,
          ),
        device_custom_name: z
          .string()
          .optional()
          .describe(
            `Custom device name for a Google Nest device. The device owner sets this value.`,
          ),
        structure_name: z
          .string()
          .optional()
          .describe(
            `Name of the Google Nest structure containing the device. The device owner sets this value.`,
          ),
        display_name: z
          .string()
          .optional()
          .describe(
            `Name of the Google Home room containing the device. The device owner sets this value.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Google Nest device.`),

    ecobee_metadata: z
      .object({
        ecobee_device_id: z
          .string()
          .optional()
          .describe(`Device ID for an ecobee device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for an ecobee device.`),
      })
      .partial()
      .describe(`Metadata for an ecobee device.`),

    honeywell_resideo_metadata: z
      .object({
        honeywell_resideo_device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Honeywell Resideo device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Honeywell Resideo device.`),
      })
      .partial()
      .describe(`Metadata for a Honeywell Resideo device.`),

    honeywell_tcc_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(
            `Device ID of the thermostat in Honeywell Total Connect Comfort.`,
          ),
        mac_address: z
          .string()
          .optional()
          .describe(
            `MAC address of the thermostat, as Honeywell Total Connect Comfort reports it.`,
          ),
        location_id: z
          .string()
          .optional()
          .describe(
            `ID of the Honeywell Total Connect Comfort location that the thermostat belongs to.`,
          ),
        device_name: z
          .string()
          .optional()
          .describe(
            `Name of the thermostat in Honeywell Total Connect Comfort.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Honeywell Total Connect Comfort thermostat.`),

    nexia_metadata: z
      .object({
        house_id: z
          .string()
          .optional()
          .describe(`ID of the home that the thermostat belongs to.`),
        thermostat_id: z
          .string()
          .optional()
          .describe(`ID of the thermostat that controls the zone.`),
        zone_id: z
          .string()
          .optional()
          .describe(`ID of the zone, unique only within its thermostat.`),
        thermostat_name: z
          .string()
          .optional()
          .describe(`Name of the thermostat that controls the zone.`),
        zone_name: z.string().optional().describe(`Name of the zone.`),
        device_name: z
          .string()
          .optional()
          .describe(
            `Name of the device: the thermostat's name for a single-zone system, otherwise the zone's name.`,
          ),
        model: z.string().optional().describe(`Model of the thermostat.`),
        firmware_version: z
          .string()
          .optional()
          .describe(`Firmware version of the thermostat.`),
      })
      .partial().describe(`
      ---
      undocumented: Unreleased.
      ---
      Metadata for a zone of a Nexia, Trane Home, or American Standard Home thermostat.
    `),

    mysa_metadata: z
      .object({
        device_id: z.string().optional().describe(`ID of the thermostat.`),
        device_name: z.string().optional().describe(`Name of the thermostat.`),
        home_id: z
          .string()
          .optional()
          .describe(`ID of the home that the thermostat belongs to.`),
        home_name: z
          .string()
          .optional()
          .describe(`Name of the home that the thermostat belongs to.`),
        model: z.string().optional().describe(`Model of the thermostat.`),
        firmware_version: z
          .string()
          .optional()
          .describe(`Firmware version of the thermostat.`),
        display_temperature_unit: z
          .enum(['celsius', 'fahrenheit'])
          .optional()
          .describe(`Temperature unit that the thermostat's display uses.`),
      })
      .partial().describe(`
      ---
      undocumented: Unreleased.
      ---
      Metadata for a Mysa thermostat.
    `),

    dormakaba_oracode_metadata: z
      .object({
        door_id: z
          .number()
          .optional()
          .describe(`Door ID for a dormakaba Oracode device.`),
        door_name: z
          .string()
          .optional()
          .describe(`Door name for a dormakaba Oracode device.`),
        device_id: z
          .number()
          .or(z.string())
          .optional()
          .describe(`Device ID for a dormakaba Oracode device.`),
        door_is_wireless: z
          .boolean()
          .optional()
          .describe(
            `Indicates whether a door is wireless for a dormakaba Oracode device.`,
          ),
        site_id: z.number().nullable().optional().describe(`
          ---
          deprecated: Previously marked as "@DEPRECATED."
          end_of_life: "2026-11-09"
          ---
          Site ID for a dormakaba Oracode device.
          `),
        site_name: z
          .string()
          .optional()
          .describe(`Site name for a dormakaba Oracode device.`),
        iana_timezone: z
          .string()
          .optional()
          .describe(`IANA time zone for a dormakaba Oracode device.`),
        predefined_time_slots: z
          .array(dormakaba_oracode_time_slot)
          .optional()
          .describe(`Predefined time slots for a dormakaba Oracode device.`),
      })
      .partial()
      .describe(`Metadata for a dormakaba Oracode device.`),

    dormakaba_oracode_iho_metadata: z
      .object({
        door_name: z
          .string()
          .optional()
          .describe(
            `Name of the door for a dormakaba Oracode Homeowner's Portal device.`,
          ),
        door_id: z
          .number()
          .optional()
          .describe(
            `Door ID for a dormakaba Oracode Homeowner's Portal device.`,
          ),
        iana_timezone: z
          .string()
          .optional()
          .describe(
            `IANA time zone for a dormakaba Oracode Homeowner's Portal device.`,
          ),
        user_levels: z
          .array(
            z
              .object({
                user_level: z.number().optional(),
                user_level_name: z.string().optional(),
                user_level_type: z.string().optional(),
                user_level_check_in_time: z.string().optional(),
                user_level_check_out_time: z.string().optional(),
              })
              .partial(),
          )
          .optional()
          .describe(
            `User levels for a dormakaba Oracode Homeowner's Portal device.`,
          ),
      })
      .partial()
      .describe(`Metadata for a dormakaba Oracode Homeowner's Portal device.`),

    wyze_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Wyze device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Wyze device.`),
        product_name: z
          .string()
          .optional()
          .describe(`Product name for a Wyze device.`),
        product_type: z
          .string()
          .optional()
          .describe(`Product type for a Wyze device.`),
        product_model: z
          .string()
          .optional()
          .describe(`Product model for a Wyze device.`),
        device_info_model: z
          .string()
          .optional()
          .describe(`Device information model for a Wyze device.`),
        keypad_uuid: z
          .string()
          .optional()
          .describe(`Keypad UUID for a Wyze device.`),
        locker_status_hardlock: z
          .number()
          .optional()
          .describe(`Locker status (hardlock) for a Wyze device.`),
      })
      .partial()
      .describe(`Metadata for a Wyze device.`),

    tedee_metadata: z
      .object({
        device_id: z
          .number()
          .optional()
          .describe(`Device ID for a Tedee device.`),
        serial_number: z
          .string()
          .optional()
          .describe(`Serial number for a Tedee device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Tedee device.`),
        device_model: z
          .string()
          .optional()
          .describe(`Device model for a Tedee device.`),
        bridge_id: z
          .number()
          .optional()
          .describe(`Bridge ID for a Tedee device.`),
        bridge_name: z
          .string()
          .optional()
          .describe(`Bridge name for a Tedee device.`),
        keypad_id: z
          .number()
          .optional()
          .describe(`Keypad ID for a Tedee device.`),
      })
      .partial()
      .describe(`Metadata for a Tedee device.`),

    visionline_metadata: z
      .object({
        encoder_id: z
          .string()
          .optional()
          .describe(`Encoder ID for an ASSA ABLOY Visionline system.`),
      })
      .partial()
      .describe(`Metadata for an ASSA ABLOY Visionline system.`),

    akiles_metadata: z
      .object({
        gadget_name: z
          .string()
          .optional()
          .describe(`Gadget name for an Akiles device.`),
        gadget_id: z
          .string()
          .optional()
          .describe(`Gadget ID for an Akiles device.`),
        product_name: z
          .string()
          .optional()
          .describe(`Product name for an Akiles device.`),
      })
      .partial()
      .describe(`Metadata for an Akiles device.`),
    assa_abloy_vostio_metadata: z
      .object({
        encoder_name: z
          .string()
          .optional()
          .describe(`Encoder name for an ASSA ABLOY Vostio system.`),
      })
      .partial()
      .describe(`Metadata for an ASSA ABLOY Vostio system.`),

    dormakaba_lyazon_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a dormakaba Lyazon access device.`),
        name: z
          .string()
          .optional()
          .describe(`Name of the dormakaba Lyazon access device.`),
        site_id: z
          .string()
          .optional()
          .describe(
            `ID of the site that contains the dormakaba Lyazon device.`,
          ),
        site_name: z
          .string()
          .optional()
          .describe(
            `Name of the site that contains the dormakaba Lyazon device.`,
          ),
        model: z
          .string()
          .optional()
          .describe(
            `Model of the dormakaba Lyazon device, for example \`EVO-LZ-D\` or \`EVO-LZ-M\`.`,
          ),
        firmware_version: z
          .string()
          .optional()
          .describe(`Firmware version of the dormakaba Lyazon device.`),
        operation_mode: z
          .string()
          .optional()
          .describe(
            `Operation mode of the dormakaba Lyazon device, either \`online\` or \`offline\`.`,
          ),
        credential_operation_mode: z
          .string()
          .optional()
          .describe(
            `Credential operation mode of the dormakaba Lyazon device, either \`online\` or \`offline\`.`,
          ),
        wifi_rssi_state: z
          .string()
          .optional()
          .describe(
            `Wi-Fi signal strength state reported by the dormakaba Lyazon device.`,
          ),
        commissioned: z
          .boolean()
          .optional()
          .describe(
            `Whether the dormakaba Lyazon device has been commissioned.`,
          ),
      })
      .partial()
      .describe(`Metadata for a dormakaba Lyazon device.`),

    omnitec_metadata: z
      .object({
        lock_id: z
          .number()
          .optional()
          .describe(`Lock ID for an Omnitec device.`),
        lock_name: z
          .string()
          .optional()
          .describe(`Lock name for an Omnitec device.`),
        lock_alias: z
          .string()
          .optional()
          .describe(`Operator-assigned alias for an Omnitec device.`),
        lock_mac: z
          .string()
          .optional()
          .describe(`Bluetooth MAC address for an Omnitec device.`),
        has_gateway: z
          .boolean()
          .optional()
          .describe(
            `Whether the Omnitec lock has a connected gateway for remote operations.`,
          ),
        timezone_raw_offset_ms: z
          .number()
          .optional()
          .describe(
            `Static UTC offset of the Omnitec lock in milliseconds. Does not account for DST.`,
          ),
        time_zone: z
          .string()
          .nullable()
          .optional()
          .describe(
            `No longer populated. The device's time zone is in \`location.time_zone\`.`,
          ),
      })
      .partial()
      .describe(`Metadata for an Omnitec device.`),

    tado_metadata: z
      .object({
        serial_no: z
          .string()
          .optional()
          .describe(
            `Serial number of the main tado° device in the zone, such as its wall thermostat or Smart AC Control.`,
          ),
        device_type: z
          .string()
          .optional()
          .describe(
            `Device type of the main tado° device in the zone, such as \`RU02\`, \`VA02\` or \`WR02\`.`,
          ),
        home_id: z.string().optional().describe(`ID of the tado° home.`),
        home_name: z.string().optional().describe(`Name of the tado° home.`),
        home_generation: z
          .string()
          .optional()
          .describe(`Generation of the tado° home, such as \`PRE_LINE_X\`.`),
        zone_id: z
          .string()
          .optional()
          .describe(`ID of the tado° zone within its home.`),
        zone_name: z.string().optional().describe(`Name of the tado° zone.`),
        zone_type: z
          .string()
          .optional()
          .describe(
            `Type of the tado° zone: \`HEATING\` or \`AIR_CONDITIONING\`.`,
          ),
        device_serial_numbers: z
          .array(z.string())
          .optional()
          .describe(`Serial numbers of all tado° devices in the zone.`),
      })
      .partial()
      .describe(`Metadata for a tado° device.`),

    sensi_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Sensi device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Sensi device.`),
        product_type: z
          .string()
          .optional()
          .describe(`Product type for a Sensi device.`),
        /** @deprecated Seam no longer sets this field. */
        dual_setpoints_not_supported: z.boolean().optional().describe(`
            ---
            deprecated: Seam no longer sets this field.
            end_of_life: "2026-11-09"
            ---
          `),
      })
      .partial()
      .describe(`Metadata for a Sensi device.`),

    sensibo_metadata: z
      .object({
        pod_id: z
          .string()
          .optional()
          .describe(`ID of the Sensibo device, which Sensibo calls a pod.`),
        room_name: z
          .string()
          .optional()
          .describe(`Name of the room that the Sensibo device is in.`),
        product_model: z
          .string()
          .optional()
          .describe(
            `Product model of the Sensibo device, such as \`skyv2\` or \`skyplus\`.`,
          ),
        product_name: z
          .string()
          .optional()
          .describe(
            `Product name of the Sensibo device, such as \`Sensibo Sky\` or \`Sensibo Air\`.`,
          ),
        mac_address: z
          .string()
          .optional()
          .describe(`MAC address of the Sensibo device.`),
        serial_number: z
          .string()
          .optional()
          .describe(`Serial number of the Sensibo device.`),
        firmware_version: z
          .string()
          .optional()
          .describe(`Firmware version of the Sensibo device.`),
        temperature_unit: z
          .string()
          .optional()
          .describe(
            `Temperature unit that the Sensibo device displays: \`C\` or \`F\`.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Sensibo device.`),

    cielo_metadata: z
      .object({
        device_name: z
          .string()
          .optional()
          .describe(`Name of the device in the Cielo Home app.`),
        mac_address: z
          .string()
          .optional()
          .describe(`MAC address of the Cielo device.`),
        appliance_id: z
          .string()
          .optional()
          .describe(
            `ID of the air conditioner or heat pump model that the Cielo device is set up to control.`,
          ),
        cielo_device_type: z
          .string()
          .optional()
          .describe(
            `Device type that Cielo reports, such as \`Thermostat\` for a Cielo thermostat.`,
          ),
        temperature_unit: z
          .string()
          .optional()
          .describe(
            `Temperature unit that the Cielo device displays: \`C\` or \`F\`.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Cielo device.`),

    keynest_metadata: z
      .object({
        key_id: z.string().optional().describe(`Key ID for a KeyNest device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a KeyNest device.`),
        property_id: z
          .string()
          .nullable()
          .optional()
          .describe(`Property ID for a KeyNest device.`),
        property_postcode: z
          .string()
          .nullable()
          .optional()
          .describe(`Property postcode for a KeyNest device.`),
        key_notes: z
          .string()
          .nullable()
          .optional()
          .describe(`Key notes for a KeyNest device.`),
        subscription_plan: z
          .string()
          .optional()
          .describe(`Subscription plan for a KeyNest device.`),
        status_type: z
          .string()
          .optional()
          .describe(`Status type for a KeyNest device.`),
        current_or_last_store_id: z
          .number()
          .optional()
          .describe(`Current or last store ID for a KeyNest device.`),
        last_movement: z
          .string()
          .optional()
          .describe(`Last movement timestamp for a KeyNest device.`),
        address: z
          .string()
          .nullable()
          .optional()
          .describe(`Address for a KeyNest device.`),
        current_status: z
          .string()
          .nullable()
          .optional()
          .describe(`Current status for a KeyNest device.`),
        current_user_name: z
          .string()
          .nullable()
          .optional()
          .describe(`Current user name for a KeyNest device.`),
        current_user_email: z
          .string()
          .nullable()
          .optional()
          .describe(`Current user email for a KeyNest device.`),
        current_user_phone_number: z
          .string()
          .nullable()
          .optional()
          .describe(`Current user phone number for a KeyNest device.`),
        current_user_company: z
          .string()
          .nullable()
          .optional()
          .describe(`Current user company for a KeyNest device.`),
        handover_method: z
          .string()
          .nullable()
          .optional()
          .describe(`Handover method for a KeyNest device.`),
        keynest_app_user: z
          .string()
          .nullable()
          .optional()
          .describe(`KeyNest app user for a KeyNest device.`),
        default_office_id: z
          .number()
          .optional()
          .describe(`Default office ID for a KeyNest device.`),
        fob_id: z.number().optional().describe(`Fob ID for a KeyNest device.`),
        has_photo: z
          .boolean()
          .optional()
          .describe(`Whether the KeyNest device has a photo.`),
        is_quadient_locker: z
          .boolean()
          .optional()
          .describe(
            `Whether the key is in a locker that does not support the access codes API.`,
          ),
      })
      .partial()
      .describe(`Metadata for a KeyNest device.`),

    ultraloq_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for an Ultraloq device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for an Ultraloq device.`),
        device_type: z
          .string()
          .optional()
          .describe(`Device type for an Ultraloq device.`),
        time_zone: z
          .string()
          .nullable()
          .optional()
          .describe(
            `No longer populated. The device's time zone is in \`location.time_zone\`.`,
          ),
      })
      .partial()
      .describe(`Metadata for an Ultraloq device.`),

    yale_connect_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Yale Connect lock.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Yale Connect lock.`),
        model: z
          .string()
          .optional()
          .describe(`Model reported by the Yale Connect lock.`),
        firmware_version: z
          .string()
          .optional()
          .describe(`Firmware version reported by the Yale Connect lock.`),
        home_name: z
          .string()
          .optional()
          .describe(`Name of the Yale Connect home that contains the lock.`),
        time_zone_description: z
          .string()
          .optional()
          .describe(`Time zone of the Yale Connect home, as Yale reports it.`),
      })
      .partial()
      .describe(`Metadata for a Yale Connect lock.`),

    yacan_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Yacan device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Yacan device.`),
        device_type: z
          .string()
          .optional()
          .describe(`Device type for a Yacan device.`),
        serial_number: z
          .string()
          .optional()
          .describe(`Serial number for a Yacan device.`),
      })
      .partial()
      .describe(`Metadata for a Yacan device.`),

    tapo_metadata: z
      .object({
        model: z
          .string()
          .optional()
          .describe('Model reported by the Tapo camera.'),
        firmware_version: z
          .string()
          .optional()
          .describe('Firmware version reported by the camera.'),
        hardware_version: z
          .string()
          .optional()
          .describe('Hardware version reported by the camera.'),
      })
      .partial()
      .optional()
      .describe('Metadata for a Tapo camera.'),

    reolink_metadata: z
      .object({
        model: z
          .string()
          .optional()
          .describe('Model reported by the Reolink camera.'),
        firmware_version: z
          .string()
          .optional()
          .describe('Firmware version reported by the camera.'),
        hardware_version: z
          .string()
          .optional()
          .describe('Hardware version reported by the camera.'),
      })
      .partial()
      .optional()
      .describe('Metadata for a Reolink camera.'),

    hikvision_camera_metadata: z
      .object({
        model: z
          .string()
          .optional()
          .describe('Model reported by the Hikvision camera.'),
        firmware_version: z
          .string()
          .optional()
          .describe('Firmware version reported by the camera.'),
        device_name: z
          .string()
          .optional()
          .describe('Device name configured on the camera.'),
        camera_name: z
          .string()
          .optional()
          .describe('Name given to the camera when it was connected to Seam.'),
      })
      .partial()
      .optional()
      .describe('Metadata for a Hikvision camera.'),

    hikvision_nvr_metadata: z
      .object({
        nvr_serial_number: z
          .string()
          .optional()
          .describe(
            'Serial number of the Hikvision NVR that records this camera.',
          ),
        nvr_model: z
          .string()
          .optional()
          .describe('Model of the Hikvision NVR.'),
        nvr_name: z
          .string()
          .optional()
          .describe('Name given to the NVR when it was connected to Seam.'),
        channel_id: z
          .string()
          .optional()
          .describe('ID of the NVR video channel this camera is on.'),
        channel_name: z
          .string()
          .optional()
          .describe('Name of the video channel configured on the NVR.'),
        camera_model: z
          .string()
          .optional()
          .describe(
            'Model of the camera on this channel, as reported by the NVR.',
          ),
        camera_serial_number: z
          .string()
          .optional()
          .describe(
            'Serial number of the camera on this channel, as reported by the NVR.',
          ),
        camera_ip_address: z
          .string()
          .optional()
          .describe(
            'IP address of the camera on this channel, as reported by the NVR.',
          ),
      })
      .partial()
      .optional()
      .describe('Metadata for a camera recorded by a Hikvision NVR.'),

    alertify_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe('Device ID reported by Alertify.'),
        device_name: z
          .string()
          .optional()
          .describe('Device name, as set in the Alertify dashboard.'),
        unit_id: z
          .string()
          .optional()
          .describe('ID of the Alertify unit where the device is installed.'),
        unit_name: z
          .string()
          .optional()
          .describe('Name of the Alertify unit where the device is installed.'),
        building_id: z
          .string()
          .nullable()
          .optional()
          .describe('ID of the Alertify building that contains the unit.'),
      })
      .partial()
      .optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      Metadata for an Alertify sensor.
    `),

    unifi_protect_metadata: z
      .object({
        camera_id: z
          .string()
          .optional()
          .describe('Camera ID reported by UniFi Protect.'),
        camera_name: z
          .string()
          .optional()
          .describe('Camera name reported by UniFi Protect.'),
        model: z
          .string()
          .optional()
          .describe('Model reported by the UniFi Protect camera.'),
        mac: z
          .string()
          .optional()
          .describe('MAC address reported by the UniFi Protect camera.'),
        nvr_name: z
          .string()
          .optional()
          .describe(
            'Name of the UniFi Protect console that manages the camera.',
          ),
        has_mic: z
          .boolean()
          .optional()
          .describe('Whether the camera has a microphone.'),
      })
      .partial()
      .optional()
      .describe('Metadata for a UniFi Protect camera.'),

    arlo_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe('Device ID reported by Arlo.'),
        device_name: z
          .string()
          .optional()
          .describe('Device name reported by Arlo.'),
        model_id: z.string().optional().describe('Model ID reported by Arlo.'),
        hardware_version: z
          .string()
          .optional()
          .describe('Hardware version reported by Arlo.'),
        firmware_version: z
          .string()
          .optional()
          .describe('Firmware version reported by Arlo.'),
      })
      .partial()
      .optional()
      .describe('Metadata for an Arlo camera.'),

    ring_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Ring device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Ring device.`),
      })
      .partial()
      .describe(`Metadata for a Ring device.`),

    korelock_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Korelock device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Korelock device.`),
        model_code: z
          .string()
          .optional()
          .describe(`Model code for a Korelock device.`),
        serial_number: z
          .string()
          .optional()
          .describe(`Serial number for a Korelock device.`),
        firmware_version: z
          .string()
          .optional()
          .describe(`Firmware version for a Korelock device.`),
        wifi_signal_strength: z
          .number()
          .optional()
          .describe(`WiFi signal strength (0-1) for a Korelock device.`),
        location_id: z
          .string()
          .nullable()
          .optional()
          .describe(
            `Location ID for a Korelock device. Required for timebound access codes.`,
          ),
      })
      .partial()
      .describe(`Metadata for a Korelock device.`),

    kisi_metadata: z
      .object({
        lock_id: z.number().optional().describe(`Lock ID for a Kisi device.`),
        lock_name: z
          .string()
          .optional()
          .describe(`Lock name for a Kisi device.`),
        place_name: z
          .string()
          .nullable()
          .optional()
          .describe(`Place name for a Kisi device.`),
        description: z
          .string()
          .nullable()
          .optional()
          .describe(`Description for a Kisi device.`),
      })
      .partial()
      .describe(`Metadata for a Kisi device.`),

    aqara_metadata: z
      .object({
        did: z
          .string()
          .optional()
          .describe(`Device ID (did) for an Aqara device.`),
        parent_did: z
          .string()
          .optional()
          .describe(`Parent gateway device ID for an Aqara device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for an Aqara device.`),
        model: z
          .string()
          .optional()
          .describe(`Model identifier for an Aqara device.`),
        model_type: z
          .number()
          .optional()
          .describe(`Model type for an Aqara device.`),
        time_zone: z
          .string()
          .nullable()
          .optional()
          .describe(`Time zone reported for an Aqara device (e.g. GMT-07:00).`),
        position_id: z
          .string()
          .nullable()
          .optional()
          .describe(`Position (room) ID for an Aqara device.`),
        firmware_version: z
          .string()
          .nullable()
          .optional()
          .describe(`Firmware version for an Aqara device.`),
      })
      .partial()
      .describe(`Metadata for an Aqara device.`),

    tuya_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe(`Device ID for a Tuya device.`),
        device_name: z
          .string()
          .optional()
          .describe(`Device name for a Tuya device.`),
        category: z
          .string()
          .optional()
          .describe(`Tuya product category code for the device (e.g. ms).`),
        product_id: z
          .string()
          .optional()
          .describe(`Tuya product ID for the device.`),
        product_name: z
          .string()
          .optional()
          .describe(`Tuya product name for the device.`),
        model: z
          .string()
          .nullable()
          .optional()
          .describe(`Model reported for a Tuya device.`),
        time_zone: z
          .string()
          .nullable()
          .optional()
          .describe(`Time zone reported for a Tuya device (e.g. +08:00).`),
        switch_code: z.string().optional().describe(`
          ---
          undocumented: Unreleased.
          ---
          Tuya code of the switch that controls the output (e.g. switch_1). Only present on an output.
          `),
        output_name: z.string().optional().describe(`
          ---
          undocumented: Unreleased.
          ---
          Name of the output. On a device with several outputs, a name based on the device name and output number. Only present on an output.
          `),
      })
      .partial()
      .describe(`Metadata for a Tuya device.`),

    eufy_metadata: z
      .object({
        device_id: z.string().optional(),
        device_name: z.string().optional(),
        model: z.string().optional(),
      })
      .partial()
      .describe(`Metadata for a Eufy device.`),

    sonos_metadata: z
      .object({
        household_id: z
          .string()
          .optional()
          .describe('ID of the Sonos household that the speaker belongs to.'),
        player_id: z
          .string()
          .optional()
          .describe('ID of the Sonos player for the speaker.'),
        player_name: z
          .string()
          .optional()
          .describe('Name of the speaker, as set in the Sonos app.'),
        model_display_name: z
          .string()
          .optional()
          .describe('Model name of the speaker, as reported by Sonos.'),
        color: z
          .string()
          .optional()
          .describe('Color of the speaker, as reported by Sonos.'),
        software_version: z
          .string()
          .optional()
          .describe('Software version running on the speaker.'),
        bonded_member_models: z
          .array(z.string())
          .optional()
          .describe(
            'Models of the speakers bonded to this speaker, such as surrounds or a subwoofer.',
          ),
      })
      .partial()
      .optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      Metadata for a Sonos speaker.
      `),
    hayward_omnilogic_metadata: z
      .object({
        msp_system_id: z
          .string()
          .optional()
          .describe(
            'ID of the Hayward OmniLogic controller that the device belongs to.',
          ),
        backyard_name: z
          .string()
          .optional()
          .describe(
            'Name of the controller, as set in the Hayward OmniLogic app.',
          ),
        system_id: z
          .string()
          .optional()
          .describe(
            'ID of the pool or spa within its controller. Only present on a pool or spa.',
          ),
        system_name: z
          .string()
          .optional()
          .describe(
            'Name of the pool or spa, as set in the Hayward OmniLogic app. Only present on a pool or spa.',
          ),
      })
      .partial()
      .optional()
      .describe(
        `Metadata for a Hayward OmniLogic pool controller, pool, or spa.`,
      ),
    jandy_iaqualink_metadata: z
      .object({
        serial_number: z
          .string()
          .optional()
          .describe(
            'Serial number of the Jandy iAquaLink controller that the device belongs to.',
          ),
        system_name: z
          .string()
          .optional()
          .describe(
            "Name of the device: the controller's name as set in the Jandy iAquaLink app (or its serial number if none is set), followed by Pool or Spa on a pool or spa.",
          ),
      })
      .partial()
      .optional()
      .describe(
        `Metadata for a Jandy iAquaLink pool controller, pool, or spa.`,
      ),
    pentair_intellicenter_metadata: z
      .object({
        installation_id: z
          .string()
          .optional()
          .describe(
            'ID of the Pentair IntelliCenter installation that the device belongs to.',
          ),
        installation_name: z
          .string()
          .optional()
          .describe('Name of the installation, as set in the Pentair app.'),
        body_id: z
          .string()
          .optional()
          .describe(
            'ID of the pool or spa within its installation. Only present on a pool or spa.',
          ),
        body_name: z
          .string()
          .optional()
          .describe(
            'Name of the pool or spa, as set in the Pentair app. Only present on a pool or spa.',
          ),
      })
      .partial()
      .optional()
      .describe(
        `Metadata for a Pentair IntelliCenter pool controller, pool, or spa.`,
      ),
    shelly_metadata: z
      .object({
        device_id: z
          .string()
          .optional()
          .describe('ID of the Shelly device that the output belongs to.'),
        device_name: z
          .string()
          .optional()
          .describe(
            'Name of the Shelly device, as set in the Shelly app, or its model if it has no name.',
          ),
        model_code: z
          .string()
          .optional()
          .describe('Model code of the Shelly device.'),
        generation: z
          .string()
          .optional()
          .describe('Generation of the Shelly device, such as `G2`.'),
        channel: z
          .number()
          .optional()
          .describe(
            'Channel number of the output on the Shelly device, starting at 0. Only present on an output.',
          ),
        output_name: z
          .string()
          .optional()
          .describe(
            'Name of the output, as set in the Shelly app. If the output has no name, a name based on the device name and output number. Only present on an output.',
          ),
      })
      .partial()
      .optional().describe(`
      ---
      undocumented: Unreleased.
      ---
      Metadata for a Shelly relay controller or output.
    `),
  })
  .partial().describe(`
          ---
          property_group_key: provider_metadata
          ---
          Provider-specific metadata.
          `)

export type DeviceMetadata = z.infer<typeof device_metadata>
