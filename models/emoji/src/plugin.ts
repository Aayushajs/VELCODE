import { mergeIds } from '@velcode/platform'
import { type AnyComponent } from '@velcode/ui/src/types'
import emojiPlugin, { emojiId } from '@velcode/emoji'

export default mergeIds(emojiId, emojiPlugin, {
  component: {
    WorkbenchExtension: '' as AnyComponent
  }
})
