import { type Person } from '@velcode/contact'
import { type Ref } from '@velcode/core'
import { type IntlString } from '@velcode/platform'

/**
 * @public
 */
export interface AssigneeCategory {
  label: IntlString
  func: (val: Array<Ref<Person>>) => Promise<Array<Ref<Person>>>
}
