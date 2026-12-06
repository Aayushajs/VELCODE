//
// Copyright © 2024 Hardcore Engineering Inc
//

import { configureAnalyticsProviders } from '@velcode/analytics-providers'
import { type Config } from './platform'

export function configureAnalytics (config: Config) {
  configureAnalyticsProviders(config)
}
