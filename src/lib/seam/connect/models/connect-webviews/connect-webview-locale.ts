import * as z from 'zod/v3'

import { ui_locale } from '../ui-locale.js'

export const connect_webview_locale = z.enum([...ui_locale.options, 'he-IL'])
