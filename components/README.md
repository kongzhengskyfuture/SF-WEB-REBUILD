# Components

此目录包含所有可复用的 React 组件。

## 目录结构

- `ui/` - 基础 UI 组件（按钮、输入框、卡片等）
- `layout/` - 布局组件（Header、Footer、Navigation 等）
- `sections/` - 页面区块组件（Hero、Features、Contact 等）
- `forms/` - 表单相关组件

## 设计原则

1. **桌面优先**：组件默认样式针对桌面设计，使用 `max-md:` 或 `sm:` 等断点适配移动端
2. **可复用性**：组件应该是通用的、可配置的
3. **可维护性**：清晰的 Props 接口和 TypeScript 类型定义
4. **可访问性**：遵循 WCAG 指南
5. **性能**：优化渲染和资源加载

## AI 生成 UI 规范化

所有通过 AI 工具（如 Stitch）生成的 UI 必须：
- 重构为清晰的组件结构
- 提取可复用的样式和逻辑
- 添加适当的 TypeScript 类型
- 确保符合项目设计系统
