import * as z from 'zod/v3'

import { datetime } from '../datetime.js'
import {
  common_action_attempt_errors,
  common_failed_action_attempt,
  common_pending_action_attempt,
  common_succeeded_action_attempt,
} from './common.js'

const action_type = z
  .literal('GET_QR_CODE')
  .describe(
    'Action attempt to track the status of getting the current QR code of an access method.',
  )

const qr_code_unavailable_error = z
  .object({
    type: z
      .literal('qr_code_unavailable')
      .describe(
        'Error type to indicate that the QR code cannot be shown. The access method is not issued yet or was revoked, its Access Grant has ended, or the QR code that this action attempt returned has expired.',
      ),
    message: z
      .string()
      .describe(
        'Detailed description of the error. Provides insights into the issue and potentially how to rectify it.',
      ),
  })
  .describe('Error to indicate that the QR code cannot be shown.')

const error = z.union([
  ...common_action_attempt_errors,
  qr_code_unavailable_error,
])

const result = z
  .object({
    access_method_id: z
      .string()
      .uuid()
      .describe('ID of the access method that the QR code belongs to.'),
    svg: z
      .string()
      .optional()
      .describe(
        'QR code as SVG markup, black on white, with a logo in the middle. Anyone who has it can open the door. Returned when you get the action attempt, for at most 10 minutes after it succeeds. Omitted when you list action attempts.',
      ),
    expires_at: datetime
      .optional()
      .describe(
        'Date and time at which the QR code stops working. Request a new QR code shortly before then. Omitted when the QR code does not change, in which case you can print or email it.',
      ),
  })
  .describe('Result of getting the QR code of an access method.')

export const get_qr_code_action_attempt = z.discriminatedUnion('status', [
  common_pending_action_attempt
    .extend({ action_type })
    .describe('Getting the QR code of an access method is pending.'),
  common_succeeded_action_attempt
    .extend({ action_type, result })
    .describe('Getting the QR code of an access method succeeded.'),
  common_failed_action_attempt
    .extend({ action_type, error })
    .describe('Getting the QR code of an access method failed.'),
])

export type GetQrCodeActionAttempt = z.infer<typeof get_qr_code_action_attempt>
