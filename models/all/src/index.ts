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

import core, { coreId, type Data, type PluginConfiguration, type Ref, type Tx, type Version } from '@velcode/core'

import { Builder } from '@velcode/model'
import { activityId, createModel as activityModel } from '@velcode/model-activity'
import { aiBotId, createModel as aiBotModel } from '@velcode/model-ai-bot'
import { attachmentId, createModel as attachmentModel } from '@velcode/model-attachment'
import bitrix, { bitrixId, createModel as bitrixModel } from '@velcode/model-bitrix'
import board, { boardId, createModel as boardModel } from '@velcode/model-board'
import calendar, { calendarId, createModel as calendarModel } from '@velcode/model-calendar'
import card, { cardId, createModel as cardModel } from '@velcode/model-card'
import chunter, { chunterId, createModel as chunterModel } from '@velcode/model-chunter'
import contact, { contactId, createModel as contactModel } from '@velcode/model-contact'
import { createModel as coreModel } from '@velcode/model-core'
import { desktopDownloadsId, createModel as desktopDownloadsModel } from '@velcode/model-desktop-downloads'
import { desktopPreferencesId, createModel as desktopPreferencesModel } from '@velcode/model-desktop-preferences'
import { driveId, createModel as driveModel } from '@velcode/model-drive'
import gmail, { gmailId, createModel as gmailModel } from '@velcode/model-gmail'
import { guestId, createModel as guestModel } from '@velcode/model-guest'
import hr, { hrId, createModel as hrModel } from '@velcode/model-hr'
import inventory, { inventoryId, createModel as inventoryModel } from '@velcode/model-inventory'
import lead, { leadId, createModel as leadModel } from '@velcode/model-lead'
import { mediaId, createModel as mediaModel } from '@velcode/model-media'
import notification, { notificationId, createModel as notificationModel } from '@velcode/model-notification'
import { preferenceId, createModel as preferenceModel } from '@velcode/model-preference'
import presentation, { presentationId, createModel as presentationModel } from '@velcode/model-presentation'
import rating, { ratingId, createModel as ratingModel } from '@velcode/model-rating'
import { recorderId, createModel as recorderModel } from '@velcode/model-recorder'
import recruit, { recruitId, createModel as recruitModel } from '@velcode/model-recruit'
import { requestId, createModel as requestModel } from '@velcode/model-request'
import { serverActivityId, createModel as serverActivityModel } from '@velcode/model-server-activity'
import { serverAiBotId, createModel as serverAiBotModel } from '@velcode/model-server-ai-bot'
import { serverAttachmentId, createModel as serverAttachmentModel } from '@velcode/model-server-attachment'
import { serverCalendarId, createModel as serverCalendarModel } from '@velcode/model-server-calendar'
import { serverCardId, createModel as serverCardModel } from '@velcode/model-server-card'
import { serverChunterId, createModel as serverChunterModel } from '@velcode/model-server-chunter'
import {
  serverCollaborationId,
  createModel as serverCollaborationModel
} from '@velcode/model-server-collaboration'
import { serverContactId, createModel as serverContactModel } from '@velcode/model-server-contact'
import { serverCoreId, createModel as serverCoreModel } from '@velcode/model-server-core'
import { serverDriveId, createModel as serverDriveModel } from '@velcode/model-server-drive'
import { serverGmailId, createModel as serverGmailModel } from '@velcode/model-server-gmail'
import { serverGuestId, createModel as serverGuestModel } from '@velcode/model-server-guest'
import { serverHrId, createModel as serverHrModel } from '@velcode/model-server-hr'
import { serverInventoryId, createModel as serverInventoryModel } from '@velcode/model-server-inventory'
import { serverLeadId, createModel as serverLeadModel } from '@velcode/model-server-lead'
import { serverNotificationId, createModel as serverNotificationModel } from '@velcode/model-server-notification'
import { serverRecruitId, createModel as serverRecruitModel } from '@velcode/model-server-recruit'
import { serverRequestId, createModel as serverRequestModel } from '@velcode/model-server-request'
import { serverSettingId, createModel as serveSettingModel } from '@velcode/model-server-setting'
import { serverTagsId, createModel as serverTagsModel } from '@velcode/model-server-tags'
import { serverTaskId, createModel as serverTaskModel } from '@velcode/model-server-task'
import { serverTelegramId, createModel as serverTelegramModel } from '@velcode/model-server-telegram'
import { serverTemplatesId, createModel as serverTemplatesModel } from '@velcode/model-server-templates'
import { serverTrackerId, createModel as serverTrackerModel } from '@velcode/model-server-tracker'
import { serverViewId, createModel as serverViewModel } from '@velcode/model-server-view'
import setting, { settingId, createModel as settingModel } from '@velcode/model-setting'
import { supportId, createModel as supportModel } from '@velcode/model-support'
import { tagsId, createModel as tagsModel } from '@velcode/model-tags'
import { taskId, createModel as taskModel } from '@velcode/model-task'
import telegram, { telegramId, createModel as telegramModel } from '@velcode/model-telegram'
import { templatesId, createModel as templatesModel } from '@velcode/model-templates'
import { textEditorId, createModel as textEditorModel } from '@velcode/model-text-editor'
import { timeId, createModel as timeModel } from '@velcode/model-time'
import tracker, { trackerId, createModel as trackerModel } from '@velcode/model-tracker'
import { uploaderId, createModel as uploaderModel } from '@velcode/model-uploader'
import view, { viewId, createModel as viewModel } from '@velcode/model-view'
import workbench, { workbenchId, createModel as workbenchModel } from '@velcode/model-workbench'
import { converterId, createModel as converterModel } from '@velcode/model-converter'

