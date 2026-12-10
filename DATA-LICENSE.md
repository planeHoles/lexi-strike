# 数据来源与许可

代码以 [MIT](LICENSE) 授权。**题库与例句数据来自下面三个来源，各自的许可独立于代码许可**，分发本仓库（含构建产物 `client.js`）时请保留本文件。

## 1. ECDICT — 词条、音标、中文释义、词频、词形

- 项目：https://github.com/skywind3000/ECDICT
- 许可：**MIT**
- 用途：`src/19-words.js`（词条、IPA、词性、中文释义、COCA/BNC 词频排名）、`src/19c-forms.js`（词形变化）、`src/19d-defs.js`（无例句时的英文释义）
- 处理：按考试标签（ielts / toefl / gre / cet6 / cet4 / ky）筛选，剔除中考/高考基础词，按 COCA 词频升序（高频在前）取前 10,000 条；释义取每个词最完整的一行、去掉领域标注与括号补充、截断到 3 个义项。

## 2. TOEIC Service List (TSL) — 托业词表

- 项目：https://www.newgeneralservicelist.com （TOEIC Service List，NGSL 项目）
- 本项目取用的镜像：https://github.com/TKomi/FlashCard-Data （`tsl/TOEIC_Service_List.csv`）
- 许可：**CC BY-SA 4.0**
- 用途：标记 `toec` 词表成员（共 1,229 个词），这些词的托业归属信息属于该许可的衍生内容

## 3. Tatoeba — 例句

- 项目：https://tatoeba.org
- 取用镜像：https://www.manythings.org/anki/ （`cmn-eng.zip`，英中句对，约 2.9 万对）
- 许可：**CC BY 2.0 (France)**
- 用途：`src/19b-examples.js`，为 3,579 个词各挑一句英文例句与对应中文翻译（优先短句、简单句）

## 使用建议

- 个人学习/自用：直接使用即可。
- 再分发或商用：请保留上面的署名与许可说明；TSL 部分若被单独提取分发，需遵循 CC BY-SA 4.0 的相同方式共享要求。
- 题库为自动筛选结果，未逐条人工校对，释义取的是词典常用义项，个别多义词可能不是考试中最常见的义项 —— 发现错误欢迎提 issue。
