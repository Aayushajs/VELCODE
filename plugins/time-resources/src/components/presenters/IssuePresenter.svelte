<script lang="ts">
  import { Issue } from '@velcode/tracker'
  import { DocReferencePresenter } from '@velcode/view-resources'

  export let value: Issue
</script>

<DocReferencePresenter {value} on:click>
  <slot />
</DocReferencePresenter>
