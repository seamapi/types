import * as z from 'zod/v3'

import {
  common_action_attempt_errors,
  common_failed_action_attempt,
  common_pending_action_attempt,
  common_succeeded_action_attempt,
} from './common.js'

const action_type = z.literal('SWITCH_ON').describe(`
    ---
    undocumented: Unreleased.
    ---
    Action attempt to track the status of switching a device on. The attempt succeeds only once the device reports that it is on.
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

const switch_off_timer_running_error = z
  .object({
    type: z.literal('switch_off_timer_running').describe('Type of the error.'),
    message: z
      .string()
      .describe(
        'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
      ),
  })
  .describe(
    'Error to indicate that the device is already on with a timer running, and the request did not include `duration_seconds` to replace it.',
  )

const switch_off_timer_not_confirmed_error = z
  .object({
    type: z
      .literal('switch_off_timer_not_confirmed')
      .describe('Type of the error.'),
    message: z
      .string()
      .describe(
        'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
      ),
  })
  .describe(
    'Error to indicate that the device switched on but did not confirm the requested timer.',
  )

const error = z.union([
  ...common_action_attempt_errors,
  device_offline_error,
  switch_off_timer_running_error,
  switch_off_timer_not_confirmed_error,
])

const result = z.object({}).describe('Result of the action.')

export const switch_on_action_attempt = z.discriminatedUnion('status', [
  common_pending_action_attempt.extend({
    action_type,
  }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Switching the device on is pending. The device has not yet reported that it is on.
    `),
  common_succeeded_action_attempt.extend({
    action_type,
    result,
  }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Switching the device on succeeded. The device reported that it is on.
    `),
  common_failed_action_attempt.extend({ action_type, error }).describe(`
    ---
    undocumented: Unreleased.
    ---
    Switching the device on failed.
    `),
])
