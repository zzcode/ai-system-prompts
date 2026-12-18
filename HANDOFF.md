# KodaTools 运营交接

交接日期为 2026 年 12 月 18 日。原定每周二、周五执行的自动巡检和发布任务已停止。交接不改变网站部署配置，也不转移账号或发布权限。

## 版本与功能

[KodaTools](https://www.kodatools.com/) 使用 Astro 构建，生产分支为 [default](https://github.com/zzcode/ai-system-prompts/tree/default)，由 Vercel 部署。接手前先检查工作区和远端最新提交，保留其他维护者的修改。

交接时已验证的版本为 [1b64d4e](https://github.com/zzcode/ai-system-prompts/commit/1b64d4eec3c1479c7a116b367c34ded74a5f9abf)。该版本通过 217 项测试、生产构建和发布检查，线上转换器脚本与本地构建一致。

| 重点页面 | 接手时可复测的行为 |
| --- | --- |
| [Excel 转 JSON](https://www.kodatools.com/tools/excel-to-json) | 粘贴 CSV 并转换，修改文本后旧结果和导出按钮应立即消失。重新转换后检查前导零、重复表头和多工作表导出。在 320 和 375 像素宽度下检查示例换行。 |
| [材料清单](https://www.kodatools.com/construction/material-planner) | 从混凝土、瓷砖或油漆计算器导入用量，检查相同产品先合并再取整、本地保存和 CSV 导出。 |

## 接手后优先核实

1. **工具使用**。在 GA4 选取发布后的完整时段。Excel 转换器每次非空转换只记录首次成功复制 `excel_json_copied` 或首次请求下载 `excel_json_download_requested`。下载请求不证明文件已保存。内置示例按钮、Do Not Track 和 Global Privacy Control 不触发这两个事件。另行核实真实用户事件是否入库，材料清单单独查看 `material_plan_action`。不要采集文件名、表格内容或用户输入。
2. **搜索表现**。在 Search Console 分别检查两个工具和新市场页面的收录、最近抓取、非品牌展示与点击。比较等长且不重叠的完整时段。查询明细缺失时保留未知，避免将各页展示相加当作全站展示。将开发验收流量与获客分开，AdSense 单独筛选生产域名。
3. **页面发现**。交接版本的[主站点地图](https://www.kodatools.com/sitemap.xml)有 249 个网址，[核心站点地图](https://www.kodatools.com/sitemap-core.xml)有 167 个网址。比较时核对地图版本和读取日期。保留有使用或索引价值的旧页，不重复提交未修改的网址。检查 `/tools/excel-to-json.html` 是否仍以 308 跳转到正式页面，无对应内容的旧地址应返回 404。
4. **英文 AI 选题**。先验证持续需求、自然搜索竞争和竞品未解决的具体问题。现有竞品已能选择多个表格并保留前导零。仅凭这些功能不足以支持新增 AI 表格转 Excel 页面。广告竞价激烈程度不能衡量自然排名难度。

## 本地验证与发布

使用 [Node 24](.nvmrc)。在仓库根目录安装依赖，按需启动关闭广告和统计的本地预览。

```sh
npm ci
PUBLIC_EXTERNAL_SERVICES=off npm run dev
```

正式发布前执行以下命令。完整检查覆盖构建结果、SEO、链接、语言、性能和发布审计。

```sh
npm test
npm run build
npm run check:release
```

取得发布授权后，先核对远端版本，使用快进推送，待 Vercel 完成后复核生产页面、脚本和站点地图。若并行开发改变了代码，先合入并重新验证。

## 相关资料

- [项目说明](README.md)和[增长计划](GROWTH-PLAN.md)保留了历史阶段的记录。当前页面范围和广告配置以对应版本的代码及实际部署为准。
- [转换器回归测试](tests/excel-export.test.mjs)和[发布自查清单](reports/上线自查清单.md)可用于复测。
- 详细运营记录、后台数据和关键词研究由站主在仓库外保管。接手人应向站主申请所需权限，不共享浏览器会话。修改广告研究草稿、付费推广或对外联系需要单独授权。
