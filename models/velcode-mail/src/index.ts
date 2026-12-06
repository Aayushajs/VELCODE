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

import { velcodeMailIntegrationKind } from '@velcode/velcode-mail'
import { type Builder } from '@velcode/model'
import core from '@velcode/model-core'
import setting from '@velcode/setting'

import velcodeMail from './plugin'

export { velcodeMailId } from '@velcode/velcode-mail'
export { default } from './plugin'

export function createModel (builder: Builder): void {
  builder.createDoc(
    setting.class.IntegrationType,
    core.space.Model,
    {
      label: velcodeMail.string.IntegrationLabel,
      description: velcodeMail.string.IntegrationDescription,
      icon: velcodeMail.component.IconVelcodeMail,
      allowMultiple: true,
      createComponent: velcodeMail.component.Connect,
      onDisconnect: velcodeMail.handler.DisconnectHandler,
      onDisconnectAll: velcodeMail.handler.DisconnectAllHandler,
      reconnectComponent: velcodeMail.component.Connect,
      configureComponent: velcodeMail.component.Configure,
      stateComponent: velcodeMail.component.IntegrationState,
      kind: velcodeMailIntegrationKind
    },
    velcodeMail.integrationType.VelcodeMail
  )
}
