import { coreId } from '@velcode/core'

import { activityId } from '@velcode/activity'
import { attachmentId } from '@velcode/attachment'
import { bitrixId } from '@velcode/bitrix'
import { boardId } from '@velcode/board'
import { calendarId } from '@velcode/calendar'
import { chunterId } from '@velcode/chunter'
import { contactId } from '@velcode/contact'
import { driveId } from '@velcode/drive'
import { gmailId } from '@velcode/gmail'
import { hrId } from '@velcode/hr'
import { inventoryId } from '@velcode/inventory'
import { leadId } from '@velcode/lead'
import { loginId } from '@velcode/login'
import { notificationId } from '@velcode/notification'
import { preferenceId } from '@velcode/preference'
import { recruitId } from '@velcode/recruit'
import { requestId } from '@velcode/request'
import { settingId } from '@velcode/setting'
import { supportId } from '@velcode/support'
import { tagsId } from '@velcode/tags'
import { taskId } from '@velcode/task'
import { telegramId } from '@velcode/telegram'
import { templatesId } from '@velcode/templates'
import { trackerId } from '@velcode/tracker'
import { viewId } from '@velcode/view'
import { workbenchId } from '@velcode/workbench'
import { documentId } from '@velcode/document'
import { githubId } from '@velcode/github'

import activityEn from '@velcode/activity-assets/lang/en.json'
import attachmentEn from '@velcode/attachment-assets/lang/en.json'
import bitrixEn from '@velcode/bitrix-assets/lang/en.json'
import boardEn from '@velcode/board-assets/lang/en.json'
import calendarEn from '@velcode/calendar-assets/lang/en.json'
import chunterEn from '@velcode/chunter-assets/lang/en.json'
import contactEn from '@velcode/contact-assets/lang/en.json'
import coreEng from '@velcode/core/lang/en.json'
import driveEn from '@velcode/drive-assets/lang/en.json'
import gmailEn from '@velcode/gmail-assets/lang/en.json'
import hrEn from '@velcode/hr-assets/lang/en.json'
import inventoryEn from '@velcode/inventory-assets/lang/en.json'
import leadEn from '@velcode/lead-assets/lang/en.json'
import loginEng from '@velcode/login-assets/lang/en.json'
import platformEng from '@velcode/platform/lang/en.json'
import notificationEn from '@velcode/notification-assets/lang/en.json'
import { addStringsLoader, platformId } from '@velcode/platform'
import preferenceEn from '@velcode/preference-assets/lang/en.json'
import recruitEn from '@velcode/recruit-assets/lang/en.json'
import requestEn from '@velcode/request-assets/lang/en.json'
import settingEn from '@velcode/setting-assets/lang/en.json'
import supportEn from '@velcode/support-assets/lang/en.json'
import tagsEn from '@velcode/tags-assets/lang/en.json'
import taskEn from '@velcode/task-assets/lang/en.json'
import telegramEn from '@velcode/telegram-assets/lang/en.json'
import templatesEn from '@velcode/templates-assets/lang/en.json'
import trackerEn from '@velcode/tracker-assets/lang/en.json'
import viewEn from '@velcode/view-assets/lang/en.json'
import workbenchEn from '@velcode/workbench-assets/lang/en.json'
import documentEn from '@velcode/document-assets/lang/en.json'
import githubEn from '@velcode/github-assets/lang/en.json'

export function registerLoaders (): void {
  addStringsLoader(coreId, async (lang: string) => coreEng)
  addStringsLoader(loginId, async (lang: string) => loginEng)
  addStringsLoader(platformId, async (lang: string) => platformEng)

  addStringsLoader(taskId, async (lang: string) => taskEn)
  addStringsLoader(viewId, async (lang: string) => viewEn)
  addStringsLoader(chunterId, async (lang: string) => chunterEn)
  addStringsLoader(attachmentId, async (lang: string) => attachmentEn)
  addStringsLoader(contactId, async (lang: string) => contactEn)
  addStringsLoader(recruitId, async (lang: string) => recruitEn)
  addStringsLoader(activityId, async (lang: string) => activityEn)
  addStringsLoader(settingId, async (lang: string) => settingEn)
  addStringsLoader(telegramId, async (lang: string) => telegramEn)
  addStringsLoader(leadId, async (lang: string) => leadEn)
  addStringsLoader(gmailId, async (lang: string) => gmailEn)
  addStringsLoader(workbenchId, async (lang: string) => workbenchEn)
  addStringsLoader(inventoryId, async (lang: string) => inventoryEn)
  addStringsLoader(templatesId, async (lang: string) => templatesEn)
  addStringsLoader(notificationId, async (lang: string) => notificationEn)
  addStringsLoader(tagsId, async (lang: string) => tagsEn)
  addStringsLoader(calendarId, async (lang: string) => calendarEn)
  addStringsLoader(trackerId, async (lang: string) => trackerEn)
  addStringsLoader(boardId, async (lang: string) => boardEn)
  addStringsLoader(preferenceId, async (lang: string) => preferenceEn)
  addStringsLoader(hrId, async (lang: string) => hrEn)
  addStringsLoader(documentId, async (lang: string) => documentEn)
  addStringsLoader(bitrixId, async (lang: string) => bitrixEn)
  addStringsLoader(requestId, async (lang: string) => requestEn)
  addStringsLoader(supportId, async (lang: string) => supportEn)
  addStringsLoader(githubId, async (lang: string) => githubEn)
  addStringsLoader(driveId, async (lang: string) => driveEn)
}
