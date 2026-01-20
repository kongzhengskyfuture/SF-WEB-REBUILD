# UI Components

基础 UI 组件库，包含按钮、输入框、卡片等通用组件。

## 使用示例

```tsx
import { Button } from '@/components/ui/Button'

<Button variant="primary" size="md">
  点击我
</Button>
```

## 设计原则

- **桌面优先**：所有组件默认样式针对桌面优化
- **响应式适配**：使用 `max-md:` 等断点向下适配移动端
- **可访问性**：支持键盘导航和屏幕阅读器
- **类型安全**：完整的 TypeScript 类型定义
