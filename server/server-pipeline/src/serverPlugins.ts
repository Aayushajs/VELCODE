import { addLocation } from '@velcode/platform'
import { serverActivityId } from '@velcode/server-activity'
import { serverAttachmentId } from '@velcode/server-attachment'
import { serverCardId } from '@velcode/server-card'
import { serverCalendarId } from '@velcode/server-calendar'
import { serverChunterId } from '@velcode/server-chunter'
import { serverCollaborationId } from '@velcode/server-collaboration'
import { serverContactId } from '@velcode/server-contact'
import { serverDocumentsId } from '@velcode/server-controlled-documents'
import { serverDocumentId } from '@velcode/server-document'
import { serverDriveId } from '@velcode/server-drive'
import { serverGithubId } from '@velcode/server-github'
import { serverGmailId } from '@velcode/server-gmail'
import { serverGuestId } from '@velcode/server-guest'
import { serverHrId } from '@velcode/server-hr'
import { serverInventoryId } from '@velcode/server-inventory'
import { serverLeadId } from '@velcode/server-lead'
import { serverLoveId } from '@velcode/server-love'
import { serverNotificationId } from '@velcode/server-notification'
import { serverRecruitId } from '@velcode/server-recruit'
import { serverRequestId } from '@velcode/server-request'
import { serverSettingId } from '@velcode/server-setting'
import { serverTagsId } from '@velcode/server-tags'
import { serverTaskId } from '@velcode/server-task'
import { serverTelegramId } from '@velcode/server-telegram'
import { serverTimeId } from '@velcode/server-time'
import { serverTrackerId } from '@velcode/server-tracker'
import { serverTrainingId } from '@velcode/server-training'
import { serverViewId } from '@velcode/server-view'
import { serverAiBotId } from '@velcode/server-ai-bot'
import { serverProcessId } from '@velcode/server-process'

export function registerServerPlugins (): void {
  addLocation(serverActivityId, () => import('@velcode/server-activity-resources'))
  addLocation(serverAttachmentId, () => import('@velcode/server-attachment-resources'))
  addLocation(serverCollaborationId, () => import('@velcode/server-collaboration-resources'))
  addLocation(serverContactId, () => import('@velcode/server-contact-resources'))
  addLocation(serverNotificationId, () => import('@velcode/server-notification-resources'))
  addLocation(serverSettingId, () => import('@velcode/server-setting-resources'))
  addLocation(serverChunterId, () => import('@velcode/server-chunter-resources'))
  addLocation(serverInventoryId, () => import('@velcode/server-inventory-resources'))
  addLocation(serverLeadId, () => import('@velcode/server-lead-resources'))
  addLocation(serverRecruitId, () => import('@velcode/server-recruit-resources'))
  addLocation(serverTaskId, () => import('@velcode/server-task-resources'))
  addLocation(serverTrackerId, () => import('@velcode/server-tracker-resources'))
  addLocation(serverTagsId, () => import('@velcode/server-tags-resources'))
  addLocation(serverCardId, () => import('@velcode/server-card-resources'))
  addLocation(serverCalendarId, () => import('@velcode/server-calendar-resources'))
  addLocation(serverGmailId, () => import('@velcode/server-gmail-resources'))
  addLocation(serverTelegramId, () => import('@velcode/server-telegram-resources'))
  addLocation(serverRequestId, () => import('@velcode/server-request-resources'))
  addLocation(serverViewId, () => import('@velcode/server-view-resources'))
  addLocation(serverHrId, () => import('@velcode/server-hr-resources'))
  addLocation(serverLoveId, () => import('@velcode/server-love-resources'))
  addLocation(serverGuestId, () => import('@velcode/server-guest-resources'))
  addLocation(serverDocumentId, () => import('@velcode/server-document-resources'))
  addLocation(serverTimeId, () => import('@velcode/server-time-resources'))
  addLocation(serverDriveId, () => import('@velcode/server-drive-resources'))
  addLocation(serverDocumentsId, () => import('@velcode/server-controlled-documents-resources'))
  addLocation(serverTrainingId, () => import('@velcode/server-training-resources'))
  addLocation(serverGithubId, () => import('@velcode/server-github-resources'))
  addLocation(serverAiBotId, () => import('@velcode/server-ai-bot-resources'))
  addLocation(serverProcessId, () => import('@velcode/server-process-resources'))
}
