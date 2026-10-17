export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
  image?: string
  video?: string
  videos?: string[]
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const zhSections: WorkSection[] = [
  { id: 'packaging', no: '01', title: '包装设计', tagline: '蜂蜜品牌', items: [
    { name: 'Mapu Kelulut 品牌', slug: 'mapu-kelulut', image: import.meta.env.BASE_URL + 'works/packaging/covers/mapu-kelulut.jpg', link: import.meta.env.BASE_URL + 'works/packaging/mapu-kelulut.pdf' },
  ] },
  { id: 'poster', no: '02', title: '海报宣传页设计', tagline: '餐饮 · 音乐节 · 文旅 · 戏剧', items: [
    { name: '海报设计', slug: 'poster-design', image: import.meta.env.BASE_URL + 'works/poster/covers/poster-design.jpg', link: import.meta.env.BASE_URL + 'works/poster/poster-design.pdf' }, { name: '三折页设计', slug: 'tri-fold-design', image: import.meta.env.BASE_URL + 'works/poster/covers/tri-fold-design.jpg', link: import.meta.env.BASE_URL + 'works/poster/tri-fold-design.pdf' },
  ] },
  { id: 'ip', no: '03', title: 'IP设计', tagline: '餐饮品牌', items: [
    { name: '鹿悠悠IP', meta: '咖啡品牌', slug: 'luyouyou-ip', image: import.meta.env.BASE_URL + 'works/ip/covers/luyouyou.jpg', link: import.meta.env.BASE_URL + 'works/ip/LUYOUYOU.pdf' }, { name: '汪仔IP', meta: '面包品牌', slug: 'wangzai-ip', image: import.meta.env.BASE_URL + 'works/ip/covers/wangzai.jpg', link: import.meta.env.BASE_URL + 'works/ip/WANGZAI.pdf' },
    { name: '柠仔IP', meta: '柠檬品牌', slug: 'ningzai-ip', image: import.meta.env.BASE_URL + 'works/ip/covers/ningzai.jpg', link: import.meta.env.BASE_URL + 'works/ip/NINGZAI.pdf' }, { name: '羊小甜IP', meta: '面包品牌', slug: 'yangxiaotian-ip', image: import.meta.env.BASE_URL + 'works/ip/covers/yangxiaotian.jpg', link: import.meta.env.BASE_URL + 'works/ip/YANGXIAOTIAN.pdf' },
    { name: '贪吃熊IP', meta: '零食品牌', slug: 'tanchixiong-ip', image: import.meta.env.BASE_URL + 'works/ip/covers/tanchixiong.jpg', link: import.meta.env.BASE_URL + 'works/ip/TANCHIXIONG.pdf' },
  ] },
  { id: 'brand', no: '04', title: '品牌设计', tagline: '餐饮品牌 · 环保品牌', items: [
    { name: '奔跑的榴莲', meta: '榴莲品牌 · 落地项目', slug: 'running-durian', image: import.meta.env.BASE_URL + 'works/brand/covers/running-durian.jpg', link: import.meta.env.BASE_URL + 'works/brand/running-durian.pdf' }, { name: '麦团熊', meta: '饭团残影品牌 · 落地项目', slug: 'maituanxiong', image: import.meta.env.BASE_URL + 'works/brand/covers/maituanxiong.png', link: import.meta.env.BASE_URL + 'works/brand/maituanxiong.pdf' }, { name: '灶掌柜品牌提案', meta: '中式餐饮品牌', slug: 'zaozhanggui', image: import.meta.env.BASE_URL + 'works/brand/covers/zaozhanggui.png', link: import.meta.env.BASE_URL + 'works/brand/zaozhanggui.pdf' },
    { name: 'TAPAU REKA品牌提案', meta: '环保公司品牌', slug: 'tapau-reka', image: import.meta.env.BASE_URL + 'works/brand/covers/tapau-reka.jpg', link: import.meta.env.BASE_URL + 'works/brand/tapau-reka.pdf' },
  ] },
  { id: 'illustration', no: '05', title: '绘本制作', tagline: '绘本创作', items: [
    { name: '盛夏一耦', meta: '儿童绘本', slug: 'shengxia-yiyou', image: import.meta.env.BASE_URL + 'works/illustration/covers/shengxia-yiyou.jpg', link: import.meta.env.BASE_URL + 'works/illustration/shengxia-yiyou.pdf' },
  ] },
  { id: 'c4d', no: '06', title: 'C4D建模', tagline: '渲染视频 · 广告电商', items: [
    { name: 'C4D建模作品', slug: 'c4d-modeling', image: import.meta.env.BASE_URL + 'works/c4d/covers/c4d-modeling.jpg', link: import.meta.env.BASE_URL + 'works/c4d/c4d-modeling.pdf' }, { name: '临摹雷蛇渲染视频制作', slug: 'razer-render-video', image: import.meta.env.BASE_URL + 'works/c4d/covers/razer-render-video.png', video: import.meta.env.BASE_URL + 'works/c4d/razer-render-video.mp4' },
  ] },
  { id: 'type', no: '07', title: '字体设计', tagline: '各类行业都有涉及', items: [
    { name: '字体设计', slug: 'type-design', image: import.meta.env.BASE_URL + 'works/logo/covers/logo-design.png', link: import.meta.env.BASE_URL + 'works/type/type-design.pdf' },
  ] },
  { id: 'logo', no: '08', title: '标志设计', tagline: '各类行业都有涉及', items: [
    { name: '标志设计', slug: 'logo-design', image: import.meta.env.BASE_URL + 'works/type/covers/type-design.png', link: import.meta.env.BASE_URL + 'works/logo/logo-design.pdf' },
  ] },
  { id: 'ae', no: '09', title: 'AE特效', tagline: 'MJ动画 · 广告电商', items: [
    { name: 'MJ动画', slug: 'mj-animation', image: import.meta.env.BASE_URL + 'works/ae/covers/mj-animation.png', video: import.meta.env.BASE_URL + 'works/ae/mj-animation.mp4' },
    { name: '特效动画', slug: 'effects-animation', image: import.meta.env.BASE_URL + 'works/ae/covers/effects-animation.png', videos: [import.meta.env.BASE_URL + 'works/ae/effects-animation-1.mp4', import.meta.env.BASE_URL + 'works/ae/effects-animation-2.mp4'] },
  ] },
  { id: 'graduation', no: '10', title: '毕设', tagline: '马来西亚夜市多元美食文化', items: [
    { name: '互动式AR与小册子体验', meta: '探索马来西亚夜市多元美食文化', slug: 'graduation-project', image: import.meta.env.BASE_URL + 'works/graduation/covers/graduation-project.jpg', link: import.meta.env.BASE_URL + 'works/graduation/graduation-project.pdf' },
  ] },
]

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works', closeLabel: '返回', openLabel: '展开作品', hint: '继续下滑',
    awardsLabel: '获奖', visitLabel: '访问作品', detailPlaceholder: '作品内容即将添加',
    phImageLabel: '图片 / 视频', phButtonLabel: '作品链接', countLabel: (n) => `${n} 件作品`,
    sections: zhSections,
  },
  en: {
    title: 'Works', closeLabel: 'Back', openLabel: 'Explore', hint: 'Keep scrolling',
    awardsLabel: 'Awards', visitLabel: 'View project', detailPlaceholder: 'Project details coming soon',
    phImageLabel: 'Image / Video', phButtonLabel: 'Project link', countLabel: (n) => `${n} works`,
    sections: zhSections,
  },
}

export const SECTION_COVERS: Record<string, string> = {
  packaging: import.meta.env.BASE_URL + 'works/sections/01-packaging.jpg',
  poster: import.meta.env.BASE_URL + 'works/sections/02-poster.jpg',
  ip: import.meta.env.BASE_URL + 'works/sections/03-ip.jpg',
  brand: import.meta.env.BASE_URL + 'works/sections/04-brand.jpg',
  illustration: import.meta.env.BASE_URL + 'works/sections/05-illustration.jpg',
  c4d: import.meta.env.BASE_URL + 'works/sections/06-c4d.jpg',
  type: import.meta.env.BASE_URL + 'works/sections/07-type.jpg',
  logo: import.meta.env.BASE_URL + 'works/sections/08-logo.jpg',
  ae: import.meta.env.BASE_URL + 'works/sections/09-ae.jpg',
  graduation: import.meta.env.BASE_URL + 'works/graduation/covers/graduation-project.jpg',
}
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}

