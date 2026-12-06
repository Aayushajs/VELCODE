import type { Ref } from '@velcode/core'
import type { DisplayInboxNotification, DocNotifyContext } from '@velcode/notification'
import type { IntlString } from '@velcode/platform'

export type InboxNotificationsFilter = 'all' | 'unread'

export type InboxData = Map<Ref<DocNotifyContext>, DisplayInboxNotification[]>

export interface SettingItem {
  id: string
  on: boolean
  label: IntlString
  onToggle: () => void
}
