//
// Copyright @ 2024 Hardcore Engineering Inc.
//

import { questionsId } from '@velcode/questions'
import questions from '@velcode/questions-resources/src/plugin'
import type { Ref } from '@velcode/core'
import { mergeIds } from '@velcode/platform'
import type { ActionCategory } from '@velcode/view'

export default mergeIds(questionsId, questions, {
  actionCategory: {
    Questions: '' as Ref<ActionCategory>
  }
})
