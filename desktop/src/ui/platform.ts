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

import {
  Plugin,
  addEventListener,
  addLocation,
  addStringsLoader,
  getMetadata,
  platformId,
  setMetadata
} from '@velcode/platform'

import { activityId } from '@velcode/activity'
import aiBot, { aiBotId } from '@velcode/ai-bot'
import { attachmentId } from '@velcode/attachment'
import { bitrixId } from '@velcode/bitrix'
import { boardId } from '@velcode/board'
import calendar, { calendarId } from '@velcode/calendar'
import { cardId } from '@velcode/card'
import { chunterId } from '@velcode/chunter'
import client, { clientId } from '@velcode/client'
import contactPlugin, { contactId } from '@velcode/contact'
import { converterId } from '@velcode/converter'
import { documentsId } from '@velcode/controlled-documents'
import { desktopPreferencesId } from '@velcode/desktop-preferences'
import { desktopDownloadsId } from '@velcode/desktop-downloads'
import { diffviewId } from '@velcode/diffview'
import { documentId } from '@velcode/document'
import { driveId } from '@velcode/drive'
import exportPlugin, { exportId } from '@velcode/export'
import gmail, { gmailId } from '@velcode/gmail'
import globalProfile, { globalProfileId, globalProfileRoute } from '@velcode/global-profile'
import guest, { guestId } from '@velcode/guest'
import { hrId } from '@velcode/hr'
import { imageCropperId } from '@velcode/image-cropper'
import { inventoryId } from '@velcode/inventory'
import { leadId } from '@velcode/lead'
import login, { loginId } from '@velcode/login'
import notification, { notificationId } from '@velcode/notification'
import onboard, { onboardId } from '@velcode/onboard'
import presence, { presenceId } from '@velcode/presence'
import { processId } from '@velcode/process'
import { productsId } from '@velcode/products'
import { questionsId } from '@velcode/questions'
import { recruitId } from '@velcode/recruit'
import rekoni from '@velcode/rekoni'
import { requestId } from '@velcode/request'
import setting, { settingId } from '@velcode/setting'
import support, { supportId, supportLink, reportBugLink, docsLink, privacyPolicyLink } from '@velcode/support'
import { surveyId } from '@velcode/survey'
import { tagsId } from '@velcode/tags'
import { taskId } from '@velcode/task'
import telegram, { telegramId } from '@velcode/telegram'
import { templatesId } from '@velcode/templates'
import { testManagementId } from '@velcode/test-management'
import { timeId } from '@velcode/time'
import tracker, { trackerId } from '@velcode/tracker'
import { trainingId } from '@velcode/training'
import uiPlugin, { getCurrentLocation, locationStorageKeyId, navigate, setLocationStorageKey } from '@velcode/ui'
import { mediaId } from '@velcode/media'
import { uploaderId } from '@velcode/uploader'
import recorder, { recorderId } from '@velcode/recorder'
import { viewId } from '@velcode/view'
import workbench, { workbenchId } from '@velcode/workbench'
import { mailId } from '@velcode/mail'
import { chatId } from '@velcode/chat'
import { inboxId } from '@velcode/inbox'
import { achievementId } from '@velcode/achievement'
import communication, { communicationId } from '@velcode/communication'
import { emojiId } from '@velcode/emoji'
import { velcodeMailId } from '@velcode/velcode-mail'
import { aiAssistantId } from '@velcode/ai-assistant'
import { ratingId } from '@velcode/rating'
import billingPlugin, { billingId } from '@velcode/billing'

