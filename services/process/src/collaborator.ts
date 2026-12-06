//
// Copyright © 2024 Hardcore Engineering Inc.
//
//

import { CollaboratorClient, getClient as getCollaboratorClient } from '@velcode/collaborator-client'
import { systemAccountUuid, WorkspaceUuid } from '@velcode/core'
import { generateToken } from '@velcode/server-token'
import config from './config'

/**
 * @public
 */
export function createCollaboratorClient (workspaceId: WorkspaceUuid): CollaboratorClient {
  const token = generateToken(systemAccountUuid, workspaceId, { service: 'processor', mode: 'processor' })
  return getCollaboratorClient(workspaceId, token, config.CollaboratorURL)
}
