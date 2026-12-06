<script lang="ts">
  import documents, { Document } from '@velcode/controlled-documents'
  import { Ref } from '@velcode/core'

  import { getClient } from '@velcode/presentation'
  import { Label } from '@velcode/ui'
  import view from '@velcode/view'

  export let value: Ref<Document> | undefined

  let document: Document | undefined = undefined
  const client = getClient()

  $: if (value) {
    client.findOne(documents.class.Document, { _id: value }).then((result) => {
      document = result
    })
  }
</script>

{#if document}
  {document.title}
{:else}
  <Label label={view.string.LabelNA} />
{/if}
