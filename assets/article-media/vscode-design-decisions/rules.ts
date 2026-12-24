// 小班课的开班条件
export function canStart(signups: string[]) {
  const confirmed = signups.filter(
    state => state === '已确认'
  )

  return confirmed.length >= 3
}
