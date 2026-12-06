//
// Copyright @ 2024 Hardcore Engineering Inc.
//

import { copyQuestions } from '@velcode/questions-resources'
import type { Training } from '@velcode/training'
import { type Ref, type TxOperations } from '@velcode/core'

export async function copyTrainingQuestions (ops: TxOperations, from: Training, to: Ref<Training>): Promise<void> {
  await copyQuestions(ops, from, 'questions', to)
}
