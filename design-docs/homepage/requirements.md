## 功能: 日语学习网站主页 (KanJi 日本语)

## 需求描述:

根据原型设计，构建一个简洁、现代且富有动感的日语学习主页。主页应作为用户的仪表盘，提供快速搜索、学习进度统计以及个性化内容推荐。

## 所需组件 (shadcn/ui):

- **card**: 用于统计指标卡片和推荐内容卡片。
- **input**: 用于顶部的搜索框。
- **button**: 用于搜索提交和各个操作按钮（如“继续学习”、“阅读”）。
- **badge**: 用于卡片上的难度标签（N4/N3）和任务类型标签（听力/每日阅读）。
- **separator**: 用于布局中的微小分隔。
- **avatar**:（可选）用于用户头像展示。

## 页面结构:

```
MainContainer (Centered, Max-Width)
├── PageHeader
│   └── Logo (temple_buddhist) + BrandName (KanJi 日本语)
├── SearchSection
│   └── Pill-shaped Input with Search Icon & Forward Button
├── GreetingSection
│   └── User Greeting + "Continue Learning" Action Button
├── StatsGrid (4 columns on md, 2 columns on sm)
│   ├── StatCard (Average Score)
│   ├── StatCard (Favorited Words)
│   ├── StatCard (Example Sentences)
│   └── StatCard (Notes Created)
└── RecommendationSection
    ├── SectionTitle ("为你推荐" with icon)
    └── RecommendationGrid (3 columns on md, 1 column on sm)
        ├── VocabularyCard (Sakura N4)
        ├── MediaCard (Anime Episode with Play Icon)
        └── ReadingCard (Daily Reading N3)
```

## 细节规范:

- **配色**: 遵循 OKLCH 变量定义。主色调偏蓝/靛青，辅助色包含绿色、橙色等用于统计卡片的图标。
- **圆角**: 大胆使用大圆角（2xl/full），使界面看起来更加亲和。
- **动画**:
  - 搜索框在 Focus 时有边框颜色和阴影的变化。
  - 卡片在 Hover 时有轻微的平移（translate-y）和阴影加深效果。
- **图标**: 使用 `lucide-react` 替换原型的 Material Symbols。