import '@velcode/activity-assets'
import '@velcode/analytics-collector-assets'
import '@velcode/attachment-assets'
import '@velcode/bitrix-assets'
import '@velcode/board-assets'
import '@velcode/calendar-assets'
import '@velcode/card-assets'
import '@velcode/chunter-assets'
import '@velcode/contact-assets'
import '@velcode/controlled-documents-assets'
import '@velcode/desktop-preferences-assets'
import '@velcode/desktop-downloads-assets'
import '@velcode/diffview-assets'
import '@velcode/document-assets'
import '@velcode/drive-assets'
import '@velcode/export-assets'
import '@velcode/gmail-assets'
import '@velcode/guest-assets'
import '@velcode/global-profile-assets'
import '@velcode/hr-assets'
import '@velcode/inventory-assets'
import '@velcode/lead-assets'
import '@velcode/login-assets'
import '@velcode/love-assets'
import '@velcode/notification-assets'
import '@velcode/preference-assets'
import '@velcode/print-assets'
import '@velcode/process-assets'
import '@velcode/products-assets'
import '@velcode/questions-assets'
import '@velcode/recruit-assets'
import '@velcode/request-assets'
import '@velcode/setting-assets'
import '@velcode/support-assets'
import '@velcode/survey-assets'
import '@velcode/tags-assets'
import '@velcode/task-assets'
import '@velcode/telegram-assets'
import '@velcode/templates-assets'
import '@velcode/test-management-assets'
import '@velcode/text-editor-assets'
import '@velcode/time-assets'
import '@velcode/tracker-assets'
import '@velcode/training-assets'
import '@velcode/uploader-assets'
import '@velcode/recorder-assets'
import '@velcode/view-assets'
import '@velcode/workbench-assets'
import '@velcode/mail-assets'
import '@velcode/chat-assets'
import '@velcode/inbox-assets'
import '@velcode/achievement-assets'
import '@velcode/emoji-assets'
import '@velcode/media-assets'
import '@velcode/communication-assets'
import '@velcode/billing-assets'
import '@velcode/velcode-mail-assets'
import '@velcode/ai-assistant-assets'
import '@velcode/rating-assets'

import analyticsCollector, { analyticsCollectorId } from '@velcode/analytics-collector'
import { coreId } from '@velcode/core'
import love, { loveId } from '@velcode/love'
import presentation, { createFileStorage, presentationId } from '@velcode/presentation'
import print, { printId } from '@velcode/print'
import sign from '@velcode/sign'
import textEditor, { textEditorId } from '@velcode/text-editor'

import { initThemeStore, setDefaultLanguage } from '@velcode/theme'
import { configureNotifications } from './notifications'
import { configureAnalyticsProviders } from '@velcode/analytics-providers'
import { Branding, Config } from './types'
import { ipcMainExposed } from './typesUtils'

import github, { githubId } from '@velcode/github'
import '@velcode/github-assets'
import { preferenceId } from '@velcode/preference'
import { uiId } from '@velcode/ui/src/plugin'

