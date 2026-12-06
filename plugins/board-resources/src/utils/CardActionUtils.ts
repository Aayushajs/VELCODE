import type { Action } from '@velcode/view'
import view from '@velcode/view'
import { type Client, type DocumentQuery } from '@velcode/core'

export const getCardActions = async (client: Client, query?: DocumentQuery<Action>): Promise<Action[]> => {
  return await client.findAll(view.class.Action, query ?? {})
}
