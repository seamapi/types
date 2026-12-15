import * as z from 'zod/v3'

import { css_color, hex_color_code } from '../colors.js'
import { customer_portal_features } from '../customer/customer-portal.js'
import { datetime } from '../datetime.js'

export const customer_portal_theme = z.object({
  primary_color: hex_color_code.optional(),
  primary_foreground_color: hex_color_code.optional(),
  secondary_color: hex_color_code.optional(),
  secondary_foreground_color: hex_color_code.optional(),
  font_family: z.string().optional(),
  mono_font_family: z.string().optional(),
})

const instant_key_theme_colors = z
  .object({
    background: css_color.optional().describe('App background.'),
    foreground: css_color.optional().describe('Default text color.'),
    card: css_color.optional().describe('Card background.'),
    card_foreground: css_color.optional().describe('Text color on cards.'),
    popover: css_color.optional().describe('Dialog and sheet background.'),
    popover_foreground: css_color
      .optional()
      .describe('Text color on dialogs and sheets.'),
    primary: css_color.optional().describe('Primary buttons and highlights.'),
    primary_foreground: css_color
      .optional()
      .describe('Text color on `primary`.'),
    secondary: css_color.optional().describe('Secondary buttons.'),
    secondary_foreground: css_color
      .optional()
      .describe('Text color on `secondary`.'),
    muted: css_color
      .optional()
      .describe('Subtle backgrounds, such as the unlock sheet header.'),
    muted_foreground: css_color.optional().describe('Secondary text.'),
    accent: css_color.optional().describe('Pressed and hovered backgrounds.'),
    accent_foreground: css_color.optional().describe('Text color on `accent`.'),
    destructive: css_color
      .optional()
      .describe('Errors and destructive actions.'),
    destructive_foreground: css_color
      .optional()
      .describe('Text color on `destructive`.'),
    border: css_color.optional().describe('Borders and dividers.'),
    input: css_color.optional().describe('Input borders.'),
    ring: css_color.optional().describe('Focus rings.'),
    success: css_color.optional().describe('Successful unlocks.'),
    success_foreground: css_color
      .optional()
      .describe('Text color on `success`.'),
    key_card: css_color.optional().describe('Start of the key card gradient.'),
    key_card_end: css_color
      .optional()
      .describe('End of the key card gradient.'),
    key_card_foreground: css_color
      .optional()
      .describe('Text and logo color on the key card.'),
    unlock: css_color
      .optional()
      .describe('Start of the unlock button gradient.'),
    unlock_end: css_color
      .optional()
      .describe('End of the unlock button gradient.'),
    unlock_foreground: css_color
      .optional()
      .describe('Icon color on the unlock button.'),
  })
  .strict()

export const instant_key_theme = z.object({
  radius: z
    .string()
    .regex(
      /^(?:\d+\.?\d*|\.\d+)(?:rem|px)?$/,
      'Must be a length in `rem` or `px`, like `0.875rem` or `14px`',
    )
    .optional()
    .describe(
      'Corner radius for the Instant Key UI, as a CSS length such as `0.875rem` or `14px`.',
    ),
  font_family: z
    .string()
    .max(200)
    .optional()
    .describe(
      'Font family for the Instant Key UI. The apps use the closest system typeface: sans-serif, serif, or monospace.',
    ),
  key_card_texture: z
    .enum(['default', 'none'])
    .optional()
    .describe(
      'Whether the key card shows its default texture over the key card gradient, or the gradient alone.',
    ),
  light: instant_key_theme_colors
    .optional()
    .describe(
      "Light-mode colors, named after shadcn/ui's CSS variables in snake_case. Values are CSS colors in hex, `oklch()`, `rgb()`, or `hsl()` form. Colors you omit use the Seam default.",
    ),
  dark: instant_key_theme_colors
    .optional()
    .describe(
      'Dark-mode colors, in the same form as `light`. When omitted, dark mode uses the Seam default with your `primary`, `primary_foreground`, and `ring` colors.',
    ),
})

const connect_webview_theme_colors = z
  .object({
    background: css_color.optional().describe('Page background.'),
    foreground: css_color.optional().describe('Default text color.'),
    card: css_color
      .optional()
      .describe('Background of cards, such as brand and device rows.'),
    muted: css_color
      .optional()
      .describe('Subtle backgrounds, such as notices and empty states.'),
    muted_foreground: css_color.optional().describe('Secondary text.'),
    accent: css_color
      .optional()
      .describe(
        'Hovered rows, such as brands and devices. Defaults to `muted`.',
      ),
    accent_foreground: css_color
      .optional()
      .describe('Text color on `accent`. Defaults to `foreground`.'),
    border: css_color.optional().describe('Borders and dividers.'),
    input: css_color.optional().describe('Input borders.'),
    primary: css_color.optional().describe('Primary buttons and highlights.'),
    primary_foreground: css_color
      .optional()
      .describe('Text color on `primary`.'),
    secondary: css_color.optional().describe('Secondary buttons.'),
    secondary_foreground: css_color
      .optional()
      .describe('Text color on `secondary`.'),
    destructive: css_color.optional().describe('Errors.'),
    success: css_color.optional().describe('Successful connections.'),
    ring: css_color.optional().describe('Focus rings.'),
  })
  .strict()

