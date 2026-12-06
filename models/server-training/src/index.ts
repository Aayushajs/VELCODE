//
// Copyright @ 2022 Hardcore Engineering Inc.
//
import { type Builder } from '@velcode/model'

import training from '@velcode/model-training'
import serverTraining from '@velcode/server-training'
import core from '@velcode/core'
import notification from '@velcode/notification'
import serverNotification from '@velcode/server-notification'

export { serverTrainingId } from '@velcode/server-training/src/index'

export function createModel (builder: Builder): void {
  builder.mixin(
    training.notification.TrainingRequest,
    notification.class.NotificationType,
    serverNotification.mixin.TypeMatch,
    {
      func: serverTraining.function.TrainingRequestNotificationTypeMatch
    }
  )

  builder.mixin(training.class.TrainingRequest, core.class.Class, serverNotification.mixin.TextPresenter, {
    presenter: serverTraining.function.TrainingRequestTextPresenter
  })

  builder.mixin(training.class.TrainingRequest, core.class.Class, serverNotification.mixin.HTMLPresenter, {
    presenter: serverTraining.function.TrainingRequestHTMLPresenter
  })
}
