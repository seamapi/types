import * as z from 'zod/v3'

import { datetime } from '../datetime.js'

const common_pool_schedule_issue = z.object({
  created_at: datetime.describe(
    'Date and time at which Seam created the issue.',
  ),
  message: z
    .string()
    .describe(
      'Detailed description of the issue. Provides insights into the issue and potentially how to rectify it.',
    ),
})

const heating_set_point_out_of_range_error = common_pool_schedule_issue.extend({
  error_code: z
    .literal('heating_set_point_out_of_range')
    .describe(
      'Unique identifier of the type of error. Enables quick recognition and categorization of the issue.',
    ),
}).describe(`
    ---
    resource_type: pool_schedule
    ---
    Indicates that the pool schedule's set point is outside the range the pool or spa now accepts, so Seam will not heat to it. Update the schedule to a set point within the device's \`properties.min_heating_set_point_*\` and \`properties.max_heating_set_point_*\` range. If a reservation automation created the schedule, change the set point in the automation instead.
    `)

const pool_schedule_error = z
  .discriminatedUnion('error_code', [heating_set_point_out_of_range_error])
  .describe('Error associated with the pool schedule.')

const water_not_circulating_warning = common_pool_schedule_issue.extend({
  warning_code: z
    .literal('water_not_circulating')
    .describe(
      'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.',
    ),
}).describe(`
    ---
    resource_type: pool_schedule
    ---
    Indicates that the pool schedule is active but the pool or spa water is not circulating, so the heater cannot heat it. The warning message says whether Seam will start circulation. If Seam cannot start it for this pool or spa, or the schedule's \`will_start_circulation\` is \`false\`, the water heats once the pool's own pump schedule or someone at the pool starts the pump.
    `)

const schedule_activation_may_fail_warning = common_pool_schedule_issue.extend({
  warning_code: z
    .literal('schedule_activation_may_fail')
    .describe(
      'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.',
    ),
}).describe(`
    ---
    resource_type: pool_schedule
    ---
    Indicates that Seam may be unable to change the pool or spa heating when the pool schedule starts or ends. The warning message explains the cause, for example the pool controller being offline or in service mode. Present while the schedule is active or starts within an hour; Seam keeps retrying and the warning clears once the cause does.
    `)

const pool_schedule_warning = z
  .discriminatedUnion('warning_code', [
    water_not_circulating_warning,
    schedule_activation_may_fail_warning,
  ])
  .describe('Warning associated with the pool schedule.')

export const pool_schedule = z.object({
  pool_schedule_id: z.string().uuid().describe('ID of the pool schedule.'),
  device_id: z
    .string()
    .uuid()
    .describe(
      'ID of the device for the pool or spa water that the schedule heats.',
    ),
  workspace_id: z
    .string()
    .uuid()
    .describe('ID of the workspace that contains the pool schedule.'),
  name: z
    .string()
    .nullable()
    .describe('User-friendly name to identify the pool schedule.'),
  pool_schedule_key: z
    .string()
    .optional()
    .describe(
      'Your key for the pool schedule, for example the ID of the reservation it heats the pool for. Pool schedules that reservation automations create use the reservation key.',
    ),
  starts_at: datetime.describe(
    'Date and time at which Seam starts heating the pool or spa, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Heating can take hours, so set this early enough for the water to reach the set point.',
  ),
  ends_at: datetime.describe(
    'Date and time at which Seam stops heating for this schedule, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Unless another schedule is active, Seam turns the heating off.',
  ),
  temperature_setting: z
    .object({
      heating_set_point_celsius: z
        .number()
        .nullable()
        .describe(
          'Temperature to which Seam heats the water during the schedule, in °C. `null` when the reservation automation that created the schedule has no set point. Seam then turns heating on and keeps the set point the controller already holds.',
        ),
      heating_set_point_fahrenheit: z
        .number()
        .nullable()
        .describe(
          'Temperature to which Seam heats the water during the schedule, in °F. `null` when the reservation automation that created the schedule has no set point. Seam then turns heating on and keeps the set point the controller already holds.',
        ),
    })
    .describe('Temperature setting that Seam applies during the schedule.'),
  will_start_circulation: z
    .boolean()
    .describe(
      'Indicates whether Seam starts water circulation during the schedule when heating is on but the water is not circulating. Not every pool or spa supports this. Seam stops only circulation that it started.',
    ),
  created_at: datetime.describe(
    'Date and time at which the pool schedule was created.',
  ),
  errors: z
    .array(pool_schedule_error)
    .describe('Errors associated with the pool schedule.'),
  warnings: z
    .array(pool_schedule_warning)
    .describe('Warnings associated with the pool schedule.'),
}).describe(`
  ---
  route_path: /pools/schedules
  ---
  Represents a pool schedule, which heats pool or spa water to a set point between a start and an end time. When schedules on the same water overlap, Seam heats to the highest set point among them. A heater only heats water that is flowing through it, so Seam starts circulation when it is needed and the pool or spa supports it, unless \`will_start_circulation\` is \`false\`. Seam never moves valves.
`)

export type PoolSchedule = z.infer<typeof pool_schedule>