import document, { documentId, createModel as documentModel } from '@velcode/model-document'
import { serverDocumentId, createModel as serverDocumentModel } from '@velcode/model-server-document'

import github, { githubId, createModel as githubModel } from '@velcode/model-github'
import { serverGithubId, createModel as serverGithubModel } from '@velcode/server-github-model'

import { analyticsCollectorId, createModel as analyticsCollectorModel } from '@velcode/model-analytics-collector'
import { exportId, createModel as exportModel } from '@velcode/model-export'
import love, { loveId, createModel as loveModel } from '@velcode/model-love'
import { printId, createModel as printModel } from '@velcode/model-print'
import { serverLoveId, createModel as serverLoveModel } from '@velcode/model-server-love'
import { serverProcessId, createModel as serverProcessModel } from '@velcode/model-server-process'
import { serverTimeId, createModel as serverTimeModel } from '@velcode/model-server-time'

import aiAssistant, { aiAssistantId, createModel as aiAssistantModel } from '@velcode/model-ai-assistant'
import documents, { documentsId, createModel as documentsModel } from '@velcode/model-controlled-documents'
import { velcodeMailId, createModel as velcodeMailModel } from '@velcode/model-velcode-mail'
import { mailId, createModel as mailModel } from '@velcode/model-mail'
import products, { productsId, createModel as productsModel } from '@velcode/model-products'
import questions, { questionsId, createModel as questionsModel } from '@velcode/model-questions'
import { serverProductsId, createModel as serverProductsModel } from '@velcode/model-server-products'
import { serverTrainingId, createModel as serverTrainingModel } from '@velcode/model-server-training'
import testManagement, {
  testManagementId,
  createModel as testManagementModel
} from '@velcode/model-test-management'
import trainings, { trainingId, createModel as trainingModel } from '@velcode/model-training'

import { achievementId, createModel as achievementModel } from '@velcode/model-achievement'
import { billingId, createModel as billingModel } from '@velcode/model-billing'
import chat, { chatId, createModel as chatModel } from '@velcode/model-chat'
import { communicationId, createModel as communicationModel } from '@velcode/model-communication'
import { emojiId, createModel as emojiModel } from '@velcode/model-emoji'
import { inboxId, createModel as inboxModel } from '@velcode/model-inbox'
import { presenceId, createModel as presenceModel } from '@velcode/model-presence'
import processes, { processId, createModel as processModel } from '@velcode/model-process'
import {
  serverDocumentsId,
  createModel as serverDocumentsModel
} from '@velcode/model-server-controlled-documents'
import survey, { surveyId, createModel as surveyModel } from '@velcode/model-survey'
import { type Plugin } from '@velcode/platform'

