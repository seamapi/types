import * as z from 'zod/v3'

import { common_event } from './common.js'

const access_method_event = common_event.extend({
  access_method_id: z
    .string()
    .uuid()
    .describe('ID of the affected access method.'),
  access_grant_ids: z
    .array(z.string().uuid())
    .describe('IDs of the access grants associated with this access method.'),
  access_grant_keys: z
    .array(z.string())
    .optional()
    .describe(
      'Keys of the access grants associated with this access method (if present).',
    ),
  mode: z
    .enum(['code', 'card', 'mobile_key', 'cloud_key', 'qr_code'])
    .optional()
    .describe(
      'Mode of the affected access method: `code`, `card`, `mobile_key`, `cloud_key`, or `qr_code`.',
    ),
})

export const access_method_issued_event = access_method_event.extend({
  event_type: z.literal('access_method.issued'),
  code: z
    .string()
    .optional()
    .describe(
      "The actual PIN code for code access methods (only present when mode is 'code').",
    ),
  is_backup_code: z
    .boolean()
    .optional()
    .describe(
      "Indicates whether the code is a backup code (only present when mode is 'code' and a backup code was used).",
    ),
}).describe(`
    ---
    route_path: /access_methods
    ---
    An access method was issued.
  `)

export type AccessMethodIssuedEvent = z.infer<typeof access_method_issued_event>

export const access_method_card_encoding_required_event =
  access_method_event.extend({
    event_type: z.literal('access_method.card_encoding_required'),
  }).describe(`
    ---
    route_path: /access_methods
    ---
    An access method representing a physical card requires encoding.
  `)

export type AccessMethodCardEncodingRequiredEvent = z.infer<
  typeof access_method_card_encoding_required_event
>

export const access_method_revoked_event = access_method_event.extend({
  event_type: z.literal('access_method.revoked'),
}).describe(`
    ---
    route_path: /access_methods
    ---
    An access method was revoked.
  `)

export const access_method_deleted_event = access_method_event.extend({
  event_type: z.literal('access_method.deleted'),
  failed_to_delete_access_code_ids: z
    .array(z.string().uuid())
    .optional()
    .describe(
      'IDs of the access codes that were still set on a device when the access method was deleted. Access may still be possible with these codes until Seam removes them from the device. Each access code keeps its own deletion lifecycle, so watch it for `access_code.deleted` or `access_code.failed_to_delete`. Only present when at least one access code was still set on a device.',
    ),
}).describe(`
    ---
    route_path: /access_methods
    ---
    An access method was deleted.
  `)

export const access_method_reissued_event = access_method_issued_event.extend({
  event_type: z.literal('access_method.reissued'),
}).describe(`
    ---
    route_path: /access_methods
    ---
    An access method was reissued.
  `)

export const access_method_created_event = access_method_event.extend({
  event_type: z.literal('access_method.created'),
}).describe(`
    ---
    route_path: /access_methods
    ---
    An access method was created.
  `)

export const access_method_delay_in_issuing_event = access_method_event.extend({
  event_type: z.literal('access_method.delay_in_issuing'),
}).describe(`
    ---
    route_path: /access_methods
    ---
    Seam has not yet issued this access method, even though its access grant is about to begin, so access may not be ready when the recipient arrives. Seam is still attempting to issue it, and the accompanying \`delay_in_issuing\` warning clears automatically once issuance succeeds.
  `)

export const access_method_failed_to_issue_event = access_method_event.extend({
  event_type: z.literal('access_method.failed_to_issue'),
}).describe(`
    ---
    route_path: /access_methods
    ---
    Seam was unable to issue this access method before its access grant started, so the recipient may be unable to access the space. This usually points to a problem that needs attention, such as an offline or disconnected device. Seam keeps retrying, and the accompanying \`failed_to_issue\` error clears automatically if the access method is eventually issued.
  `)

export const access_method_failed_to_delete_event = access_method_event.extend({
  event_type: z.literal('access_method.failed_to_delete'),
}).describe(`
    ---
    route_path: /access_methods
    ---
    Seam has not removed this access method from every device and access system in time after its access grant ended or the access method was deleted, so the recipient may still have access. This usually points to an offline or disconnected device. Seam keeps trying to remove it, and the accompanying \`failed_to_delete\` error clears automatically once the access method is removed.
  `)

export type AccessMethodCreatedEvent = z.infer<
  typeof access_method_created_event
>

export type AccessMethodRevokedEvent = z.infer<
  typeof access_method_revoked_event
>

export const access_method_events = [
  access_method_issued_event,
  access_method_revoked_event,
  access_method_card_encoding_required_event,
  access_method_deleted_event,
  access_method_reissued_event,
  access_method_created_event,
  access_method_delay_in_issuing_event,
  access_method_failed_to_issue_event,
  access_method_failed_to_delete_event,
] as const
