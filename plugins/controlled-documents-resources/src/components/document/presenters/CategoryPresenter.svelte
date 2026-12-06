<script lang="ts">
  import documents, { DocumentCategory } from '@velcode/controlled-documents'
  import { Ref } from '@velcode/core'

  import { getClient } from '@velcode/presentation'
  import { Label } from '@velcode/ui'
  import view from '@velcode/view'
  import { createEventDispatcher } from 'svelte'

  export let value: Ref<DocumentCategory> | undefined
  export let editable: boolean = false

  let category: DocumentCategory | undefined = undefined
  const client = getClient()

  const dispatch = createEventDispatcher()

  $: if (value) {
    client.findOne(documents.class.DocumentCategory, { _id: value }).then((result) => {
      category = result
    })
  }

  function handleClick (event: MouseEvent): void {
    if (!editable) {
      return
    }

    dispatch('edit', event)
  }
</script>

{#if category}
  <a
    class="flex-presenter inline-presenter noBold"
    class:no-underline={!editable}
    class:cursor-inherit={!editable}
    href={undefined}
    on:click={handleClick}
  >
    {category.title}
  </a>
{:else}
  <Label label={view.string.LabelNA} />
{/if}