interface ConfigurablePlugin extends Omit<Data<PluginConfiguration>, 'pluginId' | 'transactions'> {}

type BuilderConfig = [(b: Builder) => void, Plugin] | [(b: Builder) => void, Plugin, ConfigurablePlugin | undefined]

export function getModelVersion (): Data<Version> {
  const rawVersion = (process.env.MODEL_VERSION ?? '0.6.0').replace('"', '').trim().replace('v', '').split('.')
  if (rawVersion.length === 3) {
    return {
      major: parseInt(rawVersion[0]),
      minor: parseInt(rawVersion[1]),
      patch: parseInt(rawVersion[2])
    }
  }
  return { major: 0, minor: 6, patch: 0 }
}

export type { MigrateOperation } from '@velcode/model'

/**
 * @public
 * @param enabled - a set of enabled plugins
 * @param disabled  - a set of disabled plugins
 * @returns
 */
export default function buildModel (): Builder {
  const builder = new Builder()

  const defaultFilter = [
    workbench.class.Application,
    presentation.class.ComponentPointExtension,
    presentation.class.ObjectSearchCategory,
    notification.class.NotificationGroup,
    view.class.Action,
    contact.class.ChannelProvider,
    setting.class.IntegrationType,
    setting.class.WorkspaceSettingCategory,
    setting.class.SettingsCategory,
    workbench.class.Widget
  ]

  const builders: BuilderConfig[] = [
    [coreModel, coreId],
    [activityModel, activityId],
    [attachmentModel, attachmentId],
    [guestModel, guestId],
    [tagsModel, tagsId],
    [viewModel, viewId],
    [workbenchModel, workbenchId],
    [
      cardModel,
      cardId,
      {
        label: card.string.Cards,
        description: card.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: card.icon.Card,
        classFilter: defaultFilter
      }
    ],
    [
      contactModel,
      contactId,
      {
        label: contact.string.ConfigLabel,
        description: contact.string.ConfigDescription,
        enabled: true,
        system: true,
        beta: false,
        icon: contact.icon.ContactApplication,
        classFilter: defaultFilter
      }
    ],
    [
      chunterModel,
      chunterId,
      {
        label: chunter.string.ConfigLabel,
        description: chunter.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: chunter.icon.Chunter,
        classFilter: [workbench.class.Application]
      }
    ],
    [taskModel, taskId],
    [
      calendarModel,
      calendarId,
      {
        label: calendar.string.ConfigLabel,
        description: calendar.string.ConfigDescription,
        enabled: true,
        beta: true,
        icon: calendar.icon.Calendar,
        classFilter: defaultFilter
      }
    ],
    [
      recruitModel,
      recruitId,
      {
        label: recruit.string.ConfigLabel,
        description: recruit.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: recruit.icon.RecruitApplication,
        classFilter: defaultFilter
      }
    ],
    [settingModel, settingId],
    [
      telegramModel,
      telegramId,
      {
        label: telegram.string.ConfigLabel,
        description: telegram.string.ConfigDescription,
        enabled: true,
        beta: true,
        icon: contact.icon.Telegram,
        classFilter: defaultFilter
      }
    ],
    [
      leadModel,
      leadId,
      {
        label: lead.string.ConfigLabel,
        description: lead.string.ConfigDescription,
        enabled: false,
        beta: true,
        icon: lead.icon.LeadApplication,
        classFilter: defaultFilter
      }
    ],
    [
      gmailModel,
      gmailId,
      {
        label: gmail.string.ConfigLabel,
        description: gmail.string.ConfigDescription,
        enabled: true,
        beta: true,
        icon: contact.icon.Email,
        classFilter: defaultFilter
      }
    ],
    [
      inventoryModel,
      inventoryId,
      {
        label: inventory.string.ConfigLabel,
        description: inventory.string.ConfigDescription,
        enabled: false,
        beta: true,
        icon: inventory.icon.InventoryApplication,
        classFilter: defaultFilter
      }
    ],
    [presentationModel, presentationId],
    [templatesModel, templatesId],
    [textEditorModel, textEditorId],
    [uploaderModel, uploaderId],
    [recorderModel, recorderId],
    [mediaModel, mediaId],
    [notificationModel, notificationId],
    [preferenceModel, preferenceId],
    [analyticsCollectorModel, analyticsCollectorId],
    [
      hrModel,
      hrId,
      {
        label: hr.string.ConfigLabel,
        description: hr.string.ConfigDescription,
        enabled: true,
        beta: true,
        icon: hr.icon.Structure,
        classFilter: defaultFilter
      }
    ],
    [
      trackerModel,
      trackerId,
      {
        label: tracker.string.ConfigLabel,
        description: tracker.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: tracker.icon.TrackerApplication,
        classFilter: defaultFilter
      }
    ],
    [
      documentModel,
      documentId,
      {
        label: document.string.ConfigLabel,
        description: document.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: document.icon.DocumentApplication,
        classFilter: defaultFilter
      }
    ],
    [
      boardModel,
      boardId,
      {
        label: board.string.ConfigLabel,
        description: board.string.ConfigDescription,
        enabled: false,
        beta: true,
        hidden: true,
        icon: board.icon.Board,
        classFilter: defaultFilter
      }
    ],
    [
      bitrixModel,
      bitrixId,
      {
        label: bitrix.string.ConfigLabel,
        description: bitrix.string.ConfigDescription,
        enabled: false,
        beta: true,
        hidden: true,
        icon: bitrix.icon.Bitrix,
        classFilter: defaultFilter
      }
    ],
    [
      requestModel,
      requestId,
      {
        label: setting.string.Configure,
        // description: request.string.ConfigDescription,
        enabled: false,
        beta: false,
        hidden: true,
        classFilter: defaultFilter
      }
    ],
    [timeModel, timeId],
    [supportModel, supportId],
    [desktopPreferencesModel, desktopPreferencesId],
    [desktopDownloadsModel, desktopDownloadsId],

    [
      githubModel,
      githubId,
      {
        label: github.string.ConfigLabel,
        description: github.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: github.icon.Github,
        classFilter: defaultFilter
      }
    ],
    [
      loveModel,
      loveId,
      {
        label: love.string.Office,
        description: love.string.LoveDescription,
        enabled: true,
        beta: false,
        icon: love.icon.Love,
        classFilter: defaultFilter
      }
    ],
    [printModel, printId],
    [exportModel, exportId],
    [aiBotModel, aiBotId],
    [
      processModel,
      processId,
      {
        label: processes.string.ConfigLabel,
        description: processes.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: processes.icon.Process,
        classFilter: defaultFilter
      }
    ],
    [driveModel, driveId],
    [
      documentsModel,
      documentsId,
      {
        label: documents.string.ConfigLabel,
        description: documents.string.ConfigDescription,
        enabled: false,
        beta: false,
        icon: documents.icon.DocumentApplication,
        classFilter: defaultFilter
      }
    ],
    [
      questionsModel,
      questionsId,
      {
        label: questions.string.ConfigLabel,
        description: questions.string.ConfigDescription,
        enabled: true,
        beta: false,
        icon: questions.icon.Question,
        classFilter: defaultFilter
      }
    ],
    [
      trainingModel,
      trainingId,
      {
        label: trainings.string.ConfigLabel,
        description: trainings.string.ConfigDescription,
        enabled: false,
        beta: false,
        icon: trainings.icon.TrainingApplication,
        classFilter: defaultFilter
      }
    ],
    [
      productsModel,
      productsId,
      {
        label: products.string.ConfigLabel,
        description: products.string.ConfigDescription,
        enabled: false,
        beta: false,
        icon: products.icon.ProductsApplication,
        classFilter: defaultFilter
      }
    ],
    [
      testManagementModel,
      testManagementId,
      {
        label: testManagement.string.ConfigLabel,
        description: testManagement.string.ConfigDescription,
        enabled: true,
        beta: true,
        icon: testManagement.icon.TestManagementApplication,
        classFilter: defaultFilter
      }
    ],
    [
      surveyModel,
      surveyId,
      {
        label: survey.string.ConfigLabel,
        description: survey.string.ConfigDescription,
        enabled: false,
        beta: true,
        icon: survey.icon.Survey,
        classFilter: defaultFilter
      }
    ],
    [presenceModel, presenceId],
    [
      chatModel,
      chatId,
      { label: chat.string.Chat, hidden: true, enabled: false, beta: true, classFilter: defaultFilter }
    ],
    [inboxModel, inboxId],
    [achievementModel, achievementId],
    [emojiModel, emojiId],
    [communicationModel, communicationId],
    [mailModel, mailId],
    [
      billingModel,
      billingId,
      {
        label: setting.string.Configure,
        beta: false,
        system: true,
        enabled: true
      }
    ],
    [velcodeMailModel, velcodeMailId],
    [
      aiAssistantModel,
      aiAssistantId,
      {
        label: aiAssistant.string.ConfigLabel,
        description: aiAssistant.string.ConfigDescription,
        hidden: true,
        enabled: false,
        beta: true,
        classFilter: defaultFilter
      }
    ],
    [
      ratingModel,
      ratingId,
      {
        label: rating.string.Rating,
        description: rating.string.Rating,
        icon: rating.icon.Rating,
        hidden: false,
        enabled: false,
        beta: true,
        classFilter: defaultFilter
      }
    ],
    [converterModel, converterId],

    [serverCoreModel, serverCoreId],
    [serverAttachmentModel, serverAttachmentId],
    [serverCollaborationModel, serverCollaborationId],
    [serverContactModel, serverContactId],
    [serveSettingModel, serverSettingId],
    [serverChunterModel, serverChunterId],
    [serverInventoryModel, serverInventoryId],
    [serverLeadModel, serverLeadId],
    [serverTagsModel, serverTagsId],
    [serverTaskModel, serverTaskId],
    [serverTrackerModel, serverTrackerId],
    [serverCardModel, serverCardId],
    [serverCalendarModel, serverCalendarId],
    [serverRecruitModel, serverRecruitId],
    [serverGmailModel, serverGmailId],
    [serverTemplatesModel, serverTemplatesId],
    [serverTelegramModel, serverTelegramId],
    [serverHrModel, serverHrId],
    [serverNotificationModel, serverNotificationId],
    [serverRequestModel, serverRequestId],
    [serverViewModel, serverViewId],
    [serverActivityModel, serverActivityId],
    [serverDocumentModel, serverDocumentId],
    [serverGithubModel, serverGithubId],
    [serverLoveModel, serverLoveId],
    [serverTimeModel, serverTimeId],
    [serverGuestModel, serverGuestId],
    [serverDriveModel, serverDriveId],
    [serverProductsModel, serverProductsId],
    [serverTrainingModel, serverTrainingId],
    [serverDocumentsModel, serverDocumentsId],
    [serverAiBotModel, serverAiBotId],
    [serverProcessModel, serverProcessId]
  ]

  for (const [b, id, config] of builders) {
    const txes: Tx[] = []
    builder.onTx = (tx) => {
      txes.push(tx)
    }
    b(builder)
    builder.createDoc(
      core.class.PluginConfiguration,
      core.space.Model,
      {
        pluginId: id,
        transactions: txes.map((it) => it._id),
        ...config,
        label: config?.label ?? setting.string.Configure,
        hidden: config !== undefined ? config.hidden : true,
        enabled: (config?.enabled ?? true) && !(config?.hidden ?? false),
        beta: config?.beta ?? false
      },
      ('plugin-configuration-' + id) as Ref<PluginConfiguration>
    )
    builder.onTx = undefined
  }

  builder.createDoc(core.class.Version, core.space.Model, getModelVersion(), core.version.Model)
  return builder
}

// Export upgrade procedures
export { migrateOperations } from './migration'
