/**
 * Generates public/data/school-breaks-2027.json — 2026—2027 school year.
 * Province/city coverage from school-breaks-2026.json; winter dates from
 * Project research (official/media only). Other seasons left pending.
 * Run: node scripts/generate-school-breaks-2027.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const inPath = join(root, 'public/data/school-breaks-2026.json')
const outPath = join(root, 'public/data/school-breaks-2027.json')

const NULL_SPRING = {
  start: null,
  end: null,
  note: '2026—2027学年春假日期待公布',
}
const NULL_SUMMER = {
  start: null,
  end: null,
  note: '2026—2027学年暑假日期待公布',
}
const NULL_AUTUMN = {
  start: null,
  end: null,
  note: '2026—2027学年秋假日期待公布',
}
const NULL_WINTER = {
  start: null,
  end: null,
  note: '2026—2027学年寒假日期待公布',
}

/**
 * @typedef {Object} WinterRow
 * @property {string} name
 * @property {[string, string|null]} winter [start, end]
 * @property {string} source
 * @property {boolean} illustrative
 * @property {string} [updatedAt]
 * @property {string} [winterNote]
 */

/** Rows: confidence official | media, with 2027 winter start date. */
const WINTER_ROWS = /** @type {WinterRow[]} */ ([
  {
    name: '北京市',
    winter: ['2027-01-18', '2027-02-21'],
    source:
      'https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202604/t20260417_4589659.html',
    illustrative: false,
    updatedAt: '2026-04-17',
  },
  {
    name: '沈阳市',
    winter: ['2027-01-15', '2027-02-28'],
    source:
      'https://jyj.shenyang.gov.cn/tzgg/202608/t20260828_5079694.html',
    illustrative: false,
    updatedAt: '2026-08-28',
  },
  {
    name: '长春市',
    winter: ['2027-01-09', '2027-02-28'],
    source:
      'http://jyj.changchun.gov.cn/gzdt/jyxw/202611/t20261124_3527403.html',
    illustrative: false,
    updatedAt: '2026-11-24',
  },
  {
    name: '上海市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://edu.sh.gov.cn/xxgk2_zdgz_jcjy_05/20260605/19ca2cb2e10a47fe86047bcc0bfdd0e8.html',
    illustrative: false,
    updatedAt: '2026-06-05',
  },
  {
    name: '南京市',
    winter: ['2027-01-27', '2027-02-21'],
    source:
      'http://www.jiangning.gov.cn/hdjl/rdwthb/jy/202610/t20261015_6019571.html',
    illustrative: false,
    updatedAt: '2026-10-15',
  },
  ...[
    '无锡市',
    '徐州市',
    '常州市',
    '苏州市',
    '南通市',
    '扬州市',
    '镇江市',
    '泰州市',
    '盐城市',
    '淮安市',
    '连云港市',
    '宿迁市',
  ].map((name) => ({
    name,
    winter: ['2027-01-27', '2027-02-21'],
    source:
      'https://www.suzhou.gov.cn/szsrmzf/mszx/202606/b6d4b040992a495cadf1379358e08439.shtml',
    illustrative: false,
    updatedAt: '2026-06-01',
  })),
  {
    name: '杭州市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '宁波市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '温州市',
    winter: ['2027-01-28', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
    winterNote:
      '义务教育；结束日依省内多数2/22开学前一日（见潮新闻报道）',
  },
  {
    name: '嘉兴市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '湖州市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '绍兴市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '金华市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '衢州市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '舟山市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '台州市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '丽水市',
    winter: ['2027-01-30', '2027-02-21'],
    source:
      'https://cs.zjol.com.cn/kzl/202611/t20261116_32029378.shtml',
    illustrative: true,
    updatedAt: '2026-11-16',
  },
  {
    name: '福州市',
    winter: ['2027-01-28', '2027-02-21'],
    source:
      'https://jyj.fuzhou.gov.cn/zwgk/tzgg/202606/t20260625_5338330.htm',
    illustrative: false,
    updatedAt: '2026-06-25',
  },
  {
    name: '龙岩市',
    winter: ['2027-01-28', '2027-02-21'],
    source:
      'https://jyj.longyan.gov.cn/zwgk/zcwj/202606/t20260629_2299446.htm',
    illustrative: false,
    updatedAt: '2026-06-29',
  },
  ...['南昌市', '赣州市', '九江市', '上饶市', '宜春市'].map((name) => ({
    name,
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.ganxian.gov.cn/gxqxxgk/c110759/202608/00ce09c040de470b839c593d461a82f6.shtml',
    illustrative: false,
    updatedAt: '2026-08-01',
  })),
  {
    name: '济南市',
    winter: ['2027-01-23', '2027-02-21'],
    source: 'https://jidong.sdnews.com.cn/lwxw/202608/t20260826_4728712.htm',
    illustrative: true,
    updatedAt: '2026-08-26',
  },
  {
    name: '青岛市',
    winter: ['2027-01-25', '2027-02-21'],
    source:
      'http://edu.qingdao.gov.cn/tzgg/202606/t20260605_10627710.shtml',
    illustrative: false,
    updatedAt: '2026-06-05',
  },
  {
    name: '武汉市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.wuhan.gov.cn/hdjl/rdhy/202611/t20261118_2881739.shtml',
    illustrative: false,
    updatedAt: '2026-11-18',
  },
  {
    name: '黄石市',
    winter: ['2027-01-20', null],
    source:
      'http://jyh.huangshi.gov.cn/pub/hstsw/tqkx/202608/t20260828_1354454.html',
    illustrative: false,
    updatedAt: '2026-08-28',
    winterNote: '义务教育；原文未列出寒假结束日',
  },
  {
    name: '广州市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.yunfu.gov.cn/jyj/bjgz/jcjy/content/post_2012652.html',
    illustrative: false,
    updatedAt: '2026-06-01',
  },
  {
    name: '深圳市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.dpxq.gov.cn/dpjywsjkj/gkmlpt/content/12/12943/post_12943479.html',
    illustrative: false,
    updatedAt: '2026-06-01',
  },
  {
    name: '佛山市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.yunfu.gov.cn/jyj/bjgz/jcjy/content/post_2012652.html',
    illustrative: false,
    updatedAt: '2026-06-01',
  },
  {
    name: '东莞市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.dg.gov.cn/dgmcz/gkmlpt/content/4/4547/post_4547122.html',
    illustrative: false,
    updatedAt: '2026-06-01',
  },
  {
    name: '惠州市',
    winter: ['2027-01-23', '2027-02-21'],
    source:
      'https://www.shanwei.gov.cn/swjyj/ywyw/tpxw/content/post_1249490.html',
    illustrative: false,
    updatedAt: '2026-06-01',
  },
  ...['南宁市', '柳州市', '桂林市', '玉林市', '百色市'].map((name) => ({
    name,
    winter: ['2027-01-23', '2027-02-21'],
    source: 'http://nn.bendibao.com/edu/2021219/54473.shtm',
    illustrative: true,
    updatedAt: '2026-06-01',
  })),
  ...['海口市', '三亚市', '儋州市', '琼海市', '文昌市'].map((name) => ({
    name,
    winter: ['2027-01-16', '2027-02-21'],
    source:
      'https://jyj.haikou.gov.cn/hksjyj/zwdt/202607/d798fbe637aa41b9bbc9a83e8b99a285.shtml',
    illustrative: false,
    updatedAt: '2026-07-01',
  })),
  {
    name: '重庆市',
    winter: ['2027-01-19', '2027-02-21'],
    source:
      'http://cq.gov.cn/zwgk/zfxxgkzl/fdzdgknr/zdmsxx/jy/jy_ssqk/202608/t20260825_15977992.html',
    illustrative: false,
    updatedAt: '2026-08-25',
  },
])

const winterByCity = new Map(WINTER_ROWS.map((r) => [r.name, r]))

const src = JSON.parse(readFileSync(inPath, 'utf8'))

const provinces = src.provinces.map((province) => ({
  ...province,
  cities: province.cities.map((city) => {
    const row = winterByCity.get(city.name)
  const breaks = {
      spring: { ...NULL_SPRING },
      summer: { ...NULL_SUMMER },
      autumn: { ...NULL_AUTUMN },
      winter: row
        ? {
            start: row.winter[0],
            end: row.winter[1],
            note: row.winterNote ?? '义务教育',
          }
        : { ...NULL_WINTER },
    }
    if (!row) {
      return {
        name: city.name,
        breaks,
        source: null,
        updatedAt: null,
        illustrative: false,
      }
    }
    return {
      name: city.name,
      breaks,
      source: row.source,
      updatedAt: row.updatedAt ?? '2026-12-01',
      illustrative: row.illustrative,
    }
  }),
}))

const dataset = {
  meta: {
    schoolYear: '2026—2027',
    calendarYear: 2027,
    datasetUpdatedAt: '2026-12-01',
    disclaimer:
      '默认展示义务教育（小学、初中）区间。本数据集目前仅收录 2026—2027 学年已检索到的寒假起止（政府/主流媒体出处）；春假、暑假、秋假及未收录城市寒假为「待公布」，不推断日期。媒体来源标注 illustrative，请以各地教育局正式校历为准。',
    derivedFrom: 'school-breaks-2026.json',
    winterResearchNote:
      '2027 寒假来自 Project 全网检索表（official 38 + media 17 市）',
  },
  provinces,
}

writeFileSync(outPath, `${JSON.stringify(dataset, null, 2)}\n`, 'utf8')

const cityCount = provinces.reduce((n, p) => n + p.cities.length, 0)
const winterCount = provinces.reduce(
  (n, p) =>
    n + p.cities.filter((c) => c.breaks.winter?.start != null).length,
  0,
)
console.log(
  `Wrote ${provinces.length} provinces, ${cityCount} cities → ${outPath}`,
)
console.log(`Cities with 2027 winter dates: ${winterCount}`)