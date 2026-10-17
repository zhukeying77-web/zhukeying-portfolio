import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import { ZooopLogo } from './ZooopLogo'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'xiaohongshu',
    label: '打开小红书账号二维码',
    href: `${import.meta.env.BASE_URL}images/xiaohongshu-profile.jpg`,
  },
]

interface SoftwareTool {
  name: string
  short: string
  color: string
  brand?: 'figma' | 'midjourney' | 'chatgpt'
}
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
  software?: SoftwareTool[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}

const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      { period: 'EDUCATION', place: 'Universiti Sains Malaysia', role: 'New Media Design · Bachelor’s degree', points: ['GPA: 3.5'] },
      { period: 'SKILLS', place: '专业技能', points: ['包装设计 · 海报设计 · IP设计 · 品牌设计', '字体设计 · 标志设计 · 绘本制作', '3D模型制作 · 视频编辑 · 特效制作 · 人工智能创作'] },
      { period: 'DESIGN TOOLS', place: '设计工具', groups: [{ software: [
        { name: 'Adobe Photoshop', short: 'Ps', color: '#31a8ff' },
        { name: 'Adobe Illustrator', short: 'Ai', color: '#ff9a00' },
        { name: 'Adobe Premiere Pro', short: 'Pr', color: '#9999ff' },
        { name: 'Adobe After Effects', short: 'Ae', color: '#9999ff' },
        { name: 'Cinema 4D', short: 'C4D', color: '#65c7ff' },
        { name: 'Figma', short: 'F', color: '#a259ff', brand: 'figma' },
        { name: 'Midjourney', short: 'MJ', color: '#d3d9e4', brand: 'midjourney' },
        { name: 'ChatGPT', short: 'GPT', color: '#74aa9c', brand: 'chatgpt' },
      ] }] },
      { period: 'AWARDS', place: '获奖证书', points: ['G CROSS 全球大学生创意奖 · 铜奖', '第五届 ICAD 国际当代青年美术设计大赛 · 铜奖'] },
      { period: 'SOCIAL', place: '自媒体博主', groups: [{ heading: 'KCSL视觉设计（接稿中）', sub: '小红书号：1088489305', items: ['点击小红书图标查看账号二维码'], links: SOCIAL_LINKS }] },
    ],
  },
  zh: {
    title: 'Résumé',
    entries: [
      { period: '学历', place: '马来西亚理科大学', role: '主修：新媒体设计 · 辅修：导演 · 本科', points: ['绩点：3.5'] },
      { period: '专业技能', place: '专业技能', points: ['包装设计 · 海报设计 · IP设计 · 品牌设计', '字体设计 · 标志设计 · 绘本制作', '3D模型制作 · 视频编辑 · 特效制作', '熟练运用人工智能创作工具'] },
      { period: '设计工具', place: '设计工具', groups: [{ software: [
        { name: 'Adobe Photoshop', short: 'Ps', color: '#31a8ff' },
        { name: 'Adobe Illustrator', short: 'Ai', color: '#ff9a00' },
        { name: 'Adobe Premiere Pro', short: 'Pr', color: '#9999ff' },
        { name: 'Adobe After Effects', short: 'Ae', color: '#9999ff' },
        { name: 'Cinema 4D', short: 'C4D', color: '#65c7ff' },
        { name: 'Figma', short: 'F', color: '#a259ff', brand: 'figma' },
        { name: 'Midjourney', short: 'MJ', color: '#d3d9e4', brand: 'midjourney' },
        { name: 'ChatGPT', short: 'GPT', color: '#74aa9c', brand: 'chatgpt' },
      ] }] },
      { period: '获奖证书', place: '获奖证书', points: ['G CROSS 全球大学生创意奖 · 铜奖', '第五届 ICAD 国际当代青年美术设计大赛 · 铜奖'] },
      { period: '自媒体博主', place: '自媒体博主', groups: [{ heading: 'KCSL视觉设计（接稿中）', sub: '小红书号：1088489305', items: ['点击小红书图标查看账号二维码'], links: SOCIAL_LINKS }] },
    ],
  },
}

