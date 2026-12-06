//
// Copyright © 2024 Hardcore Engineering Inc.
//
//

import type { Plugin } from '@velcode/platform'
import products from '@velcode/products'

import core from '@velcode/core'
import { type Builder } from '@velcode/model'
import serverCore from '@velcode/server-core'

export const serverProductsId = 'server-products' as Plugin

export function createModel (builder: Builder): void {
  builder.mixin(products.class.Product, core.class.Class, serverCore.mixin.SearchPresenter, {
    iconConfig: {
      component: products.component.ProductSearchIcon,
      fields: [['icon'], ['color']]
    },
    title: [['name']]
  })
}
