import * as z from 'zod/v3'

import { climate_preset } from './climate-preset.js'
import { hvac_mode_setting } from './modes.js'

export const weekly_program_type = z
  .enum(['same_every_day', 'weekday_weekend', 'per_day'])
  .describe(
    'How the week is split: `same_every_day` uses `daily_periods`, `weekday_weekend` uses `weekday_periods` and `weekend_periods`, and `per_day` uses `monday_periods` through `sunday_periods`.',
  )

export type WeeklyProgramType = z.infer<typeof weekly_program_type>

const starts_at_time = z
  .string()
  .describe(
    "Time at which the period starts, in `HH:MM:SS` format, in the thermostat's local time. The period runs until the next period starts, overnight included.",
  )

const period_setting_fields = climate_preset.pick({
  hvac_mode_setting: true,
  heating_set_point_celsius: true,
  heating_set_point_fahrenheit: true,
  cooling_set_point_celsius: true,
  cooling_set_point_fahrenheit: true,
  fan_mode_setting: true,
})

export const weekly_program_period = period_setting_fields.extend({
  starts_at_time,
  hvac_mode_setting,
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    A period of the weekly program: a start time and the setting that runs from then. Fields the thermostat doesn't report are left out.
  `)

export type WeeklyProgramPeriod = z.infer<typeof weekly_program_period>

export const weekly_program_period_input = period_setting_fields
  .extend({
    starts_at_time,
    climate_preset_key: z
      .string()
      .optional()
      .describe(
        "Key of a climate preset on the device, as a shortcut for its mode, set points and fan mode. The preset's settings are copied into the period when the week is set. Use either this or `hvac_mode_setting` with set points.",
      ),
  })
  .strict().describe(`
    ---
    undocumented: Unreleased.
    ---
    A period of the weekly program: a start time and either a \`climate_preset_key\` or an \`hvac_mode_setting\` with set points.
  `)

export type WeeklyProgramPeriodInput = z.infer<
  typeof weekly_program_period_input
>

const buildWeeklyProgramSchema = <T extends z.ZodTypeAny>(period: T) => {
  const periods = (description: string) => z.array(period).describe(description)

  return z.discriminatedUnion('weekly_program_type', [
    z
      .object({
        weekly_program_type: z.literal('same_every_day'),
        daily_periods: periods('Periods for every day of the week.'),
      })
      .strict(),
    z
      .object({
        weekly_program_type: z.literal('weekday_weekend'),
        weekday_periods: periods('Periods for Monday through Friday.'),
        weekend_periods: periods('Periods for Saturday and Sunday.'),
      })
      .strict(),
    z
      .object({
        weekly_program_type: z.literal('per_day'),
        monday_periods: periods('Periods for Monday.'),
        tuesday_periods: periods('Periods for Tuesday.'),
        wednesday_periods: periods('Periods for Wednesday.'),
        thursday_periods: periods('Periods for Thursday.'),
        friday_periods: periods('Periods for Friday.'),
        saturday_periods: periods('Periods for Saturday.'),
        sunday_periods: periods('Periods for Sunday.'),
      })
      .strict(),
  ])
}

export const weekly_program = buildWeeklyProgramSchema(weekly_program_period)
  .describe(`
  ---
  undocumented: Unreleased.
  ---
  The weekly program the thermostat runs, in the same shape as \`/thermostats/set_weekly_program\`. \`weekly_program_type\` is the narrowest type that fits the week. An empty list of periods is an empty day: it keeps the previous day's last setting.
`)

export type WeeklyProgram = z.infer<typeof weekly_program>

export const weekly_program_constraints = z.object({
  available_weekly_program_types: z
    .array(weekly_program_type)
    .describe(
      'Program types the thermostat accepts. A narrower type is also accepted: `same_every_day` where `weekday_weekend` is listed, and both where `per_day` is listed.',
    ),
  period_precision_minutes: z
    .number()
    .describe(
      'Period start times must fall on this interval, counted from the top of the hour.',
    ),
  max_periods_per_day: z
    .number()
    .nullable()
    .describe(
      'Maximum number of periods in each list of periods. `null` means no limit.',
    ),
  max_unique_climate_presets: z
    .number()
    .nullable()
    .describe(
      'Maximum number of distinct settings across the whole week. `null` means no limit.',
    ),
  available_hvac_mode_settings: z
    .array(hvac_mode_setting)
    .describe('HVAC mode settings a period can use.'),
  requires_one_hvac_mode: z
    .boolean()
    .describe(
      'Whether every period in the week must use the same HVAC mode setting.',
    ),
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    What a weekly program for this thermostat can contain. Seam checks \`/thermostats/set_weekly_program\` requests against these constraints before sending the week to the thermostat.
  `)

export type WeeklyProgramConstraints = z.infer<
  typeof weekly_program_constraints
>
