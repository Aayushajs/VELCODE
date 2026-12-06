//
// Copyright © 2023 Hardcore Engineering Inc.
//
//

import { Doc } from '@velcode/core'
import type { Plugin, Resource } from '@velcode/platform'
import { plugin } from '@velcode/platform'
import { ObjectDDParticipantFunc } from '@velcode/server-core'
import { Presenter } from '@velcode/server-notification'

/**
 * @public
 */
export const serverDocumentId = 'server-document' as Plugin

/**
 * @public
 */
export default plugin(serverDocumentId, {
  function: {
    DocumentHTMLPresenter: '' as Resource<Presenter>,
    DocumentTextPresenter: '' as Resource<Presenter>,
    DocumentLinkIdProvider: '' as Resource<(doc: Doc) => Promise<string>>,
    FindChildDocuments: '' as Resource<ObjectDDParticipantFunc>
  }
})