export const connect_webview_theme = z.object({
  mode: z
    .enum(['light', 'dark', 'system'])
    .optional()
    .describe(
      "Whether the Connect Webview is always light, always dark, or follows the user's device setting. Defaults to `system`.",
    ),
  radius: z
    .string()
    .regex(
      /^(?:\d+\.?\d*|\.\d+)(?:rem|px)?$/,
      'Must be a length in `rem` or `px`, like `0.5rem` or `8px`',
    )
    .optional()
    .describe(
      'Corner radius for buttons, inputs and cards, as a CSS length such as `0.5rem` or `8px`.',
    ),
  font_family: z
    .string()
    .max(200)
    .regex(
      /^[A-Za-z0-9 ]+$/,
      'Must be a font family name, such as `Inter` or `Open Sans`',
    )
    .optional()
    .describe(
      'Google Fonts family for the Connect Webview, such as `Inter`. Falls back to the system font.',
    ),
  light: connect_webview_theme_colors
    .optional()
    .describe(
      'Light-mode colors. Values are CSS colors in hex, `oklch()`, `rgb()`, or `hsl()` form. Colors you omit use the Seam default.',
    ),
  dark: connect_webview_theme_colors
    .optional()
    .describe(
      "Dark-mode colors, in the same form as `light`, used when the user's device is in dark mode. When omitted, dark mode uses the Seam default, keeping a `primary` set in `light` together with its `primary_foreground` and `ring`.",
    ),
})

export const message_overrides = z.record(
  z.string(),
  z.record(z.string(), z.string()),
)

export const reservation_details_page_customization = z
  .object({
    page_layout: z
      .enum(['portal', 'horizontal', 'compact'])
      .optional()
      .describe(
        "How the page is laid out. `portal` is the customer portal's reservation page, a centered column with Access, Space, and Guest tabs. `horizontal` keeps a summary of the stay and its devices on the left while the access methods scroll on the right. `compact` puts everything in one card, read top to bottom.",
      ),
  })
  .strict()

export const page_customization = z
  .object({
    reservation_details: reservation_details_page_customization
      .optional()
      .describe('Customization for the reservation details page.'),
  })
  .strict()

export const customization_profile = z.object({
  workspace_id: z.string().uuid(),
  name: z.string().nullable(),
  customization_profile_id: z.string().uuid(),
  customer_key: z
    .string()
    .nullable()
    .describe(
      'Key of the customer that owns the profile, or `null` for a workspace-level profile. A customer can own a profile without using it; the profile a customer uses is `customization_profile_id` on the customer.',
    ),
  created_at: datetime,
  is_workspace_default: z
    .boolean()
    .describe(
      "Whether this is the workspace's default profile, used for access grants and Instant Keys created without a customization profile.",
    ),
  logo_url: z.string().url().optional(),
  qr_code_logo_url: z
    .string()
    .url()
    .optional()
    .describe(
      'Image shown in the middle of QR codes for access methods that use this profile. Set by uploading an image. When absent, QR codes show the Seam logo.',
    ),
  primary_color: z.string().optional(),
  secondary_color: z.string().optional(),
  customer_portal_theme: customer_portal_theme.optional(),
  instant_key_theme: instant_key_theme
    .optional()
    .describe('Theme for the Instant Keys apps.'),
  connect_webview_theme: connect_webview_theme
    .optional()
    .describe(
      'Theme for Connect Webview v2, for webviews created with this profile or for customers that use it. The original Connect Webview ignores it.',
    ),
  message_overrides: message_overrides.optional(),
  customer_portal_features: customer_portal_features
    .optional()
    .describe(
      "Features for customer portals that use this profile. A setting passed when creating the portal takes precedence over the profile's. Changes apply to existing portals the next time they load.",
    ),
  page_customization: page_customization
    .optional()
    .describe(
      'Customization for pages that customers using this profile see, keyed by page. Each page uses its default for any field left out.',
    ),
}).describe(`
  ---
  title: Customization Profile
  undocumented: Unreleased.
  route_path: /workspaces/customization_profiles
  ---
  A customization profile.
`)

export type CustomizationProfile = z.infer<typeof customization_profile>
