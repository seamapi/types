import * as z from 'zod/v3'

import { datetime } from '../datetime.js'

export const common_event = z.object({
  event_id: z.string().uuid().describe('ID of the event.'),
  workspace_id: z
    .string()
    .uuid()
    .describe('ID of the workspace associated with the event.'),
  created_at: datetime.describe(
    'Date and time at which the event was created.',
  ),
  occurred_at: datetime.describe('Date and time at which the event occurred.'),
  event_description: z
    .string()
    .describe(
      'Human-readable description of the event. Persisted when the event is created (so the creating code, including a provider, can supply a tailored description) and otherwise derived from the event.',
    ),
})

const error_code_description =
  'Unique identifier of the type of error. Enables quick recognition and categorization of the issue.'
const warning_code_description =
  'Unique identifier of the type of warning. Enables quick recognition and categorization of the issue.'

export const common_event_error = z
  .object({
    created_at: datetime.describe(
      'Date and time at which Seam created the error.',
    ),
    message: z
      .string()
      .describe(
        'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
      ),
    error_code: z.string().describe(error_code_description),
  })
  .describe(
    'Error associated with the resource, including the error code, message, and creation timestamp.',
  )

export const common_event_warning = z
  .object({
    created_at: datetime.describe(
      'Date and time at which Seam created the warning.',
    ),
    message: z
      .string()
      .describe(
        'Detailed description of the warning. Provides insights into the issue and potentially how to rectify it.',
      ),
    warning_code: z.string().describe(warning_code_description),
  })
  .describe(
    'Warning associated with the resource, including the warning code, message, and creation timestamp.',
  )

export const lock_access_denied_reason = z
  .enum([
    'unknown_code',
    'expired_code',
    'blocklisted_code',
    'too_many_attempts',
    'blocked_by_privacy_mode',
    'credential_error',
    'connection_error',
  ])
  .describe(
    'Normalized reason a lock denied access. Provider-agnostic; not all providers report every value.',
  )

export type LockAccessDeniedReason = z.infer<typeof lock_access_denied_reason>

export const lock_actuation_label = z
  .enum([
    'thumbturn',
    'inside_button',
    'keypad_lock_button',
    'mechanical_key',
    'interior_handle',
    'exterior_handle',
    'request_to_exit',
    'inside',
    'outside',
  ])
  .describe(
    'Label describing how a lock was locked or unlocked, based on what the provider reports. Physical controls, for a `manual` action: `thumbturn` (the inside thumbturn), `inside_button` (a button on the inside of the lock), `keypad_lock_button` (the lock button on the outside keypad, pressed without entering a code), `mechanical_key` (a physical key in the cylinder), `interior_handle` (the inside handle or lever), `exterior_handle` (the outside handle or lever), `request_to_exit` (a request-to-exit device). Side of the door: `inside` or `outside`. Not all providers report every label.',
  )

export type LockActuationLabel = z.infer<typeof lock_actuation_label>
