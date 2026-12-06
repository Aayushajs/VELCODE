<script lang="ts">
  import { getCurrentEmployee } from '@velcode/contact'
  import Documents from './Documents.svelte'

  const currentUser = getCurrentEmployee()
</script>

<Documents query={{ authors: currentUser }} />
