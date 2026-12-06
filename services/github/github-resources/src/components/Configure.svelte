<script lang="ts">
  import type { Integration as AccountIntegration } from '@velcode/account-client'
  import Connect from './Connect.svelte'

  export let integration: AccountIntegration | undefined
</script>

<Connect bind:integration on:close />
