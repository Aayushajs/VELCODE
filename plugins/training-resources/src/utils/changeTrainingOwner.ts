//
// Copyright @ 2024 Hardcore Engineering Inc.
//

import { findQuestions, updateQuestion } from '@velcode/questions-resources'
import type { Training } from '@velcode/training'
import type { Employee } from '@velcode/contact'
import type { Ref } from '@velcode/core'
import { getClient } from '@velcode/presentation'
import { canChangeTrainingOwner } from './canChangeTrainingOwner'

export async function changeTrainingOwner (training: Training, owner: Ref<Employee>): Promise<void> {
  if (!canChangeTrainingOwner(training)) {
    return
  }
  const ops = getClient().apply()

  await ops.updateDoc(training._class, training.space, training._id, {
    owner
  })

  const trainingQuestions = await findQuestions(training, 'questions')
  await Promise.all(
    trainingQuestions.map(async (question) => {
      await updateQuestion(ops, question, { owner })
    })
  )

  await ops.commit()
}
