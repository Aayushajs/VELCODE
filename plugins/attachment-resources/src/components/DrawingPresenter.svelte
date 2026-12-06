<script lang="ts">
  import { type Drawing } from '@velcode/attachment'
  import { DateRangeMode } from '@velcode/core'
  import { DatePresenter, IconScribble } from '@velcode/ui'
  import { PersonIdPresenter } from '@velcode/view-resources'

  export let value: Drawing
</script>

<div class="flex-presenter flex-gap-3">
  <DatePresenter value={value.createdOn} mode={DateRangeMode.DATETIME} kind="list" icon={IconScribble} />
  <PersonIdPresenter value={value.createdBy} withPadding={false} shouldShowName={false} />
</div>
