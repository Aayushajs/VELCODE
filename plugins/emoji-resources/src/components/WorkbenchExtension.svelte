<script lang="ts">
  import { themeStore } from '@velcode/theme'
  import { updateCustomEmojis, updateUnicodeEmojis } from '../utils'
  import emojiPlugin from '@velcode/emoji'
  import { createQuery } from '@velcode/presentation'
  let parentElement: HTMLDivElement

  const customEmojisQuery = createQuery()
  $: customEmojisQuery.query(emojiPlugin.class.CustomEmoji, {}, (res) => {
    updateCustomEmojis(res)
  })

  $: void updateUnicodeEmojis($themeStore.language)
</script>

<div bind:this={parentElement} class="hidden"></div>
