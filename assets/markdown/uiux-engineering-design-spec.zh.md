# 通用 UI/UX 与工程协作设计说明规范

作者：李鹏飞  
发布于：2026-12-03  
AI 辅助：Qwen  
关键词：设计交付 · 工程协作 · 版本管理 · 验收标准 · 无障碍  
原文链接：https://lipengfei.top/uiux-engineering-design-spec.html

> 适用场景：UI/UX 设计交付、GitHub 协作、规范驱动开发（SDD / Spec-Driven Development）。
> 核心定位：设计文档不只是"说明书"，而是连接需求与代码的可执行工程蓝图。

## 一、文档元数据与版本控制（Metadata & Versioning）
- **基本信息**：项目名称、文档版本（如 V1.0）、作者、更新日期、当前状态（草稿 / 评审中 / 已确认）。
- **变更日志（Changelog）**：记录每次迭代的具体修改（如新增某业务流程、调整异常处理逻辑），便于开发在 PR（Pull Request）中核对差异。

## 二、背景与需求定义（Context & Requirements）
- **设计背景**：解决什么问题？业务目标是什么（如提升转化率、降低认知负荷）？
- **用户场景（User Stories）**：采用 `As a... I want to... So that...` 结构，明确用户意图。
- **验收标准（Acceptance Criteria）**：采用 `Given-When-Then` 格式，定义功能完成的可测试条件。

## 三、架构与流程设计（Architecture & Flows）
- **信息架构（IA）**：模块划分、页面层级、导航结构（树状图或思维导图）。
- **任务 / 页面流程（Task / Page Flow）**：用户从入口到闭环的路径，包含正常流与异常流（网络失败、权限拒绝、空状态）。

## 四、交互与视觉规范（Interaction & Visual Specs）
- **设计令牌（Design Tokens）**：色彩（主色、语义色）、字体排版、间距（如 4px/8px 栅格）、阴影层级，是实现设计系统一致性的关键。
- **组件清单（Component Inventory）**：列出所需组件及其变体（Variants）和状态（States：Default、Hover、Active、Disabled、Loading、Error）。
- **交互规则**：动效曲线、反馈时长阈值（如加载态不超过 1.2s）、手势操作、键盘可访问性（Tab 顺序、Focus 管理）。

## 五、原型与交付物（Prototypes & Deliverables）
- **线框图 / 视觉稿**：标注关键尺寸、切图资源（SVG / WebP）。
- **无障碍要求（A11y）**：对比度（>= 4.5:1）、屏幕阅读器标签、触控热区大小（>= 48x48dp）。

---

## 行业参考规范（官方跳转链接）
以下为上述各模块所依据的业界公开规范官方站点，可直接跳转查阅：
- Google Material Design（设计令牌、组件状态、无障碍）：https://m3.material.io
- Apple Human Interface Guidelines（iOS / macOS 交互与视觉规范）：https://developer.apple.com/design/human-interface-guidelines/
- GitHub Docs（协作流程、PR / Issue 规范，支撑 SDD 协作）：https://docs.github.com/en

> 说明：本文正文（一至五节）为通用规范条目本身，原文该片段未内嵌需保留的跳转超链接；为便于实践，此处统一补充上述三项业界权威官方链接作为来源指引。

相关阅读：[编辑器—终端协同面板：持续参照机制 交互设计说明](https://lipengfei.top/terminal-reference-design-spec.html)

延伸阅读：[UI/UX 与工程协作设计说明详解：从需求到验收](https://lipengfei.top/uiux-engineering-design-spec-guide.html)
