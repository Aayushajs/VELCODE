//
// Copyright @ 2024 Hardcore Engineering Inc.
//

import type { Doc } from '@velcode/core'
import { getClient } from '@velcode/presentation'
import { getPanelURI } from '@velcode/ui'
import view, { type ObjectPanel } from '@velcode/view'

export function getPanelFragment<T extends Doc> (object: Pick<T, '_class' | '_id'>): string {
  const hierarchy = getClient().getHierarchy()
  const objectPanelMixin = hierarchy.classHierarchyMixin<Doc, ObjectPanel>(object._class, view.mixin.ObjectPanel)
  const component = objectPanelMixin?.component ?? view.component.EditDoc
  return getPanelURI(component, object._id, object._class, 'content')
}
