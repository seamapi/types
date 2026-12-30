import * as z from 'zod/v3'

import {
  common_action_attempt_errors,
  common_failed_action_attempt,
  common_pending_action_attempt,
  common_succeeded_action_attempt,
} from './common.js'

const action_type = z.literal('SWITCH_OFF').describe(`
    ---
    undocumented: Unreleased.
    ---
    Action attempt to track the status of switching a device off. The attempt succeeds only once the device reports that it is off.
    `)

const device_offline_error = z
  .object({
    type: z.literal('device_offline').describe('Type of the error.'),
    message: z
      .string()
      .describe(
        'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
      ),
  })
  .describe('Error to indicate that the device is offline.')

const error = z.union([...common_action_attempt_errors, device_offline_error])

const result = z.object({}).describe('Result of the action.')

export const switch_off_action_attempt = z.discriminatedUnion('status', [
  common_pending_action_attempt.extend({
    action_type,
  }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Switching the device off is pending. The device has not yet reported that it is off.
    `),
  common_succeeded_action_attempt.extend({
    action_type,
    result,
  }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Switching the device off succeeded. The device reported that it is off.
    `),
  common_failed_action_attempt.extend({ action_type, error }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Switching the device off failed.
    `),
])
