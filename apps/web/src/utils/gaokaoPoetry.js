// 高考古诗文数据源
//
// 逻辑移植自 GaokaoPoetryPlugin（MIT，Copyright (c) 2026 Xin_Zn）
// https://github.com/xiaoxinxin-Zn/GaokaoPoetryPlugin
// 古诗文数据来自 gaokao-poetry by Clover Yan（CC BY-SA 4.0）
// https://github.com/clover-tree/gaokao-poetry
// 许可证全文与修改说明见根目录 THIRD_PARTY_NOTICES.md
import divided from '@/data/gaokao-poetry/divided.json'
import mustResite from '@/data/gaokao-poetry/mustResite.json'

export const GAOKAO_BOOKS = [
  '必修上',
  '必修下',
  '选择性必修上',
  '选择性必修中',
  '选择性必修下',
  '其他',
]

// 背诵篇目数据不含册别字段，按统编版教材指定篇目补齐
const RECITATION_TITLE_TO_BOOK = {
  短歌行: '必修上',
  '沁园春·长沙': '必修上',
  梦游天姥吟留别: '必修上',
  登高: '必修上',
  '念奴娇·赤壁怀古': '必修上',
  劝学: '必修上',
  师说: '必修上',
  赤壁赋: '必修上',
  '子路、曾皙、冉有、公西华侍坐': '必修下',
  阿房宫赋: '必修下',
  六国论: '必修下',
  '《论语》十二章': '选择性必修上',
  大学之道: '选择性必修上',
  '《老子》四章': '选择性必修上',
  屈原列传: '选择性必修中',
  过秦论: '选择性必修中',
  离骚: '选择性必修下',
  蜀道难: '选择性必修下',
  蜀相: '选择性必修下',
  陈情表: '选择性必修下',
  兰亭集序: '选择性必修下',
}

// 去掉括号注记后只保留文字与数字，忽略标点、空白与「皙 / 晳」写法差异
function normalizeTitle(title) {
  const core = String(title || '').replace(/[（(][^）)]*[）)]/g, '')
  let result = ''
  for (const char of core) {
    if (!/[\p{L}\p{N}]/u.test(char)) continue
    result += char === '皙' ? '晳' : char
  }
  return result
}

const normalizedBookMap = new Map(
  Object.entries(RECITATION_TITLE_TO_BOOK).map(([title, book]) => [normalizeTitle(title), book]),
)

function bookOfTitle(title) {
  return normalizedBookMap.get(normalizeTitle(title)) || '其他'
}

// 背诵篇目池：补齐册别后复用同一套取句逻辑
const recitationPool = mustResite.map((item) => ({ ...item, book: bookOfTitle(item.title) }))

/**
 * 随机取一条古诗文
 * @param {Object} options
 * @param {string[]} options.books 允许的册别，空数组视为无匹配
 * @param {boolean} options.onlyRecitation 是否只从高考背诵篇目中选取
 * @returns {{ sentence: string, meta: string } | null}
 */
export function getRandomPoetry({ books = GAOKAO_BOOKS, onlyRecitation = false } = {}) {
  const pool = onlyRecitation ? recitationPool : divided
  const allowed = Array.isArray(books) ? books : GAOKAO_BOOKS
  if (allowed.length === 0) return null

  const filtered = pool.filter((item) => allowed.includes(item.book))
  if (filtered.length === 0) return null

  const item = filtered[Math.floor(Math.random() * filtered.length)]
  const sentence = Array.isArray(item.content) && item.content.length > 0 ? item.content[0] : ''
  if (!sentence) return null

  const parts = []
  if (item.author) parts.push(item.author)
  if (item.title) parts.push(`《${item.title}》`)
  if (item.book) parts.push(`[${item.book}]`)

  return {
    sentence,
    meta: parts.length > 0 ? `—— ${parts.join(' · ')}` : '',
  }
}
