//
// Copyright @ 2024 Hardcore Engineering Inc.
//

import {
  type QuestionInitFunction,
  type QuestionInitFunctionResult,
  type OrderingAssessment
} from '@velcode/questions'
import { type Hierarchy } from '@velcode/core'
import type { ThemeOptions } from '@velcode/theme'
import { OrderingQuestionInit } from './OrderingQuestionInit'

export const OrderingAssessmentInit: QuestionInitFunction<OrderingAssessment> = async (
  language: ThemeOptions['language'],
  hierarchy: Hierarchy
): Promise<QuestionInitFunctionResult<OrderingAssessment>> => {
  return {
    ...(await OrderingQuestionInit(language, hierarchy)),
    assessmentData: {
      correctOrder: [1]
    }
  }
}
