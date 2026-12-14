import * as z from 'zod/v3'

import { datetime } from '../datetime.js'
import {
  common_action_attempt_errors,
  common_failed_action_attempt,
  common_pending_action_attempt,
  common_succeeded_action_attempt,
} from './common.js'

export const get_camera_clip_action_attempt = z.discriminatedUnion('status', [
  common_pending_action_attempt.extend({
    action_type: z.literal('GET_CAMERA_CLIP'),
  }),
  common_succeeded_action_attempt.extend({
    action_type: z.literal('GET_CAMERA_CLIP'),
    result: z.object({
      url: z.string().url().describe('Short-lived download URL for the clip.'),
      expires_at: datetime
        .optional()
        .describe(
          'When the download URL expires. Seam-signed URLs expire after about five minutes. Omitted when the expiry is unknown.',
        ),
      mime_type: z
        .string()
        .optional()
        .describe('MIME type of the clip, when known.'),
    }),
  }),
  common_failed_action_attempt.extend({
    action_type: z.literal('GET_CAMERA_CLIP'),
    error: z.union([
      ...common_action_attempt_errors,
      z.object({ type: z.literal('clip_not_found'), message: z.string() }),
      z.object({ type: z.literal('clip_expired'), message: z.string() }),
    ]),
  }),
])

export const get_camera_image_action_attempt = z.discriminatedUnion('status', [
  common_pending_action_attempt.extend({
    action_type: z.literal('GET_CAMERA_IMAGE'),
  }),
  common_succeeded_action_attempt.extend({
    action_type: z.literal('GET_CAMERA_IMAGE'),
    result: z.object({
      url: z.string().url().describe('Short-lived download URL for the image.'),
      expires_at: datetime
        .optional()
        .describe(
          'When the download URL expires. Seam-signed URLs expire after about five minutes. Omitted when the expiry is unknown.',
        ),
      mime_type: z
        .string()
        .optional()
        .describe('MIME type of the image, when known.'),
    }),
  }),
  common_failed_action_attempt.extend({
    action_type: z.literal('GET_CAMERA_IMAGE'),
    error: z.union([
      ...common_action_attempt_errors,
      z.object({ type: z.literal('image_not_found'), message: z.string() }),
      z.object({ type: z.literal('image_expired'), message: z.string() }),
    ]),
  }),
])
