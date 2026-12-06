import view from '@velcode/view'
import core from '@velcode/core'
import type { Asset } from '@velcode/platform'

export const iconsLibrary: Asset[] = Object.values(core.icon).concat(Object.values(view.icon))
