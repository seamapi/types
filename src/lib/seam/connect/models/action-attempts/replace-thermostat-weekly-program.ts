import * as z from 'zod/v3'

import { weekly_program } from '../thermostats/weekly-program.js'
import {
  common_failed_action_attempt,
  common_pending_action_attempt,
  common_succeeded_action_attempt,
} from './common.js'

const action_type = z.literal('REPLACE_THERMOSTAT_WEEKLY_PROGRAM').describe(`
    ---
    undocumented: Unreleased.
    ---
    Action attempt to track the status of replacing a thermostat's weekly program.
    `)

const error = z
  .object({
    type: z.string().describe('Type of the error.'),
    message: z
      .string()
      .describe(
        'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
      ),
  })
  .describe('Error associated with the action.')

const result = z
  .object({
    weekly_program: weekly_program.nullable().optional().describe(`
      The weekly program the thermostat reported after replacing it, the same as \`device.properties.weekly_program\`. \`null\` when the thermostat runs no program. If the thermostat didn't show the new week in time, this is the week it last reported, and the device has a \`weekly_program_not_confirmed\` warning until it does. Left out when Seam has never read the thermostat's week.
    `),
  })
  .describe('Result of the action.')

export const replace_thermostat_weekly_program_action_attempt =
  z.discriminatedUnion('status', [
    common_pending_action_attempt.extend({
      action_type,
    }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Replacing the weekly program is pending.
    `),
    common_succeeded_action_attempt.extend({
      action_type,
      result,
    }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Replacing the weekly program succeeded.
    `),
    common_failed_action_attempt.extend({ action_type, error }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Replacing the weekly program failed.
    `),
  ])
