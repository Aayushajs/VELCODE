//
// Copyright © 2020 Anticrm Platform Contributors.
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

// Import migrate operations.
import { type MigrateOperation } from '@velcode/model'
import { activityOperation } from '@velcode/model-activity'
import { aiBotId, aiBotOperation } from '@velcode/model-ai-bot'
import { analyticsCollectorOperation } from '@velcode/model-analytics-collector'
import { attachmentOperation } from '@velcode/model-attachment'
import { bitrixOperation } from '@velcode/model-bitrix'
import { boardOperation } from '@velcode/model-board'
import { calendarOperation } from '@velcode/model-calendar'
import { cardOperation } from '@velcode/model-card'
import { chatId, chatOperation } from '@velcode/model-chat'
import { chunterOperation } from '@velcode/model-chunter'
import { communicationId, communicationOperation } from '@velcode/model-communication'
import { contactOperation } from '@velcode/model-contact'
import { documentsOperation } from '@velcode/model-controlled-documents'
import { coreOperation } from '@velcode/model-core'
import { documentOperation } from '@velcode/model-document'
import { driveOperation } from '@velcode/model-drive'
import { githubOperation, githubOperationPreTime } from '@velcode/model-github'
import { gmailOperation } from '@velcode/model-gmail'
import { guestOperation } from '@velcode/model-guest'
import { hrOperation } from '@velcode/model-hr'
import { inboxId, inboxOperation } from '@velcode/model-inbox'
import { inventoryOperation } from '@velcode/model-inventory'
import { leadOperation } from '@velcode/model-lead'
import { loveId, loveOperation } from '@velcode/model-love'
import { notificationOperation } from '@velcode/model-notification'
import { preferenceOperation } from '@velcode/model-preference'
import { processId, processOperation } from '@velcode/model-process'
import { productsOperation } from '@velcode/model-products'
import { questionsOperation } from '@velcode/model-questions'
import { ratingOperation } from '@velcode/model-rating'
import { recorderId, recorderOperation } from '@velcode/model-recorder'
import { recruitOperation } from '@velcode/model-recruit'
import { requestOperation } from '@velcode/model-request'
import { activityServerOperation } from '@velcode/model-server-activity'
import { settingOperation } from '@velcode/model-setting'
import { surveyOperation } from '@velcode/model-survey'
import { tagsOperation } from '@velcode/model-tags'
import { taskOperation } from '@velcode/model-task'
import { telegramOperation } from '@velcode/model-telegram'
import { templatesOperation } from '@velcode/model-templates'
import { testManagementOperation } from '@velcode/model-test-management'
import { textEditorOperation } from '@velcode/model-text-editor'
import { timeOperation } from '@velcode/model-time'
import { trackerOperation } from '@velcode/model-tracker'
import { trainingOperation } from '@velcode/model-training'
import { viewOperation } from '@velcode/model-view'
import { workbenchOperation } from '@velcode/model-workbench'

export const migrateOperations: [string, MigrateOperation][] = [
  ['core', coreOperation],
  ['rating', ratingOperation],
  ['activity', activityOperation],
  ['card', cardOperation],
  ['chunter', chunterOperation],
  ['calendar', calendarOperation],
  ['gmail', gmailOperation],
  ['templates', templatesOperation],
  ['telegram', telegramOperation],
  ['task', taskOperation],
  ['attachment', attachmentOperation],
  ['lead', leadOperation],
  ['preference', preferenceOperation],
  ['recruit', recruitOperation],
  ['view', viewOperation],
  ['contact', contactOperation],
  ['guest', guestOperation],
  ['tags', tagsOperation],
  ['setting', settingOperation],
  ['tracker', trackerOperation],
  ['documents', documentsOperation],
  ['questions', questionsOperation],
  ['training', trainingOperation],
  ['request', requestOperation],
  ['products', productsOperation],
  ['board', boardOperation],
  ['hr', hrOperation],
  ['document', documentOperation],
  ['drive', driveOperation],
  ['bitrix', bitrixOperation],
  ['inventiry', inventoryOperation],
  ['github', githubOperation],
  ['pre-time', githubOperationPreTime],
  ['time', timeOperation],
  [loveId, loveOperation],
  ['activityServer', activityServerOperation],
  ['textEditorOperation', textEditorOperation],
  // We should call notification migration after activityServer and chunter
  ['notification', notificationOperation],
  ['analyticsCollector', analyticsCollectorOperation],
  ['workbench', workbenchOperation],
  ['testManagement', testManagementOperation],
  ['survey', surveyOperation],
  [aiBotId, aiBotOperation],
  [chatId, chatOperation],
  [inboxId, inboxOperation],
  [processId, processOperation],
  [communicationId, communicationOperation],
  [recorderId, recorderOperation]
]
