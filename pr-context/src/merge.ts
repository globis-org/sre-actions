export type MergeFacts = {
  // REST の pulls.get の auto_merge が null でないか
  autoMergeEnabled: boolean
  merged: boolean
}

// レビューを待たずにマージされる PR か。auto-merge が有効な PR は merge queue に入ると
// auto_merge が null に戻るので、merge queue に入っている PR とマージ済みの PR も含める。
// isInMergeQueue は REST に無く GraphQL が要るので、ほかで決まるときは呼ばない
export async function autoMerge(
  facts: MergeFacts,
  isInMergeQueue: () => Promise<boolean>
): Promise<boolean> {
  if (facts.autoMergeEnabled || facts.merged) {
    return true
  }
  return isInMergeQueue()
}
