# 基础医学概论刷题

本项目基于原有刷题网站代码独立部署，保留原仓库不变。

## 功能
- 单一题库、全题库乱序、错题练习
- 即时判分与整组判分
- 病原微生物、病理学、免疫学、病理生理学题库（共 318 题，每题附解析）
- 支持单选、判断、多选三种题型（多选在即时判分下需点“提交答案”）
- 本地答题记录与错题本

## 部署
GitHub 仓库 Settings → Pages → Deploy from a branch → main → /(root) → Save。

部署完成后访问：https://kai1110qiu.github.io/basic-medical-quiz/

答题记录保存在当前浏览器 localStorage 中。

## 第二套题库页面

`/quiz2/` 是一个与首页功能相同的独立刷题页，题库目前为空，等待导入。

- 题目写在 `quiz2/js/data-quiz2.js` 的 `QUIZ_DATA.banks`，字段格式见该文件内的注释
- 学科按钮、题库标签由数据自动生成，不需要改 HTML
- 两套页面的答题记录分别存储（`anatomy_quiz_state_v2` / `quiz2_state_v1`），互不影响
- 访问地址：https://kai1110qiu.github.io/basic-medical-quiz/quiz2/
