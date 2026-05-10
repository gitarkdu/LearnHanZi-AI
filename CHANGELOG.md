# 爱宝贝 AI识字 V0.93 更新日志

## 更新内容

### 云函数更新
- **getStoryDetail**: 版本升级至V0.93
  - 修复返回字段名：`imageUrl`（与前端统一）
  - 优化封面图和插图URL生成逻辑
- **getStoryList**: 版本升级至V0.93
- **importStories**: 版本升级至V0.93
  - 支持 `imageFileId` 和 `coverFileId` 字段

### 前端修复
- **story-learn**: 修复插图显示问题
  - 修复字段名不一致：`illustration` → `imageUrl`
  - 确保与云函数 `getStoryDetail` 返回的数据结构一致

### 数据结构
- 绘本数据新增字段：
  - `coverFileId`: 封面图云存储路径
  - `pages[].imageFileId`: 每页插图云存储路径
- 图片统一为 JPG 格式
- 目录结构：`images/{level}/{storyId}/p{pageNum}.jpg`

### 内容更新
- L0 认物级：50本（新增）
- L1 生活级：80本（内容优化）
- L2 探索级：80本（内容优化）
- L3 故事级：100本（内容优化）
- 共计310本绘本，1823张插图
