# 爱宝贝AI识字 (LearnHanZi AI)

> 用 TRAE SOLO 从零打造的免费 AI 识字微信小程序

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![微信小程序](https://img.shields.io/badge/平台-微信小程序-brightgreen.svg)](https://developers.weixin.qq.com/miniprogram/dev/framework/)
[![微信云开发](https://img.shields.io/badge/后端-微信云开发-blue.svg)](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)

---

## 项目介绍

**爱宝贝AI识字** 是一款专为 3-8 岁儿童设计的免费识字学习微信小程序。采用科学的"六步识字法"，结合 AI 语音合成技术，让孩子在趣味互动中快乐识字。

本项目完全使用 [Trae](https://www.trae.ai/)（字节跳动推出的 AI IDE）从零开发，展示了 AI 辅助编程的强大能力。

---

## 功能特性

### 核心学习功能
- **六步识字法**：看字形 → 听读音 → 学组词 → 读句子 → 写汉字 → 巩固练习
- **分级字库**：覆盖学前常用汉字，科学分级循序渐进
- **智能复习**：基于艾宾浩斯遗忘曲线的智能复习提醒

### 丰富内容
- **360+ 本绘本**：涵盖童话、科普、生活等多种主题
- **126 首古诗**：经典古诗词，配有逐句朗读和高亮显示
- **多音字专项**：针对性学习多音字，掌握不同读音和用法

### 趣味互动
- **打怪复习**：游戏化复习模式，击败"遗忘怪兽"巩固记忆
- **怪兽收集**：学习成就系统，收集各种可爱怪兽
- **学习报告**：可视化学习进度和识字统计

### 技术亮点
- **AI 语音合成**：集成腾讯云 TTS，支持童声、男声、女声多种音色
- **Canvas 动画**：流畅的手写汉字演示动画
- **逐句高亮**：朗读时同步高亮显示当前句子

---

## 技术栈

| 技术 | 说明 |
|------|------|
| **微信小程序** | 前端框架，原生 WXML + WXSS + JS |
| **微信云开发** | 后端服务，云函数 + 云数据库 + 云存储 |
| **腾讯云 TTS** | 语音合成服务，提供高质量朗读 |
| **Canvas 2D** | 手写汉字动画演示 |

---

## 快速开始

### 前置要求

- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
- 微信小程序账号（申请地址：[微信公众平台](https://mp.weixin.qq.com/)）
- 腾讯云账号（用于 TTS 服务，[免费开通](https://cloud.tencent.com/product/tts)）

### 安装步骤

#### 1. 克隆项目

```bash
git clone https://github.com/yourusername/LearnHanZi-AI.git
cd LearnHanZi-AI
```

#### 2. 配置小程序 AppID

编辑 `project.config.json`，将 `YOUR_APPID_HERE` 替换为你的小程序 AppID：

```json
{
  "appid": "wx1234567890abcdef"
}
```

> 获取 AppID：登录[微信公众平台](https://mp.weixin.qq.com/) → 开发 → 开发设置

#### 3. 创建云开发环境

1. 打开微信开发者工具
2. 点击工具栏"云开发"按钮
3. 创建新的云开发环境（或使用已有环境）
4. 复制环境 ID

编辑 `cloud/config.json`，替换环境 ID：

```json
{
  "env": "your-cloud-env-id"
}
```

#### 4. 配置腾讯云 TTS 密钥

1. 登录[腾讯云控制台](https://console.cloud.tencent.com/)
2. 进入"访问管理" → "API 密钥管理"
3. 创建新的密钥，获取 `SecretId` 和 `SecretKey`
4. 在微信开发者工具中：
   - 右键 `cloud/functions/tts` 文件夹
   - 选择"创建并部署：云端安装依赖"
   - 打开[腾讯云云开发控制台](https://console.cloud.tencent.com/tcb)
   - 进入"云函数" → `tts` → "函数配置" → "环境变量"
   - 添加以下环境变量：
     - `TENCENT_SECRET_ID`: 你的 SecretId
     - `TENCENT_SECRET_KEY`: 你的 SecretKey

> **注意**：SecretKey 只显示一次，请妥善保存！

#### 5. 初始化数据库

在云开发控制台的数据库中创建以下集合：
- `stories` - 绘本数据
- `users` - 用户信息
- `userProgress` - 学习进度
- `usageLogs` - 使用日志
- `appConfig` - 应用配置（可选，用于 TTS 备用配置）

#### 6. 运行项目

1. 在微信开发者工具中点击"编译"
2. 使用微信扫码预览

---

## 目录结构

```
LearnHanZi-AI/
├── cloud/                          # 云函数目录
│   ├── config.json                 # 云环境配置
│   └── functions/                  # 云函数
│       ├── tts/                    # 腾讯云TTS语音合成
│       ├── login/                  # 用户登录
│       ├── getStoryList/           # 获取绘本列表
│       ├── getStoryDetail/         # 获取绘本详情
│       ├── syncUserData/           # 同步用户数据
│       └── ...                     # 其他云函数
├── components/                     # 自定义组件
│   ├── char-card/                  # 汉字卡片组件
│   ├── learn-steps/                # 学习步骤组件
│   ├── page-header/                # 页面头部组件
│   ├── stats-bar/                  # 统计栏组件
│   └── story-card/                 # 绘本卡片组件
├── data/                           # 静态数据
│   ├── chars.js                    # 汉字数据
│   ├── poems.js                    # 古诗数据
│   └── ...                         # 其他数据文件
├── images/                         # 图片资源
│   └── tabbar/                     # 底部导航图标
├── pages/                          # 页面目录
│   ├── home/                       # 首页（识字学习）
│   ├── stories/                    # 绘本馆
│   ├── story-learn/                # 绘本阅读
│   ├── poems/                      # 古诗列表
│   ├── poem-read/                  # 古诗朗读
│   ├── review/                     # 打怪复习
│   ├── polyphone/                  # 多音字学习
│   ├── monster-collection/         # 怪兽收集
│   ├── report/                     # 学习报告
│   ├── profile/                    # 个人中心
│   └── ...                         # 其他页面
├── utils/                          # 工具函数
│   ├── tts.js                      # TTS语音合成
│   ├── audio.js                    # 音频管理
│   ├── cache.js                    # 缓存管理
│   ├── cloud-service.js            # 云服务封装
│   └── ...                         # 其他工具
├── app.js                          # 小程序入口
├── app.json                        # 小程序配置
├── app.wxss                        # 全局样式
├── project.config.json             # 项目配置
└── README.md                       # 项目说明
```

---

## 配置说明

### 腾讯云 TTS 配置

TTS 密钥有两种配置方式：

**方式一：环境变量（推荐）**

在云函数 `tts` 的环境变量中设置：
- `TENCENT_SECRET_ID`
- `TENCENT_SECRET_KEY`

**方式二：数据库配置（备用）**

在云数据库 `appConfig` 集合中创建文档：

```json
{
  "_id": "ttsConfig",
  "secretId": "你的SecretId",
  "secretKey": "你的SecretKey"
}
```

### 自定义配置

可在 `app.js` 中修改全局配置：

```javascript
App({
  globalData: {
    // 每日学习目标（默认认识5个新字）
    dailyGoal: 5,
    // 复习间隔天数（基于艾宾浩斯遗忘曲线）
    reviewIntervals: [1, 2, 4, 7, 15, 30]
  }
})
```

---

## 贡献指南

欢迎提交 Issue 和 Pull Request！

### 提交规范

- 使用中文或英文提交 Issue
- PR 请说明修改内容和测试情况
- 保持代码风格一致

### 开发流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 开源协议

本项目采用 [MIT 协议](LICENSE) 开源。

```
MIT License

Copyright (c) 2025 LearnHanZi AI Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 致谢

- 感谢 [Trae](https://www.trae.ai/) 提供的 AI 编程支持
- 感谢 [腾讯云](https://cloud.tencent.com/) 提供的 TTS 服务
- 感谢 [微信团队](https://developers.weixin.qq.com/) 提供的开发平台

---

## 联系方式

如有问题或建议，欢迎通过以下方式联系：

- 提交 [GitHub Issue](../../issues)
- 发送邮件至：your-email@example.com

---

**用爱陪伴，快乐识字！**
