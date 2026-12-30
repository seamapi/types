import * as z from 'zod/v3'

import { activate_climate_preset_action_attempt } from './activate-climate-preset.js'
import { activate_weekly_program_action_attempt } from './activate-weekly-program.js'
import { assign_credential_action_attempt } from './assign-credential.js'
import { configure_auto_lock_action_attempt } from './configure-auto-lock.js'
import { convert_access_code_to_managed_action_attempt } from './convert-access-code-to-managed.js'
import { deprecated_action_attempts } from './deprecated.js'
import { encode_credential_action_attempt } from './encode-credential.js'
import {
  get_camera_clip_action_attempt,
  get_camera_image_action_attempt,
} from './get-camera-media.js'
import { get_qr_code_action_attempt } from './get-qr-code.js'
import { lock_door_action_attempt } from './lock-door.js'
import { pause_speaker_playback_action_attempt } from './pause-speaker-playback.js'
import { play_speaker_audio_clip_action_attempt } from './play-speaker-audio-clip.js'
import { play_speaker_chime_action_attempt } from './play-speaker-chime.js'
import { play_speaker_favorite_action_attempt } from './play-speaker-favorite.js'
import { push_thermostat_programs_action_attempt } from './push-thermostat-programs.js'
import { replace_thermostat_weekly_program_action_attempt } from './replace-thermostat-weekly-program.js'
import { reset_sandbox_workspace_action_attempt } from './reset-sandbox-workspace.js'
import { resume_speaker_playback_action_attempt } from './resume-speaker-playback.js'
import { scan_credential_action_attempt } from './scan-credential.js'
import { scan_to_assign_credential_action_attempt } from './scan-to-assign-credential.js'
import { set_fan_mode_action_attempt } from './set-fan-mode.js'
import { set_hvac_mode_action_attempt } from './set-hvac-mode.js'
import { set_speaker_mute_action_attempt } from './set-speaker-mute.js'
import { set_speaker_volume_action_attempt } from './set-speaker-volume.js'
import { set_temperature_controller_mode_action_attempt } from './set-temperature-controller-mode.js'
import { simulate_keypad_code_entry_action_attempt } from './simulate-keypad-code-entry.js'
import { simulate_manual_lock_via_keypad_action_attempt } from './simulate-manual-lock-via-keypad.js'
import { switch_off_action_attempt } from './switch-off.js'
import { switch_on_action_attempt } from './switch-on.js'
import { unlock_door_action_attempt } from './unlock-door.js'

export const action_attempt = z.union([
  ...get_camera_clip_action_attempt.options,
  ...get_camera_image_action_attempt.options,
  ...lock_door_action_attempt.options,
  ...unlock_door_action_attempt.options,
  ...scan_credential_action_attempt.options,
  ...encode_credential_action_attempt.options,
  ...scan_to_assign_credential_action_attempt.options,
  ...assign_credential_action_attempt.options,
  ...get_qr_code_action_attempt.options,
  ...reset_sandbox_workspace_action_attempt.options,
  ...set_fan_mode_action_attempt.options,
  ...set_hvac_mode_action_attempt.options,
  ...activate_climate_preset_action_attempt.options,
  ...activate_weekly_program_action_attempt.options,
  ...simulate_keypad_code_entry_action_attempt.options,
  ...simulate_manual_lock_via_keypad_action_attempt.options,
  ...push_thermostat_programs_action_attempt.options,
  ...replace_thermostat_weekly_program_action_attempt.options,
  ...configure_auto_lock_action_attempt.options,
  ...convert_access_code_to_managed_action_attempt.options,
  ...set_speaker_volume_action_attempt.options,
  ...set_speaker_mute_action_attempt.options,
  ...pause_speaker_playback_action_attempt.options,
  ...resume_speaker_playback_action_attempt.options,
  ...play_speaker_chime_action_attempt.options,
  ...play_speaker_favorite_action_attempt.options,
  ...play_speaker_audio_clip_action_attempt.options,
  ...set_temperature_controller_mode_action_attempt.options,
  ...switch_on_action_attempt.options,
  ...switch_off_action_attempt.options,
  ...deprecated_action_attempts,
]).describe(`
  ---
  route_path: /action_attempts
  ---
  Represents an action attempt that enables you to keep track of the progress of your action that affects a physical device or system.actions against a device. Action attempts are useful because the physical world is intrinsically asynchronous.

  When you request for a device to perform an action, the Seam API immediately returns an action attempt object. In the background, the Seam API performs the action.

  See also [Action Attempts](https://www.seam.co/docs/core-concepts/action-attempts).
`)

export type ActionAttempt = z.infer<typeof action_attempt>