const POINT_ORDER = FOCUS_POINTS
const EASE = [0.22, 1, 0.36, 1]
const containerV = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } } }
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function ToolMark({ brand }: { brand: NonNullable<SoftwareTool['brand']> }) {
  if (brand === 'figma') return (
    <svg className="software-brand-figma" viewBox="0 0 24 36" aria-hidden="true">
      <path fill="#f24e1e" d="M6 0h6v12H6a6 6 0 0 1 0-12Z" />
      <path fill="#ff7262" d="M12 0h6a6 6 0 0 1 0 12h-6z" />
      <path fill="#a259ff" d="M6 12h6v12H6a6 6 0 0 1 0-12Z" />
      <circle fill="#1abcfe" cx="18" cy="18" r="6" />
      <path fill="#0acf83" d="M6 24h6v6a6 6 0 1 1-6-6Z" />
    </svg>
  )
  if (brand === 'midjourney') return (
    <svg className="software-brand-midjourney" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M6 28h25l-4 4H10zM10 26 22 5v21zM22 11l11 15H22z" fill="currentColor" />
      <path d="M4 33h29" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
  return (
    <svg className="software-brand-chatgpt" viewBox="0 0 36 36" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 4.6c3.7 0 6.2 2.6 6.2 5.8 0 2.6-1.8 4.3-4.1 5.9L18 18" />
        <path d="M28.1 10.4c3.2 1.8 3.8 5.3 2.2 8.1-1.3 2.2-3.7 2.8-6.5 2.6L21 20.8 18 18" />
        <path d="M28.1 25.6c-1.8 3.2-5.3 3.8-8.1 2.2-2.2-1.3-2.8-3.7-2.6-6.5L18 18" />
        <path d="M18 31.4c-3.7 0-6.2-2.6-6.2-5.8 0-2.6 1.8-4.3 4.1-5.9L18 18" />
        <path d="M7.9 25.6c-3.2-1.8-3.8-5.3-2.2-8.1 1.3-2.2 3.7-2.8 6.5-2.6l2.8.3L18 18" />
        <path d="M7.9 10.4c1.8-3.2 5.3-3.8 8.1-2.2 2.2 1.3 2.8 3.7 2.6 6.5L18 18" />
      </g>
    </svg>
  )
}
function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === 'zooop' ? (
      <a className="zooop-logo-link" href={group.link} target="_blank" rel="noopener noreferrer" aria-label="ZOOOP">
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">{group.heading}</a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      {group.heading && <div className="tl-group-head">
        {group.logoImg && <span className="tl-group-logo"><img src={group.logoImg} alt={group.heading} loading="lazy" /></span>}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>}
      {group.items && <ul className="tl-points">{group.items.map((it, i) => <li key={i}>{it}</li>)}</ul>}
      {group.software && <div className="software-icons" aria-label="设计软件图标">
        {group.software.map((tool) => <div className="software-icon" key={tool.name} title={tool.name} aria-label={tool.name}>
          <span className={tool.brand ? 'software-mark software-mark-' + tool.brand : undefined} style={{ '--software-color': tool.color } as CSSProperties}>{tool.brand ? <ToolMark brand={tool.brand} /> : tool.short}</span>
          <small>{tool.name}</small>
        </div>)}
      </div>}
      {group.links && <div className="tl-logos">
        {group.links.map((l) => {
          const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
          return <a key={l.id} className="tl-logo" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}>
            {Icon && <Icon />}
          </a>
        })}
      </div>}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div className="tl-entry" data-point={POINT_ORDER[index]} variants={containerV} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-12% 0px -12% 0px' }}>
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>{entry.period}</motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && <span className="tl-logo-chip"><img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" /></span>}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && <motion.div className="tl-role" variants={itemV}>{entry.role}</motion.div>}
        {entry.points && <motion.ul className="tl-points" variants={itemV}>{entry.points.map((p, i) => <li key={i}>{p}</li>)}</motion.ul>}
        {entry.groups?.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2 className="resume-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: EASE }}>
        {data.title}
      </motion.h2>
      <div className="timeline">{data.entries.map((e, i) => <Entry key={i} entry={e} index={i} />)}</div>
    </section>
  )
}
