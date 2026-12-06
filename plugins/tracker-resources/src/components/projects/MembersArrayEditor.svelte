<script lang="ts">
  import { AccountArrayEditor } from '@velcode/contact-resources'
  import contact from '@velcode/contact-resources/src/plugin'
  import { getClient } from '@velcode/presentation'
  import { Project } from '@velcode/tracker'
  export let value: Project
</script>

<AccountArrayEditor
  label={contact.string.Members}
  value={value.members}
  onChange={(evt) => {
    void getClient().diffUpdate(value, { members: evt })
  }}
/>
