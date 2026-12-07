import { describe, expect, test, vi } from 'vitest'
import { autoMerge } from '../src/merge'

describe('autoMerge', () => {
  test('true when auto-merge is enabled, without querying the merge queue', async () => {
    const isInMergeQueue = vi.fn(async () => false)
    expect(await autoMerge({ autoMergeEnabled: true, merged: false }, isInMergeQueue)).toBe(true)
    expect(isInMergeQueue).not.toHaveBeenCalled()
  })

  test('true when auto_merge went back to null because the pull request entered the merge queue', async () => {
    const isInMergeQueue = vi.fn(async () => true)
    expect(await autoMerge({ autoMergeEnabled: false, merged: false }, isInMergeQueue)).toBe(true)
    expect(isInMergeQueue).toHaveBeenCalledOnce()
  })

  test('true when already merged, without querying the merge queue', async () => {
    const isInMergeQueue = vi.fn(async () => false)
    expect(await autoMerge({ autoMergeEnabled: false, merged: true }, isInMergeQueue)).toBe(true)
    expect(isInMergeQueue).not.toHaveBeenCalled()
  })

  test('false when auto-merge is disabled, not in the merge queue, and not merged', async () => {
    const isInMergeQueue = vi.fn(async () => false)
    expect(await autoMerge({ autoMergeEnabled: false, merged: false }, isInMergeQueue)).toBe(false)
  })
})
