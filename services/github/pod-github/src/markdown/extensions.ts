import { extensionKit, ServerKit } from '@velcode/text'

import { AnyExtension, mergeAttributes, Node } from '@tiptap/core'

export interface SubLinkOptions {
  HTMLAttributes: Record<string, any>
  hasVelcodeText: (text: string) => boolean
  hasVelcodeLink: (href: string) => boolean
}

export const SubLink = Node.create<SubLinkOptions>({
  name: 'subLink',

  addOptions () {
    return {
      HTMLAttributes: {},
      hasVelcodeText: (text: string) => false,
      hasVelcodeLink: (href: string) => false
    }
  },

  group: 'block',

  content: 'inline*',

  parseHTML () {
    // this plugin contains special parse rule that matches DOM element only when:
    // - it has a special inner text
    // - or it has a special link
    // When no match, the element won't be parsed as sub node but will be processed by other extensions
    return [
      {
        tag: 'sub',
        getAttrs: (el: HTMLElement | string) => {
          if (typeof el !== 'string') {
            if (this.options.hasVelcodeText(el.textContent ?? '')) {
              return null
            }

            const link = el.querySelector('a[href]')
            const href = link?.getAttribute('href') ?? ''
            if (link != null && this.options.hasVelcodeLink(href)) {
              return null
            }
          }
          // no match
          return false
        }
      }
    ]
  },

  renderHTML ({ HTMLAttributes }) {
    return ['sub', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes), 0]
  }
})

export const GithubKit = extensionKit(
  'github',
  (e) =>
    ({
      serverKit: e(ServerKit, {
        image: {
          getBlobRef: async () => ({ src: '', srcset: '' })
        }
      }),
      sub: e(SubLink)
    }) as const
)

export const defaultExtensions: AnyExtension[] = [GithubKit]
