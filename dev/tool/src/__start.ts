//
// Copyright © 2022 Hardcore Engineering Inc.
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

import { prepareTools as prepareToolsRaw } from '@velcode/server-tool'

import { type Data, type Tx, type Version } from '@velcode/core'
import { type MigrateOperation } from '@velcode/model'
import builder, { getModelVersion, migrateOperations } from '@velcode/model-all'
import { devTool } from '.'

import { addLocation } from '@velcode/platform'
import { serverActivityId } from '@velcode/server-activity'
import { serverAiBotId } from '@velcode/server-ai-bot'
import { serverAttachmentId } from '@velcode/server-attachment'
import { serverCalendarId } from '@velcode/server-calendar'
import { serverCardId } from '@velcode/server-card'
import { serverChunterId } from '@velcode/server-chunter'
import { serverCollaborationId } from '@velcode/server-collaboration'
import { serverContactId } from '@velcode/server-contact'
import { serverDocumentId } from '@velcode/server-document'
import { serverDriveId } from '@velcode/server-drive'
import { serverGmailId } from '@velcode/server-gmail'
import { serverGuestId } from '@velcode/server-guest'
import { serverHrId } from '@velcode/server-hr'
import { serverInventoryId } from '@velcode/server-inventory'
import { serverLeadId } from '@velcode/server-lead'
import { serverNotificationId } from '@velcode/server-notification'
import { serverRecruitId } from '@velcode/server-recruit'
import { serverRequestId } from '@velcode/server-request'
import { serverSettingId } from '@velcode/server-setting'
import { serverTagsId } from '@velcode/server-tags'
import { serverTaskId } from '@velcode/server-task'
import { serverTelegramId } from '@velcode/server-telegram'
import { serverTimeId } from '@velcode/server-time'
import { serverTrackerId } from '@velcode/server-tracker'
import { serverViewId } from '@velcode/server-view'

addLocation(serverActivityId, () => import('@velcode/server-activity-resources'))
addLocation(serverAttachmentId, () => import('@velcode/server-attachment-resources'))
addLocation(serverCollaborationId, () => import('@velcode/server-collaboration-resources'))
addLocation(serverContactId, () => import('@velcode/server-contact-resources'))
addLocation(serverNotificationId, () => import('@velcode/server-notification-resources'))
addLocation(serverChunterId, () => import('@velcode/server-chunter-resources'))
addLocation(serverInventoryId, () => import('@velcode/server-inventory-resources'))
addLocation(serverLeadId, () => import('@velcode/server-lead-resources'))
addLocation(serverRecruitId, () => import('@velcode/server-recruit-resources'))
addLocation(serverSettingId, () => import('@velcode/server-setting-resources'))
addLocation(serverTaskId, () => import('@velcode/server-task-resources'))
addLocation(serverTrackerId, () => import('@velcode/server-tracker-resources'))
addLocation(serverTagsId, () => import('@velcode/server-tags-resources'))
addLocation(serverCardId, () => import('@velcode/server-card-resources'))
addLocation(serverCalendarId, () => import('@velcode/server-calendar-resources'))
addLocation(serverGmailId, () => import('@velcode/server-gmail-resources'))
addLocation(serverTelegramId, () => import('@velcode/server-telegram-resources'))
addLocation(serverHrId, () => import('@velcode/server-hr-resources'))
addLocation(serverRequestId, () => import('@velcode/server-request-resources'))
addLocation(serverViewId, () => import('@velcode/server-view-resources'))
addLocation(serverDocumentId, () => import('@velcode/server-document-resources'))
addLocation(serverTimeId, () => import('@velcode/server-time-resources'))
addLocation(serverGuestId, () => import('@velcode/server-guest-resources'))
addLocation(serverDriveId, () => import('@velcode/server-drive-resources'))
addLocation(serverAiBotId, () => import('@velcode/server-ai-bot-resources'))

function prepareTools (): {
  dbUrl: string
  txes: Tx[]
  version: Data<Version>
  migrateOperations: [string, MigrateOperation][]
} {
  return { ...prepareToolsRaw(builder().getTxes()), version: getModelVersion(), migrateOperations }
}

export function getMongoDBUrl (): string {
  const url = process.env.MONGO_URL
  if (url === undefined) {
    console.error('please provide mongo DB URL')
    process.exit(1)
  }
  return url
}

export function getAccountDBUrl (): string {
  const url = process.env.ACCOUNT_DB_URL
  if (url === undefined) {
    console.error('please provide mongo ACCOUNT_DB_URL')
    process.exit(1)
  }
  return url
}

export function getKvsUrl (): string {
  const url = process.env.KVS_URL
  if (url === undefined) {
    console.error('please provide KVS_URL')
    process.exit(1)
  }
  return url
}

devTool(prepareTools)
