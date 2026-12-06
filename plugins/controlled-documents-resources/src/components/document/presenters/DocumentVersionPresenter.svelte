<script lang="ts">
  import { WithLookup } from '@velcode/core'
  import { Document } from '@velcode/controlled-documents'
  import { Label } from '@velcode/ui'
  import document from '../../../plugin'

  export let value: WithLookup<Document> | undefined
</script>

{#if value}
  <Label label={document.string.VersionValue} params={{ major: value.major, minor: value.minor }} />
{/if}
