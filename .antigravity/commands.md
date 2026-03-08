# Shadcn MCP 指令中文说明文档

本文档详细解释了 `.vscode/commands` 目录中的各个 MCP 工作流程及其使用方法。

---

## 📋 目录

1. [Agent1 - 需求分析代理](#agent1---需求分析代理)
2. [Agent2 - 组件研究代理](#agent2---组件研究代理)
3. [Agent3 - 最终实现代理](#agent3---最终实现代理)
4. [Express Agent - 快速实现代理](#express-agent---快速实现代理)

---

## 🔍 Agent1 - 需求分析代理

### 用途

**分析复杂 UI 需求，将其拆解成所需的 shadcn 组件清单**

### 适用场景

- 从零开始构建一个完整的功能/页面
- 需要规划多个组件的组合使用
- 例如：登录表单、用户资料页、数据展示页等

### 工作流程

#### 步骤 1: 获取可用的组件注册表

```
调用: mcp__shadcn__get_project_registries
作用: 查看项目中配置了哪些组件库（默认shadcn、aceternity等）
```

#### 步骤 2: 拆解用户需求

**将用户需求分解成所需的基础组件**

示例：用户要求 "创建登录表单"

- Form (表单验证)
- Input (邮箱和密码输入框)
- Button (提交按钮)
- Label (字段标签)
- Card (表单容器)
- Alert (错误提示)

#### 步骤 3: 验证组件可用性

```
调用: mcp__shadcn__search_items_in_registries
作用: 确认每个组件都存在于组件库中，记录准确名称
```

#### 步骤 4: 输出需求文档

生成到 `design-docs/[任务名]/requirements.md`

格式示例：

```markdown
## 功能: 登录表单

## 所需组件:

- form (表单验证和提交)
- input (邮箱和密码字段)
- button (提交操作)
- card (表单容器)
- alert (错误显示)

## 组件层级结构:

Card └── Form ├── Label + Input (邮箱) ├── Label + Input (密码) ├── Button (提交) └── Alert (错误)
```

---

## 🔬 Agent2 - 组件研究代理

### 用途

**深入研究所需组件的实现细节和使用示例**

### 适用场景

- 已经有了组件清单（来自 Agent1）
- 需要了解组件的具体用法和最佳实践
- 准备开始实际编码前的技术准备

### 工作流程

#### 步骤 1: 读取需求文档

```
输入: design-docs/[任务名]/requirements.md
```

#### 步骤 2: 研究每个组件

**对于清单中的每个组件，依次执行：**

##### a. 查看组件实现

```
调用: mcp__shadcn__view_items_in_registries
作用:
- 获取完整的组件代码
- 了解文件依赖关系
- 查看所有可用的 props
```

##### b. 获取使用示例

```
调用: mcp__shadcn__get_item_examples_from_registries
作用:
- 搜索组件的演示代码（如 "form-demo"）
- 获取最相关的示例
- 表单类组件：获取验证示例
- 数据类组件：获取加载状态示例
```

#### 步骤 3: 获取安装命令

```
调用: mcp__shadcn__get_add_command_for_items
作用: 一次性生成所有组件的安装命令
```

#### 步骤 4: 输出研究文档

生成到 `design-docs/[任务名]/component-research.md`

格式示例：

````markdown
## 安装命令:

```bash
npx shadcn@latest add form input button card alert label
```
````

### 组件: Form

**实现代码:** [从 view_items 获取的代码]

**最佳示例:** [从 examples 获取的代码 - 特别是 form-with-validation-demo]

**关键属性:** onSubmit, form control

### 组件: Input

**实现代码:** [代码内容]

**最佳示例:** [邮箱/密码输入的示例]

**关键属性:** type, placeholder, required

[... 继续所有组件]

```

---

## 🏗️ Agent3 - 最终实现代理

### 用途
**基于研究成果，编写完整的、可直接使用的组件代码**

### 适用场景
- 已完成需求分析和组件研究
- 准备编写最终的生产代码
- 需要完整的、类型安全的实现

### 工作流程

#### 步骤 1: 读取所有输入文档
```

输入:

- design-docs/[任务名]/requirements.md
- design-docs/[任务名]/component-research.md

```

#### 步骤 2: 构建实现代码

**遵循以下规范：**
- ✅ 使用 component-research.md 中的**精确导入路径**
- ✅ 遵循 requirements.md 中的**组件层级结构**
- ✅ 参考研究阶段的示例代码
- ✅ 添加完整的 **TypeScript 类型**
- ✅ 包含**状态管理**（useState, form hooks）
- ✅ 添加**错误处理**机制

#### 步骤 3: 质量审计
```

调用: mcp**shadcn**get_audit_checklist作用: 验证实现是否遵循最佳实践

````

#### 步骤 4: 输出完整实现

格式示例：
```tsx
// 所有必要的导入
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

// 完整的、可工作的实现
export function LoginForm() {
  // 基于研究的组件的完整实现
  // 类型安全，包含验证
  // 可直接复制使用
}
````

**同时输出设置说明：**

- 需要的安装命令
- 组件应该放在哪里
- 任何额外的设置（providers, configs）

---

## ⚡ Express Agent - 快速实现代理

### 用途

**快速添加单个组件，无需完整的三阶段流程**

### 适用场景

- 只需要添加一个简单的组件
- 不需要复杂的需求分析
- 快速原型开发
- 例如："给页面添加一个日期选择器"

### 工作流程

#### 步骤 1: 验证项目设置

```
调用: mcp__shadcn__get_project_registries
作用: 检查 components.json 是否存在
如果不存在: 提示用户运行 npx shadcn@latest init
```

#### 步骤 2: 识别所需组件

```
用户请求: "添加一个日期选择器"
识别组件: "calendar"
```

#### 步骤 3: 搜索组件

```
调用: mcp__shadcn__search_items_in_registries
参数:
- 查询: [组件名称]
- 注册表: 使用步骤1中的所有可用注册表
```

#### 步骤 4: 查看组件实现

```
调用: mcp__shadcn__view_items_in_registries
作用:
- 获取特定组件的实现代码
- 了解文件结构和导入路径
```

#### 步骤 5: 获取使用示例

```
调用: mcp__shadcn__get_item_examples_from_registries
查询: "[组件名]-demo" 或 "[组件名] example"
作用: 获取最相关的使用示例
```

#### 步骤 6: 获取安装命令

```
调用: mcp__shadcn__get_add_command_for_items
作用: 生成安装命令
```

#### 步骤 7: 输出结果

```bash
# 安装命令
npx shadcn@latest add [组件名]

# 使用示例
[完整的代码示例]

# 注意事项
[任何特殊配置或依赖]
```

---

## 📊 四个代理的对比

| 代理        | 复杂度 | 适用场景 | 输出                  | 耗时 |
| ----------- | ------ | -------- | --------------------- | ---- |
| **Agent1**  | 低     | 需求分析 | requirements.md       | 快   |
| **Agent2**  | 中     | 组件研究 | component-research.md | 中   |
| **Agent3**  | 高     | 最终实现 | 完整代码              | 慢   |
| **Express** | 低     | 快速添加 | 即时代码              | 最快 |

---

## 💡 使用建议

### 选择 Agent1 + Agent2 + Agent3（完整流程）当：

- ✅ 构建全新的复杂功能
- ✅ 需要多个组件协同工作
- ✅ 要求代码质量和可维护性
- ✅ 团队协作，需要文档记录

### 选择 Express Agent（快速流程）当：

- ✅ 只需添加一个简单组件
- ✅ 快速原型开发
- ✅ 个人小项目
- ✅ 时间紧迫

---

## 🚀 实际应用示例

### 示例 1: 使用完整流程构建"用户注册页面"

```bash
# 阶段 1: 需求分析
使用 Agent1 分析需求
→ 生成 design-docs/user-registration/requirements.md

# 阶段 2: 组件研究
使用 Agent2 研究所需组件
→ 生成 design-docs/user-registration/component-research.md

# 阶段 3: 最终实现
使用 Agent3 编写代码
→ 生成完整的 RegistrationForm.tsx
```

### 示例 2: 使用快速流程添加"主题切换按钮"

```bash
# 一步完成
使用 Express Agent
→ 直接获得安装命令和使用代码
```

---

## 📝 注意事项

1. **MCP 服务器需要配置**
   - 确保 `.vscode/mcp.json` 中已配置 shadcn MCP 服务器

2. **components.json 必须存在**
   - 首次使用前运行: `npx shadcn@latest init`

3. **文档路径**
   - Agent1-3 使用固定的 `design-docs/` 目录结构
   - 可根据项目需求调整路径

4. **代理可以组合使用**
   - 不一定要按顺序执行
   - 可以跳过某些步骤（如只用 Agent2 查看组件文档）

---

## 🔗 相关资源

- [shadcn/ui 官方文档](https://ui.shadcn.com)
- [shadcn MCP 服务器文档](https://github.com/modelcontextprotocol/servers)
- 项目配置: `components.json`
- MCP 配置: `.vscode/mcp.json`

---

_最后更新: 2025-12-17_
