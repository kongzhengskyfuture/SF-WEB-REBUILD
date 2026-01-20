/**
 * 全局类型定义
 * 
 * 此文件包含整个项目中共享的 TypeScript 类型定义。
 * 业务特定类型应该在对应的模块中定义。
 */

// 通用类型
export type Locale = 'ja' | 'en' // 日语优先，支持英文

// 元数据类型
export interface PageMetadata {
  title: string
  description: string
  keywords?: string[]
}

// 导航类型
export interface NavigationItem {
  label: string
  href: string
  children?: NavigationItem[]
}

// 内容类型（为 CMS 集成预留）
export interface ContentItem {
  id: string
  locale: Locale
  [key: string]: unknown
}
