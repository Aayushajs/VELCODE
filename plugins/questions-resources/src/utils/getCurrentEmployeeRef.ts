//
// Copyright © 2023 Hardcore Engineering Inc.
//

import { type Ref } from '@velcode/core'
import { getCurrentEmployee, type Employee } from '@velcode/contact'

export function getCurrentEmployeeRef (): Ref<Employee> {
  return getCurrentEmployee()
}
