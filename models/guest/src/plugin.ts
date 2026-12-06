import { type Doc, type Ref } from '@velcode/core'
import { guestId } from '@velcode/guest'
import guest from '@velcode/guest-resources/src/plugin'
import { mergeIds } from '@velcode/platform'
import { type AnyComponent } from '@velcode/ui/src/types'
import { type Action, type ActionCategory } from '@velcode/view'

export default mergeIds(guestId, guest, {
  action: {
    CreatePublicLink: '' as Ref<Action<Doc, any>>
  },
  category: {
    Guest: '' as Ref<ActionCategory>
  },
  component: {
    CreatePublicLink: '' as AnyComponent
  }
})