function configureI18n (): void {
  // Add localization
  addStringsLoader(
    platformId,
    async (lang: string) =>
      await import(
        /* webpackInclude: /\.json$/ */
        /* webpackMode: "lazy" */
        /* webpackChunkName: "lang-[request]" */
        `@velcode/platform/lang/${lang}.json`
      )
  )
  addStringsLoader(
    coreId,
    async (lang: string) =>
      await import(
        /* webpackInclude: /\.json$/ */
        /* webpackMode: "lazy" */
        /* webpackChunkName: "lang-[request]" */
        `@velcode/core/lang/${lang}.json`
      )
  )
  addStringsLoader(
    presentationId,
    async (lang: string) => await import(`@velcode/presentation/lang/${lang}.json`)
  )
  addStringsLoader(
    textEditorId,
    async (lang: string) => await import(`@velcode/text-editor-assets/lang/${lang}.json`)
  )
  addStringsLoader(uiId, async (lang: string) => await import(`@velcode/ui/lang/${lang}.json`))
  addStringsLoader(mediaId, async (lang: string) => await import(`@velcode/media-assets/lang/${lang}.json`))
  addStringsLoader(uploaderId, async (lang: string) => await import(`@velcode/uploader-assets/lang/${lang}.json`))
  addStringsLoader(recorderId, async (lang: string) => await import(`@velcode/recorder-assets/lang/${lang}.json`))
  addStringsLoader(activityId, async (lang: string) => await import(`@velcode/activity-assets/lang/${lang}.json`))
  addStringsLoader(
    attachmentId,
    async (lang: string) => await import(`@velcode/attachment-assets/lang/${lang}.json`)
  )
  addStringsLoader(bitrixId, async (lang: string) => await import(`@velcode/bitrix-assets/lang/${lang}.json`))
  addStringsLoader(boardId, async (lang: string) => await import(`@velcode/board-assets/lang/${lang}.json`))
  addStringsLoader(calendarId, async (lang: string) => await import(`@velcode/calendar-assets/lang/${lang}.json`))
  addStringsLoader(chunterId, async (lang: string) => await import(`@velcode/chunter-assets/lang/${lang}.json`))
  addStringsLoader(contactId, async (lang: string) => await import(`@velcode/contact-assets/lang/${lang}.json`))
  addStringsLoader(driveId, async (lang: string) => await import(`@velcode/drive-assets/lang/${lang}.json`))
  addStringsLoader(gmailId, async (lang: string) => await import(`@velcode/gmail-assets/lang/${lang}.json`))
  addStringsLoader(hrId, async (lang: string) => await import(`@velcode/hr-assets/lang/${lang}.json`))
  addStringsLoader(
    inventoryId,
    async (lang: string) => await import(`@velcode/inventory-assets/lang/${lang}.json`)
  )
  addStringsLoader(leadId, async (lang: string) => await import(`@velcode/lead-assets/lang/${lang}.json`))
  addStringsLoader(loginId, async (lang: string) => await import(`@velcode/login-assets/lang/${lang}.json`))
  addStringsLoader(
    notificationId,
    async (lang: string) => await import(`@velcode/notification-assets/lang/${lang}.json`)
  )
  addStringsLoader(onboardId, async (lang: string) => await import(`@velcode/onboard-assets/lang/${lang}.json`))
  addStringsLoader(
    preferenceId,
    async (lang: string) => await import(`@velcode/preference-assets/lang/${lang}.json`)
  )
  addStringsLoader(recruitId, async (lang: string) => await import(`@velcode/recruit-assets/lang/${lang}.json`))
  addStringsLoader(requestId, async (lang: string) => await import(`@velcode/request-assets/lang/${lang}.json`))
  addStringsLoader(settingId, async (lang: string) => await import(`@velcode/setting-assets/lang/${lang}.json`))
  addStringsLoader(supportId, async (lang: string) => await import(`@velcode/support-assets/lang/${lang}.json`))
  addStringsLoader(tagsId, async (lang: string) => await import(`@velcode/tags-assets/lang/${lang}.json`))
  addStringsLoader(taskId, async (lang: string) => await import(`@velcode/task-assets/lang/${lang}.json`))
  addStringsLoader(telegramId, async (lang: string) => await import(`@velcode/telegram-assets/lang/${lang}.json`))
  addStringsLoader(
    templatesId,
    async (lang: string) => await import(`@velcode/templates-assets/lang/${lang}.json`)
  )
  addStringsLoader(trackerId, async (lang: string) => await import(`@velcode/tracker-assets/lang/${lang}.json`))
  addStringsLoader(viewId, async (lang: string) => await import(`@velcode/view-assets/lang/${lang}.json`))
  addStringsLoader(
    workbenchId,
    async (lang: string) => await import(`@velcode/workbench-assets/lang/${lang}.json`)
  )

  addStringsLoader(
    desktopPreferencesId,
    async (lang: string) => await import(`@velcode/desktop-preferences-assets/lang/${lang}.json`)
  )
  addStringsLoader(
    desktopDownloadsId,
    async (lang: string) => await import(`@velcode/desktop-downloads-assets/lang/${lang}.json`)
  )
  addStringsLoader(diffviewId, async (lang: string) => await import(`@velcode/diffview-assets/lang/${lang}.json`))
  addStringsLoader(documentId, async (lang: string) => await import(`@velcode/document-assets/lang/${lang}.json`))
  addStringsLoader(timeId, async (lang: string) => await import(`@velcode/time-assets/lang/${lang}.json`))
  addStringsLoader(githubId, async (lang: string) => await import(`@velcode/github-assets/lang/${lang}.json`))
  addStringsLoader(
    documentsId,
    async (lang: string) => await import(`@velcode/controlled-documents-assets/lang/${lang}.json`)
  )
  addStringsLoader(productsId, async (lang: string) => await import(`@velcode/products-assets/lang/${lang}.json`))
  addStringsLoader(
    questionsId,
    async (lang: string) => await import(`@velcode/questions-assets/lang/${lang}.json`)
  )
  addStringsLoader(trainingId, async (lang: string) => await import(`@velcode/training-assets/lang/${lang}.json`))
  addStringsLoader(guestId, async (lang: string) => await import(`@velcode/guest-assets/lang/${lang}.json`))
  addStringsLoader(
    globalProfileId,
    async (lang: string) => await import(`@velcode/global-profile-assets/lang/${lang}.json`)
  )
  addStringsLoader(loveId, async (lang: string) => await import(`@velcode/love-assets/lang/${lang}.json`))
  addStringsLoader(printId, async (lang: string) => await import(`@velcode/print-assets/lang/${lang}.json`))
  addStringsLoader(exportId, async (lang: string) => await import(`@velcode/export-assets/lang/${lang}.json`))
  addStringsLoader(
    analyticsCollectorId,
    async (lang: string) => await import(`@velcode/analytics-collector-assets/lang/${lang}.json`)
  )
  addStringsLoader(
    testManagementId,
    async (lang: string) => await import(`@velcode/test-management-assets/lang/${lang}.json`)
  )
  addStringsLoader(surveyId, async (lang: string) => await import(`@velcode/survey-assets/lang/${lang}.json`))
  addStringsLoader(cardId, async (lang: string) => await import(`@velcode/card-assets/lang/${lang}.json`))
  addStringsLoader(mailId, async (lang: string) => await import(`@velcode/mail-assets/lang/${lang}.json`))
  addStringsLoader(chatId, async (lang: string) => await import(`@velcode/chat-assets/lang/${lang}.json`))
  addStringsLoader(inboxId, async (lang: string) => await import(`@velcode/inbox-assets/lang/${lang}.json`))
  addStringsLoader(processId, async (lang: string) => await import(`@velcode/process-assets/lang/${lang}.json`))
  addStringsLoader(
    achievementId,
    async (lang: string) => await import(`@velcode/achievement-assets/lang/${lang}.json`)
  )
  addStringsLoader(
    communicationId,
    async (lang: string) => await import(`@velcode/communication-assets/lang/${lang}.json`)
  )
  addStringsLoader(emojiId, async (lang: string) => await import(`@velcode/emoji-assets/lang/${lang}.json`))
  addStringsLoader(billingId, async (lang: string) => await import(`@velcode/billing-assets/lang/${lang}.json`))
  addStringsLoader(
    velcodeMailId,
    async (lang: string) => await import(`@velcode/velcode-mail-assets/lang/${lang}.json`)
  )
  addStringsLoader(
    aiAssistantId,
    async (lang: string) => await import(`@velcode/ai-assistant-assets/lang/${lang}.json`)
  )
  addStringsLoader(ratingId, async (lang: string) => await import(`@velcode/rating-assets/lang/${lang}.json`))
}

