//
// Copyright © 2023 Hardcore Engineering Inc.
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//
// See the License for the specific language governing permissions and
// limitations under the License.
//

import { AccountRole } from '@velcode/core'
import { Model, type Builder } from '@velcode/model'
import core from '@velcode/model-core'
import preference, { TPreference } from '@velcode/model-preference'
import notification from '@velcode/notification'

import desktopPreferences, { type DesktopNotificationPreference } from '@velcode/desktop-preferences'

export { desktopPreferencesId } from '@velcode/desktop-preferences'

@Model(desktopPreferences.class.DesktopNotificationPreference, preference.class.Preference)
export class TDesktopNotificationPreference extends TPreference implements DesktopNotificationPreference {
  showNotifications!: boolean
  playSound!: boolean
  bounceAppIcon!: boolean
  showUnreadCounter!: boolean
}

export function createModel (builder: Builder): void {
  builder.createModel(TDesktopNotificationPreference)

  builder.mixin(desktopPreferences.class.DesktopNotificationPreference, core.class.Class, core.mixin.TxAccessLevel, {
    createAccessLevel: AccountRole.Guest,
    updateAccessLevel: AccountRole.Guest,
    removeAccessLevel: AccountRole.Guest
  })

  builder.createDoc(
    notification.class.NotificationPreferencesGroup,
    core.space.Model,
    {
      label: desktopPreferences.string.SoundAndAppearance,
      icon: desktopPreferences.icon.NotificationMessage,
      presenter: desktopPreferences.component.DesktopPreferencesPresenter
    },
    desktopPreferences.ids.DesktopNotificationPreferencesGroup
  )
}
