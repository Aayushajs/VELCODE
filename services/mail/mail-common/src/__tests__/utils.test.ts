//
// Copyright © 2025 Hardcore Engineering Inc.
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//
// See the License for the specific language governing permissions and
// limitations under the License.
//

import { getEmailMessageIdFromVelcodeId, getVelcodeIdFromEmailMessageId, isVelcodeEmailMessageId } from '../utils'

describe('Email Message ID Conversion', () => {
  describe('getEmailMessageIdFromVelcodeId', () => {
    it('should convert Velcode ID to email Message-ID format', () => {
      const velcodeId = 'msg_123456789abcdef'
      const email = 'user@example.com'
      const result = getEmailMessageIdFromVelcodeId(velcodeId, email)
      expect(result).toBe('<msg_123456789abcdef@example.com>')
    })

    it('should handle different domains', () => {
      const velcodeId = 'velcode_message_001'
      const email = 'admin@company.org'
      const result = getEmailMessageIdFromVelcodeId(velcodeId, email)
      expect(result).toBe('<velcode_message_001@company.org>')
    })

    it('should handle subdomain emails', () => {
      const velcodeId = 'test_msg'
      const email = 'support@mail.example.com'
      const result = getEmailMessageIdFromVelcodeId(velcodeId, email)
      expect(result).toBe('<test_msg@mail.example.com>')
    })

    it('should handle complex Velcode IDs', () => {
      const velcodeId = 'channel_123_thread_456_msg_789'
      const email = 'team@startup.io'
      const result = getEmailMessageIdFromVelcodeId(velcodeId, email)
      expect(result).toBe('<channel_123_thread_456_msg_789@startup.io>')
    })

    it('should throw error for invalid email', () => {
      const velcodeId = 'msg_123'
      const invalidEmail = 'not-an-email'
      expect(() => getEmailMessageIdFromVelcodeId(velcodeId, invalidEmail)).toThrow('Invalid email address')
    })
  })

  describe('getVelcodeIdFromEmailMessageId', () => {
    it('should extract Velcode ID from email Message-ID', () => {
      const messageId = '<msg_123456789abcdef@example.com>'
      const email = 'user@example.com'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBe('msg_123456789abcdef')
    })

    it('should handle Message-ID without angle brackets', () => {
      const messageId = 'msg_123456789abcdef@example.com'
      const email = 'user@example.com'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBe('msg_123456789abcdef')
    })

    it('should return undefined for non-matching domain', () => {
      const messageId = '<msg_123@example.com>'
      const email = 'user@different.com'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBeUndefined()
    })

    it('should handle complex domains', () => {
      const messageId = '<channel_123_thread_456@mail.company.org>'
      const email = 'admin@mail.company.org'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBe('channel_123_thread_456')
    })

    it('should handle empty Velcode ID part', () => {
      const messageId = '<@example.com>'
      const email = 'user@example.com'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBe('')
    })

    it('should return undefined for standard email Message-IDs', () => {
      const messageId = '<CABc1234567890abcdef@mail.gmail.com>'
      const email = 'user@example.com'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBeUndefined()
    })

    it('should handle multiple @ symbols in Message-ID', () => {
      const messageId = '<msg@test@example.com>'
      const email = 'user@example.com'
      const result = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(result).toBe('msg@test')
    })

    it('should throw error for invalid email', () => {
      const messageId = '<msg_123@example.com>'
      const invalidEmail = 'not-an-email'
      expect(() => getVelcodeIdFromEmailMessageId(messageId, invalidEmail)).toThrow('Invalid email address')
    })
  })

  describe('isVelcodeEmailMessageId', () => {
    it('should return true for valid Velcode Message-ID', () => {
      const messageId = '<msg_123456789abcdef@example.com>'
      const email = 'user@example.com'
      const result = isVelcodeEmailMessageId(messageId, email)
      expect(result).toBe(true)
    })

    it('should return false for non-matching domain', () => {
      const messageId = '<msg_123@example.com>'
      const email = 'user@different.com'
      const result = isVelcodeEmailMessageId(messageId, email)
      expect(result).toBe(false)
    })

    it('should return false for standard email Message-IDs', () => {
      const messageId = '<CABc1234567890abcdef@mail.gmail.com>'
      const email = 'user@example.com'
      const result = isVelcodeEmailMessageId(messageId, email)
      expect(result).toBe(false)
    })

    it('should return true for Message-ID without angle brackets', () => {
      const messageId = 'msg_123456789abcdef@example.com'
      const email = 'user@example.com'
      const result = isVelcodeEmailMessageId(messageId, email)
      expect(result).toBe(true)
    })
  })

  describe('Round-trip conversion', () => {
    it('should preserve Velcode ID through round-trip conversion', () => {
      const originalVelcodeId = 'msg_123456789abcdef'
      const email = 'user@example.com'

      const messageId = getEmailMessageIdFromVelcodeId(originalVelcodeId, email)
      const extractedVelcodeId = getVelcodeIdFromEmailMessageId(messageId, email)

      expect(extractedVelcodeId).toBe(originalVelcodeId)
    })

    it('should work with complex Velcode IDs', () => {
      const originalVelcodeId = 'channel_abc123_thread_def456_msg_789xyz'
      const email = 'team@company.com'

      const messageId = getEmailMessageIdFromVelcodeId(originalVelcodeId, email)
      const extractedVelcodeId = getVelcodeIdFromEmailMessageId(messageId, email)

      expect(extractedVelcodeId).toBe(originalVelcodeId)
    })

    it('should work with subdomain emails', () => {
      const originalVelcodeId = 'notification_001'
      const email = 'alerts@mail.platform.io'

      const messageId = getEmailMessageIdFromVelcodeId(originalVelcodeId, email)
      const extractedVelcodeId = getVelcodeIdFromEmailMessageId(messageId, email)

      expect(extractedVelcodeId).toBe(originalVelcodeId)
    })
  })

  describe('Edge cases', () => {
    it('should handle Velcode ID with special characters', () => {
      const velcodeId = 'msg-123_test.001'
      const email = 'user@example.com'

      const messageId = getEmailMessageIdFromVelcodeId(velcodeId, email)
      expect(messageId).toBe('<msg-123_test.001@example.com>')

      const extractedVelcodeId = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(extractedVelcodeId).toBe(velcodeId)
    })

    it('should handle very long Velcode IDs', () => {
      const velcodeId = 'very_long_velcode_id_with_many_segments_and_characters_123456789abcdef'
      const email = 'user@example.com'

      const messageId = getEmailMessageIdFromVelcodeId(velcodeId, email)
      const extractedVelcodeId = getVelcodeIdFromEmailMessageId(messageId, email)

      expect(extractedVelcodeId).toBe(velcodeId)
    })

    it('should handle empty Velcode ID', () => {
      const velcodeId = ''
      const email = 'user@example.com'

      const messageId = getEmailMessageIdFromVelcodeId(velcodeId, email)
      expect(messageId).toBe('<@example.com>')

      const extractedVelcodeId = getVelcodeIdFromEmailMessageId(messageId, email)
      expect(extractedVelcodeId).toBe('')
    })
  })
})
