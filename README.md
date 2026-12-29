# TOPIK 韩语备考本 · Korean Study Assistant

**[先做 3 题](https://xiaohutian8.github.io/TOPIK-Study-Assistant/try/)**　·　[打开完整备考本](https://xiaohutian8.github.io/TOPIK-Study-Assistant/)　·　[下载离线版](https://xiaohutian8.github.io/TOPIK-Study-Assistant/try/download.html)

周六想和朋友一起出发，哪一班火车还有两个人的位置？读完车票下面的小字再选。接下来听一段男女对话，最后用两个词补全句子。每题答完都能看完整中文翻译和解析。

[![点击做题。周六有四班火车，哪一班还能买到两张票？](try/preview.png)](https://xiaohutian8.github.io/TOPIK-Study-Assistant/try/)

[Try a reading, listening and vocabulary quiz](https://xiaohutian8.github.io/TOPIK-Study-Assistant/try/) in Korean with Chinese explanations. No sign-in. The full workbook includes 44 beginner sets and runs offline as a single HTML file.

## 每天背的 20 个词，今天就用上

先用闪卡记当天的词，再做 6 道独立语境题。10 道双空题的正确答案会用齐这组 20 个词。答题中断后，回到当天点「继续未答题」就能找到下一题。

如果想留着以后复习，可以点仓库右上角的 **Star**。分享给同学时，复制[三题小测](https://xiaohutian8.github.io/TOPIK-Study-Assistant/try/)的链接即可，链接里没有你的成绩。

## 学习内容

| 模块 | 内容 |
| --- | --- |
| 初级词表 | 44 组，每组 20 个必背项，含复习与搭配。另有 3～5 个辅助词，不计入本组默写 |
| 每日练习 | 每组 30 题，包含小测、双空、听力、实用文、长文和语法。共用一篇材料的题目答完后显示完整译文 |
| 今日复习 | 在词表或错词本点「加入复习」。翻卡自测，记住的词逐渐拉长复习间隔，没记住的词本轮再练一次，明天继续 |
| 每周复习 | 每套 12 道单词抽测、8 道双空抽测、35 道听力和阅读周测题，共 7 套 |
| 中级与冲刺 | 词汇、语法、写作模板、复习计划和计时练习 |
| 错题与默写 | 重做错题、查译文、回到原题，或单独默写错词。连续两次默对的词会自动移出错词本 |

## 按自己的进度复习

课程按周和组排列，可以从任意一组开始。课表没有固定的开课日期或考试倒计时，导入旧备份也不会带回旧课表日期。

1. 打开词表，点「加入复习」。也可以先筛选视频里出现的词，再只加入这些词。已安排的词保留原来的进度。
2. 先回忆释义，点开卡片看中文。点「记住了」后，复习间隔依次变为 1、3、7、14、30 天。点「没记住」会重置间隔。
3. 下次点页顶的「今日复习」就能接着练。逾期的词也会出现。可以撤销上一步，或单独把词移出复习。练习成绩、错词收藏和复习安排各自保存。

## 在手机上使用

- 用系统浏览器打开网页版，可以将网页添加到主屏幕。首次加载约 37 MB。要离线使用，可以[下载完整的 HTML 文件](https://xiaohutian8.github.io/TOPIK-Study-Assistant/try/download.html)，再用浏览器打开。
- 初级词表、闪卡变形和听力均内置韩语合成语音。对话区分男声和女声。可暂停、慢听，展开原文后，点某一行即可单独重听。其他短文和例句朗读可能需要设备自带的韩语语音。
- 搜索框支持原形、已收录的变形和中文释义。例如，输入 `빌렸어요` 可以找到 `빌리다`，再点「去词表」跳到词表。
- 如果旧题已经作答，会保留相应的作答记录。旧小测可以切换到新版。实用文或周测要更换已作答的材料，可以先导出备份，再点该模块的「清空重做」。

## 记录和隐私

- 三题小测只在当前页面内存中计分，刷新后清空。完整备考本的进度仅保存在当前浏览器中。网页版不接入统计服务，不会把学习记录传到仓库，也不向在线语音服务发送文本。
- 同一浏览器配置可能共用进度。共用设备请使用独立的浏览器配置，清除网站数据前请导出备份。网页版和下载的文件各自保存记录。
- 换设备时，在「设置/备份」导出包含复习安排的 JSON，私下传到另一台设备后再导入。核对确认框里的记录数，确认后才会替换当前进度。备份含个人记录，请勿提交到仓库或附在公开 Issue 里。
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) 会为安全目的记录访问者 IP。主动点击课程或考试链接会打开第三方网站。

应用使用 HTML、CSS 和原生 JavaScript，无需安装依赖。课程链接指向 YouTube「韩国语+TOPIK」的公开内容。练习为非官方学习材料，考试信息请以 [TOPIK 官网](https://www.topik.go.kr/) 为准。

## 本地检查

如需验证离线启动、空白进度、闪卡复习和跨天恢复，可在独立的 Python 环境运行以下命令。检查使用临时浏览器配置和模拟时钟。

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/study_smoke.py
```