export class PlatformBranding {
  constructor (private readonly title: string) {}

  public getTitle (): string {
    return this.title
  }
}

export class PlatformParameters {
  constructor (private readonly branding: PlatformBranding) {}

  public getBranding (): PlatformBranding {
    return this.branding
  }
}

export async function configurePlatform (onWorkbenchConnect?: () => Promise<void>): Promise<PlatformParameters> {
  configureI18n()

  const ipcMain = ipcMainExposed()
  const config: Config = await ipcMain.config()
  const myBranding: Branding = await ipcMain.branding()
  // await (await fetch(devConfig? '/config-dev.json' : '/config.json')).json()
  console.log('loading configuration', config)
  console.log('loaded branding', myBranding)

  const title = myBranding.title ?? 'Velcode Desktop'
  ipcMain.setTitle(title)

  configureAnalyticsProviders(config)

  setMetadata(login.metadata.AccountsUrl, config.ACCOUNTS_URL)
  setMetadata(login.metadata.DisableSignUp, config.DISABLE_SIGNUP === 'true')
  setMetadata(login.metadata.HideLocalLogin, config.HIDE_LOCAL_LOGIN === 'true')
  setMetadata(presentation.metadata.UploadURL, config.UPLOAD_URL)
  setMetadata(presentation.metadata.UploadURL, config.FILES_URL)
  setMetadata(presentation.metadata.DatalakeUrl, config.DATALAKE_URL ?? '')
  setMetadata(
    presentation.metadata.FileStorage,
    createFileStorage(config.UPLOAD_URL, config.DATALAKE_URL, config.VELCODELAKE_URL)
  )
  setMetadata(presentation.metadata.CollaboratorUrl, config.COLLABORATOR_URL)
  setMetadata(presentation.metadata.PreviewUrl, config.PREVIEW_URL)
  setMetadata(presentation.metadata.FrontUrl, config.FRONT_URL)
  setMetadata(presentation.metadata.LinkPreviewUrl, config.LINK_PREVIEW_URL ?? '')
  setMetadata(presentation.metadata.MailUrl, config.MAIL_URL)
  setMetadata(recorder.metadata.StreamUrl, config.STREAM_URL ?? '')
  setMetadata(presentation.metadata.StatsUrl, config.STATS_URL)
  setMetadata(presentation.metadata.VelcodelakeUrl, config.VELCODELAKE_URL ?? '')
  setMetadata(presentation.metadata.PulseUrl, config.PULSE_URL ?? '')

  const disabledFeatures = (config.DISABLED_FEATURES ?? '').split(',').map(it => it.trim()).filter(it => it.length > 0)
  setMetadata(presentation.metadata.DisabledFeatures, new Set(disabledFeatures))

  setMetadata(textEditor.metadata.Collaborator, config.COLLABORATOR ?? '')

  setMetadata(github.metadata.GithubApplication, config.GITHUB_APP ?? '')
  setMetadata(github.metadata.GithubClientID, config.GITHUB_CLIENTID ?? '')
  setMetadata(github.metadata.GithubURL, config.GITHUB_URL ?? '')

  setMetadata(communication.metadata.Enabled, config.COMMUNICATION_API_ENABLED === 'true')

  if (config.MODEL_VERSION != null) {
    console.log('Minimal Model version requirement', config.MODEL_VERSION)
    setMetadata(presentation.metadata.ModelVersion, config.MODEL_VERSION)
  }
  if (config.VERSION != null) {
    console.log('Minimal version requirement', config.VERSION)
    setMetadata(presentation.metadata.FrontVersion, config.VERSION)
  }
  setMetadata(telegram.metadata.TelegramURL, config.TELEGRAM_URL ?? 'http://localhost:8086')
  setMetadata(telegram.metadata.BotUrl, config.TELEGRAM_BOT_URL ?? 'http://velcode.local:4020')
  setMetadata(gmail.metadata.GmailURL, config.GMAIL_URL ?? 'http://localhost:8087')
  setMetadata(calendar.metadata.CalendarServiceURL, config.CALENDAR_URL ?? 'http://localhost:8095')
  setMetadata(calendar.metadata.PublicScheduleURL, config.PUBLIC_SCHEDULE_URL)
  setMetadata(calendar.metadata.CalDavServerURL, config.CALDAV_SERVER_URL)
  setMetadata(notification.metadata.PushPublicKey, config.PUSH_PUBLIC_KEY)

  setMetadata(rekoni.metadata.RekoniUrl, config.REKONI_URL)
  setMetadata(contactPlugin.metadata.LastNameFirst, myBranding.lastNameFirst === 'true')
  setMetadata(love.metadata.ServiceEnpdoint, config.LOVE_ENDPOINT)
  setMetadata(love.metadata.WebSocketURL, config.LIVEKIT_WS)
  setMetadata(print.metadata.PrintURL, config.PRINT_URL)
  setMetadata(sign.metadata.SignURL, config.SIGN_URL)
  setMetadata(uiPlugin.metadata.DefaultApplication, login.component.LoginApp)
  setMetadata(analyticsCollector.metadata.EndpointURL, config.ANALYTICS_COLLECTOR_URL)
  setMetadata(aiBot.metadata.EndpointURL, config.AI_URL)
  setMetadata(presence.metadata.PresenceUrl, config.PRESENCE_URL ?? '')
  setMetadata(exportPlugin.metadata.ExportUrl, config.EXPORT_URL ?? '')

  setMetadata(billingPlugin.metadata.BillingURL, config.BILLING_URL ?? '')
  setMetadata(presentation.metadata.PaymentUrl, config.PAYMENT_URL ?? '')
  setMetadata(presentation.metadata.SignupUrl, config.SIGNUP_URL ?? 'https://velcode.example/signup')

  setMetadata(support.metadata.SupportLink, myBranding.support?.supportLink ?? supportLink)
  setMetadata(support.metadata.ReportBugLink, myBranding.support?.reportBugLink ?? reportBugLink)
  setMetadata(support.metadata.DocsLink, myBranding.support?.docsLink ?? docsLink)
  setMetadata(support.metadata.PrivacyPolicyLink, myBranding.support?.privacyPolicyLink ?? privacyPolicyLink)

  const languages =
    myBranding.languages !== undefined && myBranding.languages !== ''
      ? myBranding.languages.split(',').map((l) => l.trim())
      : ['en', 'ru', 'es', 'pl', 'pt', 'pt-br', 'zh', 'fr', 'cs', 'it', 'de', 'ja', 'ko', 'tr']

  setMetadata(uiPlugin.metadata.Languages, languages)

  setMetadata(
    uiPlugin.metadata.Routes,
    new Map([
      [workbenchId, workbench.component.WorkbenchApp],
      [loginId, login.component.LoginApp],
      [onboardId, onboard.component.OnboardApp],
      [calendarId, calendar.component.ConnectApp],
      [guestId, guest.component.GuestApp],
      [globalProfileRoute, globalProfile.component.GlobalProfileApp]
    ])
  )

  addLocation(coreId, async () => ({ default: async () => ({}) }))
  addLocation(presentationId, async () => ({ default: async () => ({}) }))

  addLocation(clientId, async () => await import('@velcode/client-resources'))
  addLocation(loginId, async () => await import('@velcode/login-resources'))
  addLocation(onboardId, async () => await import('@velcode/onboard-resources'))
  addLocation(workbenchId, async () => await import('@velcode/workbench-resources'))
  addLocation(viewId, async () => await import('@velcode/view-resources'))
  addLocation(converterId, async () => await import('@velcode/converter-resources'))
  addLocation(taskId, async () => await import('@velcode/task-resources'))
  addLocation(contactId, async () => await import('@velcode/contact-resources'))
  addLocation(chunterId, async () => await import('@velcode/chunter-resources'))
  addLocation(recruitId, async () => await import('@velcode/recruit-resources'))
  addLocation(activityId, async () => await import('@velcode/activity-resources'))
  addLocation(settingId, async () => await import('@velcode/setting-resources'))
  addLocation(leadId, async () => await import('@velcode/lead-resources'))
  addLocation(telegramId, async () => await import('@velcode/telegram-resources'))
  addLocation(attachmentId, async () => await import('@velcode/attachment-resources'))
  addLocation(gmailId, async () => await import('@velcode/gmail-resources'))
  addLocation(imageCropperId, async () => await import('@velcode/image-cropper-resources'))
  addLocation(inventoryId, async () => await import('@velcode/inventory-resources'))
  addLocation(templatesId, async () => await import('@velcode/templates-resources'))
  addLocation(notificationId, async () => await import('@velcode/notification-resources'))
  addLocation(tagsId, async () => await import('@velcode/tags-resources'))
  addLocation(calendarId, async () => await import('@velcode/calendar-resources'))
  addLocation(analyticsCollectorId, async () => await import('@velcode/analytics-collector-resources'))
  addLocation(aiBotId, async () => await import('@velcode/ai-bot-resources'))

  addLocation(trackerId, async () => await import('@velcode/tracker-resources'))
  addLocation(boardId, async () => await import('@velcode/board-resources'))
  addLocation(hrId, async () => await import('@velcode/hr-resources'))
  addLocation(bitrixId, async () => await import('@velcode/bitrix-resources'))
  addLocation(requestId, async () => await import('@velcode/request-resources'))
  addLocation(driveId, async () => await import('@velcode/drive-resources'))
  addLocation(supportId, async () => await import('@velcode/support-resources'))
  addLocation(diffviewId, async () => await import('@velcode/diffview-resources'))
  addLocation(documentId, async () => await import('@velcode/document-resources'))
  addLocation(timeId, async () => await import('@velcode/time-resources'))
  addLocation(questionsId, async () => await import('@velcode/questions-resources'))
  addLocation(trainingId, async () => await import('@velcode/training-resources'))
  addLocation(productsId, async () => await import('@velcode/products-resources'))
  addLocation(documentsId, async () => await import('@velcode/controlled-documents-resources'))
  addLocation(mediaId, async () => await import('@velcode/media-resources'))
  addLocation(uploaderId, async () => await import('@velcode/uploader-resources'))
  addLocation(recorderId, async () => await import('@velcode/recorder-resources'))
  addLocation(presenceId, async () => await import('@velcode/presence-resources'))
  addLocation(githubId, async () => await import(/* webpackChunkName: "github" */ '@velcode/github-resources'))
  addLocation(
    desktopPreferencesId,
    async () =>
      await import(/* webpackChunkName: "desktop-preferences" */ '@velcode/desktop-preferences-resources')
  )
  addLocation(
    desktopDownloadsId,
    async () => await import(/* webpackChunkName: "desktop-downloads" */ '@velcode/desktop-downloads-resources')
  )
  addLocation(guestId, () => import(/* webpackChunkName: "guest" */ '@velcode/guest-resources'))
  addLocation(
    globalProfileId,
    () => import(/* webpackChunkName: "global-profile" */ '@velcode/global-profile-resources')
  )
  addLocation(loveId, () => import(/* webpackChunkName: "love" */ '@velcode/love-resources'))
  addLocation(printId, () => import(/* webpackChunkName: "print" */ '@velcode/print-resources'))
  addLocation(exportId, () => import(/* webpackChunkName: "export" */ '@velcode/export-resources'))
  addLocation(textEditorId, () => import(/* webpackChunkName: "text-editor" */ '@velcode/text-editor-resources'))
  addLocation(
    testManagementId,
    () => import(/* webpackChunkName: "test-management" */ '@velcode/test-management-resources')
  )
  addLocation(surveyId, () => import(/* webpackChunkName: "survey" */ '@velcode/survey-resources'))
  addLocation(cardId, () => import(/* webpackChunkName: "card" */ '@velcode/card-resources'))
  addLocation(chatId, () => import(/* webpackChunkName: "chat" */ '@velcode/chat-resources'))
  addLocation(inboxId, () => import(/* webpackChunkName: "inbox" */ '@velcode/inbox-resources'))
  addLocation(processId, () => import(/* webpackChunkName: "process" */ '@velcode/process-resources'))
  addLocation(achievementId, () => import(/* webpackChunkName: "achievement" */ '@velcode/achievement-resources'))
  addLocation(
    communicationId,
    () => import(/* webpackChunkName: "communication" */ '@velcode/communication-resources')
  )
  addLocation(emojiId, () => import(/* webpackChunkName: "achievement" */ '@velcode/emoji-resources'))
  if ((config.BILLING_URL ?? '') !== '') {
    addLocation(billingId, () => import(/* webpackChunkName: "billing" */ '@velcode/billing-resources'))
  }
  addLocation(velcodeMailId, () => import(/* webpackChunkName: "velcode-mail" */ '@velcode/velcode-mail-resources'))
  addLocation(
    aiAssistantId,
    () => import(/* webpackChunkName: "ai-assistant" */ '@velcode/ai-assistant-resources')
  )
  addLocation(ratingId, async () => await import(/* webpackChunkName: "rating" */ '@velcode/rating-resources'))

  setMetadata(client.metadata.FilterModel, 'ui')
  setMetadata(client.metadata.ExtraFilter, disabledFeatures)
  setMetadata(client.metadata.ExtraPlugins, ['preference' as Plugin])

  // Use binary response transfer for faster performance and small transfer sizes.
  setMetadata(client.metadata.UseBinaryProtocol, true)
  // Disable for now, since it causes performance issues on linux/docker/kubernetes boxes for now.
  setMetadata(client.metadata.UseProtocolCompression, true)

  setMetadata(uiPlugin.metadata.PlatformTitle, title)
  setMetadata(workbench.metadata.PlatformTitle, title)
  setDefaultLanguage(myBranding.defaultLanguage ?? 'en')
  setMetadata(workbench.metadata.DefaultApplication, myBranding.defaultApplication ?? 'tracker')
  setMetadata(workbench.metadata.DefaultSpace, myBranding.defaultSpace ?? tracker.project.DefaultProject)
  setMetadata(workbench.metadata.DefaultSpecial, myBranding.defaultSpecial ?? 'issues')
  setMetadata(setting.metadata.DefaultInviteRole, myBranding.defaultInviteRole)
  setMetadata(setting.metadata.DefaultInviteLinkGeneratorRoles, myBranding.inviteLinkGeneratorRoles)

  try {
    const parsed = JSON.parse(config.EXCLUDED_APPLICATIONS_FOR_ANONYMOUS ?? '')
    setMetadata(workbench.metadata.ExcludedApplicationsForAnonymous, Array.isArray(parsed) ? parsed : [])
  } catch (err) {
    setMetadata(workbench.metadata.ExcludedApplicationsForAnonymous, [])
  }

  initThemeStore()

  addEventListener(workbench.event.NotifyConnection, async () => {
    await ipcMain.setFrontCookie(
      config.FRONT_URL,
      presentation.metadata.Token.replaceAll(':', '-'),
      getMetadata(presentation.metadata.Token) ?? ''
    )
    await onWorkbenchConnect?.()
  })

  configureNotifications()

  setMetadata(setting.metadata.BackupUrl, config.BACKUP_URL ?? '')

  if (config.INITIAL_URL !== '') {
    setLocationStorageKey('uberflow_child')
  }

  const last = localStorage.getItem(locationStorageKeyId)

  if (config.INITIAL_URL !== '') {
    console.log('NAVIGATE', config.INITIAL_URL, getCurrentLocation())
    // NavigationExpandedDefault=false fills buggy:
    // — Navigator closes in unpredictable way
    // — Many sections of the have have no default central content so without
    // navigator is looks like something is broken
    // Should consifer if we want to fix this
    // setMetadata(workbench.metadata.NavigationExpandedDefault, false)
    navigate({
      path: config.INITIAL_URL.split('/')
    })
  } else if (last !== null) {
    navigate(JSON.parse(last))
  } else {
    navigate({ path: [] })
  }

  console.log('Initial location is: ', getCurrentLocation())

  return new PlatformParameters(new PlatformBranding(title))
}
