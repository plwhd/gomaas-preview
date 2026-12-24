import { canStart } from './rules'

const signups = [
  '已确认', '已确认', '待确认'
]

const title = '3 人报名即可开班'
const ready = canStart(signups)

const card = {
  title,
  count: signups.length + ' 人已报名',
  status: ready ? '已开班' : '等待开班'
}

console.log(card)
