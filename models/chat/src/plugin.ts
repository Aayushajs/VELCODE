//
// Copyright © 2025 Hardcore Engineering Inc.
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//
// See the License for the specific language governing permissions and
// limitations under the License.
//

import { chatId } from '@velcode/chat'
import chat from '@velcode/chat-resources/src/plugin'
import { type Ref } from '@velcode/core'
import { type Application } from '@velcode/model-workbench'
import { mergeIds, type Resource } from '@velcode/platform'
import type { Location, ResolvedLocation } from '@velcode/ui'
import type { LocationData } from '@velcode/workbench'

export default mergeIds(chatId, chat, {
  app: {
    Chat: '' as Ref<Application>
  },
  resolver: {
    Location: '' as Resource<(loc: Location) => Promise<ResolvedLocation | undefined>>,
    LocationData: '' as Resource<(loc: Location) => Promise<LocationData>>
  }
})
