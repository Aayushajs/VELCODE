//
// Copyright © 2021, 2023 Hardcore Engineering Inc.
//
//

import { Ref } from '@velcode/core'
import type { Metadata, Plugin, Resource } from '@velcode/platform'
import { plugin } from '@velcode/platform'
import { TriggerFunc } from '@velcode/server-core'
import { TodoDoneTester } from '@velcode/time'
import { GithubProject } from '@velcode/github'

/**
 * @public
 */
export const serverGithubId = 'server-github' as Plugin

/**
 * @public
 */
export default plugin(serverGithubId, {
  trigger: {
    OnProjectChanges: '' as Resource<TriggerFunc>,
    OnProjectRemove: '' as Resource<TriggerFunc>,
    OnGithubBroadcast: '' as Resource<TriggerFunc>
  },
  functions: {
    TodoDoneTester: '' as Resource<TodoDoneTester>
  },
  metadata: {
    GithubProjects: '' as Metadata<Set<Ref<GithubProject>>>
  }
})
