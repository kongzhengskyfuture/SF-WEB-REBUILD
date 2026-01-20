import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

/**
 * 基础按钮组件
 * 
 * 设计原则：桌面优先
 * - 默认样式针对桌面环境优化
 * - 使用响应式类适配移动端
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'
  
  const variants = {
    primary: 'bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-900',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus-visible:ring-gray-500',
    outline: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 focus-visible:ring-gray-500',
  }
  
  const sizes = {
    sm: 'h-9 px-4 text-sm', // 桌面默认
    md: 'h-11 px-6 text-base', // 桌面默认
    lg: 'h-13 px-8 text-lg', // 桌面默认
  }
  
  // 移动端适配：在小屏幕上减少内边距
  const mobileSizes = {
    sm: 'max-md:h-8 max-md:px-3 max-md:text-xs',
    md: 'max-md:h-10 max-md:px-4 max-md:text-sm',
    lg: 'max-md:h-12 max-md:px-6 max-md:text-base',
  }

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        mobileSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
