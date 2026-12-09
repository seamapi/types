import * as z from 'zod/v3'

import { climate_preset } from './climate-preset.js'
import { hvac_mode_setting } from './modes.js'

export const weekly_program_mode = z
  .enum(['same_every_day', 'weekday_weekend', 'per_day'])
  .describe(
    'How the week is split: `same_every_day` uses `daily_periods`, `weekday_weekend` uses `weekday_periods` and `weekend_periods`, and `per_day` uses `monday_periods` through `sunday_periods`.',
  )

export type WeeklyProgramMode = z.infer<typeof weekly_program_mode>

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

  return z.discriminatedUnion('weekly_program_mode', [
    z
      .object({
        weekly_program_mode: z.literal('same_every_day'),
        daily_periods: periods('Periods for every day of the week.'),
      })
      .strict(),
    z
      .object({
        weekly_program_mode: z.literal('weekday_weekend'),
        weekday_periods: periods('Periods for Monday through Friday.'),
        weekend_periods: periods('Periods for Saturday and Sunday.'),
      })
      .strict(),
    z
      .object({
        weekly_program_mode: z.literal('per_day'),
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
  The weekly program the thermostat runs, in the same shape as \`/thermostats/replace_weekly_program\`. \`weekly_program_mode\` is the narrowest mode that fits the week. An empty list of periods is an empty day: it keeps the previous day's last setting.
`)

export type WeeklyProgram = z.infer<typeof weekly_program>

const constraint_description = z
  .string()
  .describe('Description of the constraint, for display.')

const period_precision_constraint = z.object({
  constraint_name: z.literal('period_precision'),
  description: constraint_description,
  precision_minutes: z
    .number()
    .describe(
      'Period start times must fall on this interval, counted from the top of the hour.',
    ),
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    Period start times must fall on a fixed interval.
  `)

const limited_periods_constraint = z.object({
  constraint_name: z.literal('limited_periods'),
  description: constraint_description,
  max_periods_per_day: z
    .number()
    .describe('Maximum number of periods in each list of periods.'),
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    Each day can have only so many periods. Absent when there is no limit.
  `)

const limited_unique_settings_constraint = z.object({
  constraint_name: z.literal('limited_unique_settings'),
  description: constraint_description,
  max_unique_settings_per_week: z
    .number()
    .describe('Maximum number of distinct settings across the whole week.'),
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    The week can use only so many distinct settings. Absent when there is no limit.
  `)

const one_hvac_mode_per_week_constraint = z.object({
  constraint_name: z.literal('one_hvac_mode_per_week'),
  description: constraint_description,
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    Every period in the week must use the same HVAC mode setting.
  `)

const limited_hvac_mode_settings_constraint = z.object({
  constraint_name: z.literal('limited_hvac_mode_settings'),
  description: constraint_description,
  available_hvac_mode_settings: z
    .array(hvac_mode_setting)
    .describe('HVAC mode settings a period can use.'),
}).describe(`
    ---
    undocumented: Unreleased.
    ---
    Periods can use only some HVAC mode settings, which may be fewer than the device's \`available_hvac_mode_settings\`.
  `)

export const weekly_program_constraint = z.discriminatedUnion(
  'constraint_name',
  [
    period_precision_constraint,
    limited_periods_constraint,
    limited_unique_settings_constraint,
    one_hvac_mode_per_week_constraint,
    limited_hvac_mode_settings_constraint,
  ],
).describe(`
    ---
    undocumented: Unreleased.
    ---
    A rule a weekly program for this thermostat must follow. Seam checks \`/thermostats/replace_weekly_program\` requests against every constraint before sending the week to the thermostat.
  `)

export type WeeklyProgramConstraint = z.infer<typeof weekly_program_constraint>
