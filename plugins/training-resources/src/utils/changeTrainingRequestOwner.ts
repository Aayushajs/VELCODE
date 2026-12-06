//
// Copyright @ 2024 Hardcore Engineering Inc.
//

import type { TrainingRequest } from '@velcode/training'
import type { Employee } from '@velcode/contact'
import type { Ref } from '@velcode/core'
import { getClient } from '@velcode/presentation'
import { canChangeTrainingRequestOwner } from './canChangeTrainingRequestOwner'

export async function changeTrainingRequestOwner (request: TrainingRequest, owner: Ref<Employee>): Promise<void> {
  if (canChangeTrainingRequestOwner(request)) {
    await getClient().update(request, { owner })
  }
}
