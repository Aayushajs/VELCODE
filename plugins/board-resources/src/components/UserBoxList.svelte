<script lang="ts">
  import contact, { Employee } from '@velcode/contact'
  import { Ref } from '@velcode/core'

  import { Component } from '@velcode/ui'
  import board from '../plugin'

  export let value: Ref<Employee>[]
  export let readonly = false
</script>

<Component
  is={contact.component.UserBoxList}
  props={{ items: value, label: board.string.Members, readonly }}
  on:update
/>
