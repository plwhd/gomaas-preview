# UI/UX 设计中的默认值设计：系统应该替用户做多少决定？

作者：李鹏飞  
发布于：2026-12-28  
AI 辅助：Codex  
关键词：默认值 · 选择架构 · 默认效应 · 混合主动式交互 · Visual Studio Code  
原文链接：https://lipengfei.top/uiux-default-values.html

读书会临时换了场地，从南厅搬到东厅。负责校对的人已经改好周报开头的邀请，想在发出前确认一遍，哪里还写着「南厅」？

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/local-find.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/local-find.png" alt="查找框中是南厅，结果显示 No results，第 3 至 5 行被选中，第 8 和 11 行仍能看见南厅" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1　右上角的 No results 表示没有找到。先别往下读，看看第 8 行和第 11 行。 <a href="assets/article-media/uiux-default-values/local-find.png">查看原尺寸</a></figcaption></figure>

签到处还在南厅门口。上周的读者也在南厅交换了书签。「南厅」明明还出现了两次，查找框为什么说没有？

再看一张图。周报一个字也没改，查找框里仍然是「南厅」。这次只点了一下关闭按钮左边的三横线图标。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/full-find.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/full-find.png" alt="关闭选区内查找后出现 1 of 2，第 8 行和第 11 行的南厅都被标出" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2　右上角显示 1 of 2，即两处匹配中的第一处。第 8 行的签到地点要改，第 11 行记述的是上周的事，应该保留。 <a href="assets/article-media/uiux-default-values/full-find.png">查看原尺寸</a></figcaption></figure>

图 1 里的校对者选中了第 3 至 5 行。为了观察默认设置的影响，我事先把 Microsoft Visual Studio Code（下文简称 VS Code）设成了选中多行时自动在选区内查找。那三行确实没有「南厅」。图 2 关闭了这项范围限制，结果才包括后面两段。**VS Code 初始设置会查找整个文件。**

这两张图有意把全文放在一屏之内。读者一眼就能发现下面还写着南厅。如果签到指引在三十页以后，校对者凭什么知道还要继续找？

设计查找功能，有两个问题很容易被写进同一句需求里。「根据用户选中的内容，自动设置查找条件。」这句话允许系统替人决定要找哪些字，也允许它决定去哪里找。前一个决定可以省去一次输入，后一个决定会改变读者愿意相信什么。

## 一次选中，提供了多少证据

回到还没改过的周报。选中第一段里的「南厅」，打开查找框，暂时不要输入。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/selection.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/selection.png" alt="打开查找前选中第 4 行南厅，编辑器中的另外两处同词也有浅色标记" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3　打开查找之前，第 4 行选中两个字。右下方的 2 selected 是选中的字符数。 <a href="assets/article-media/uiux-default-values/selection.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/all.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/all.png" alt="打开查找后输入框自动带入南厅并选中，结果为 1 of 3" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 4　按下查找快捷键，输入框已有「南厅」，计数变成 1 of 3。刚才选中的两个字，在全文出现了三次。 <a href="assets/article-media/uiux-default-values/all.png">查看原尺寸</a></figcaption></figure>

从图 3 到图 4，用户连续做了两件事，先指出一段具体的文字，再要求查找。把这两个动作连起来看，「拿这段文字去找」是一种相当有用的解释。相反，如果把搜索范围也缩成这两个字，用户几乎注定只能找回自己刚才选中的那一处。

现在把选区扩大到一整段。校对者可能只想在邀请里检查旧地点，也可能准备把这段话复制到别处，临时想起还要核对全文。两种意图留下的界面痕迹可以完全相同。在这里，选区的长度能提供线索，无法替用户作证。

我用两份内容相同的周报重复了一次操作。两份都已经把第一处改成东厅，都选中第 3 至 5 行，再打开查找并输入「南厅」。只改变一项设置。沿用初始设置时找到两处，改成选中多行就自动限制范围时找到零处。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/seed.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/seed.png" alt="VS Code 设置中的 Seed Search String From Selection，默认值为 always" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 5　第一项设置控制「搜索词从哪里来」。Seed Search String From Selection 的默认值为 always。图 4 展示的是选中一个短词的情形。 <a href="assets/article-media/uiux-default-values/seed.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/options.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/options.png" alt="Auto Find In Selection 的下拉列表展开，默认值为 never，另有 always 和 multiline" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 6　第二项设置控制「何时自动限制查找范围」。never 表示不自动限制，always 表示有选区时自动限制，multiline 表示选中多行才自动限制。 <a href="assets/article-media/uiux-default-values/options.png">查看原尺寸</a></figcaption></figure>

[搜索词的来源](https://code.visualstudio.com/docs/editing/codebasics#_seed-search-string-from-selection)和[选区内查找](https://code.visualstudio.com/docs/editing/codebasics#_find-in-selection)可以分别设置。图 5 的 always 和图 6 的 never 放在一起，恰好构成一种很克制的分工。用户给出了词，系统可以先把词带过去。至于哪些文字应该被排除在检查之外，初始设置把决定留给了用户。

这里还有一个细节。图 4 里的搜索词已经被选中。假如用户真正想找的是「签到」，直接输入就能替换原来的词。若同样预填了「南厅」，却把光标停在末尾，接着打字就会得到「南厅签到」。两份设计稿上的默认值完全相同，连续操作的成本却不一样。

**设计默认值时，可以给它补画一帧。假设预填错了，用户接下来最自然的一个动作，会纠正错误，还是把错误一起带下去？**

## 没有改过默认值，能说明用户喜欢它吗

在[《控件选择》](https://lipengfei.top/uiux-control-selection.html)里，我们讨论过开关、按钮和单选项如何表达不同的决定。即使控件已经选对，让其中哪一项先处于选中状态，仍会影响最终的选择。

设想一个团队在设计校对工具。首次使用时，可以预选「检查全文」，也可以预选「仅检查当前段落」。如果用户直接按下「开始检查」，预选项就成为这次操作实际采用的值。要找出一个界面里的默认值，可以先问一句。**如果用户不改任何选项，直接继续，系统会采用哪个值？**

把默认值放进一次完整决定里看，还能区分几个容易混用的概念。

| 界面表现 | 值的来源 | 执行结果 |
| --- | --- | --- |
| 第一次打开就选中「全文」 | 产品预设 | 检查全文 |
| 选中「南厅」后，查找框已有这个词 | 当前操作提供的线索 | 用「南厅」查找 |
| 再次打开时沿用上次的「当前段落」 | 历史选择 | 在当前段落内检查 |
| 旁边写着「交稿前建议检查全文」，仍选中「当前段落」 | 系统给出建议 | 仍按当前段落执行 |

最后一行最值得在评审时核对。把一条建议直接设为选中项，会改变那些没有专门停下来读它的人的结果。这属于**选择架构**的设计。选项有没有预选、哪一项占先、改选需要多少动作，都是设计师安排的决策条件。

Jachimowicz 等人汇总了 [58 项有关默认效应的研究](https://www.cambridge.org/core/journals/behavioural-public-policy/article/when-and-why-defaults-influence-decisions/67AF6972CFB52698A60B6BD94B70C2C0)。总体上，预选会提高相应选项被采用的可能，研究之间的差异也相当大。尤其值得设计师留意的是两种理解。人可能把预选项看成设置者给出的建议，也可能把它当作自己已经拥有的状态。

把两种解释放进校对工具，听起来分别像「软件既然选了这一项，大概这样检查就够了」和「我一直用这套设置，改动以后可能影响原来的工作」。后一种与**现状偏差**有关，即一项选择因为已经处在现有位置，获得了额外的吸引力。实际工作里，保留现状也可能有充分理由，例如切换后确实需要重做一轮检查。

所以，同一个「从未改过」的记录，背后可能是接受建议、担心损失、没看见入口，也可能是每次都恰好合用。单看设置修改率，分不出这几种原因。

如果我在做这款工具的研究，会先让校对员完成任务，在他决定交稿的那一刻问「你刚才检查了哪几段」。等他回答后，再请他指出依据。假如系统实际只查了开头，他却说全文都检查过，那么一次看似顺利的默认值沿用，已经暴露出理解偏差。

## 系统可以主动到哪一步

图 2 找到了两处「南厅」。既然临时改了场地，能否再向前走一步，默认把所有「南厅」替换成「东厅」？

假设软件能够准确识别每一次文字匹配。第 8 行指向这周的安排，第 11 行在记述上周。两处旧地名的字形、颜色、字号完全相同，修改的依据却来自它们各自讲述的时间。找到这两个字的把握再高，也不能直接拿来估计两处都该改的把握。

Eric Horvitz 在[混合主动式用户界面的研究](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/chi99horvitz.pdf)中，讨论了系统何时主动介入、怎样估计用户目标的不确定性，以及如何降低猜错的代价。「混合主动」可以理解为人和系统都能发起一部分工作，主动权随着任务进展而交接。

以这份周报为例，设计师可以把系统的主动程度分成几个具体动作，逐个判断。

| 系统动作 | 判断依据 | 怎样发现误判 |
| --- | --- | --- |
| 带入搜索词 | 刚选中「南厅」并发起查找 | 看输入框，直接改写 |
| 把查找限制在邀请内 | 刚选中了邀请这几行 | 要注意范围标记，或碰巧看到漏掉的文字 |
| 列出所有匹配及相邻句子 | 可以核对文字是否相同 | 逐句判断哪一处需要改 |
| 直接替换所有匹配 | 还得知道每处文字对应哪次活动 | 需要重新阅读，才能发现上周的事实被改写 |

这四个动作里，我最愿意让系统多做的是第三项。假设结果列表只展示「南厅」前后各五个字，第 8 行显示「签到处设在南厅门口。」，第 11 行显示「…十位读者在南厅交换了书签…」。两段文字看起来都很通顺，真正能帮助人决定要不要改的「上周」却被截掉了。

如果把所属小标题一起带进结果，「到场指引」与「上期回顾」就能提供不同的时间背景。对这种有明确栏目结构的周报，我会优先拿这两种结果样式做对照，看校对员能否保留历史记录，是否还要反复跳回原文找时间线索。

这也给[认知负荷理论](https://education.nsw.gov.au/about-us/education-data-and-research/cese/publications/posters/cognitive-load-theory)一个具体的用法。人的工作记忆能同时处理的信息有限。若在第一处读到「本周」，又要记住它，跳过几段去判断第二处，界面就把一部分比较工作留给了记忆。多展示一行小标题，可能让人少记一件事。这里需要检验的是能否更准确地区分两次活动，单纯数屏幕上的字数很难作出判断。

## 用户只是看一眼，还是打算留下来改

找到旧地名之前，校对员先得打开场地变更通知，弄清楚哪些地方需要改。这里也有一个默认决定。每看一份材料，要不要为它留一个标签页？

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/note.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/note.png" alt="左侧场地变更文件被选中，顶部只有场地变更一个斜体标签，正文写明邀请和签到指引均需更新" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 7　单击「场地变更」，顶部只有一个斜体文件名。通知交代了三件事，换到东厅、同步更新指引、保留上期回顾。 <a href="assets/article-media/uiux-default-values/note.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/report.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/report.png" alt="单击读书会周报后原来的位置显示周报，顶部仍只有一个标签" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 8　接着单击「读书会周报」。同一位置换成了周报的文件名，标签数量仍然是一个。 <a href="assets/article-media/uiux-default-values/report.png">查看原尺寸</a></figcaption></figure>

现在把周报里的第一处「南厅」改为「东厅」，然后像图 7 一样，再单击左侧的「场地变更」。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/retained.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/retained.png" alt="编辑过周报再单击场地变更，顶部同时有周报和场地变更两个标签，周报右侧带圆点" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 9　这次顶部有两个标签。周报留在左边，场地变更在右边。周报名称旁还有一个小圆点。 <a href="assets/article-media/uiux-default-values/retained.png">查看原尺寸</a></figcaption></figure>

从图 7 到图 8，系统把单击当作一次临时查看。从图 8 到图 9，中间多了一次编辑，周报就有了自己的位置。VS Code 的[预览模式](https://code.visualstudio.com/docs/editing/getting-started/userinterface#_preview-mode)也允许直接双击文件，为它保留独立标签。

假设文件夹里有二十份按日期命名的通知。校对员要逐份打开，直到找到写有「场地变更」的一份。他每次单击都想看见内容，最后只需要留下一份。对这种搜索过程，复用标签替人省掉的是任务结束后的清理工作。

可读书会的任务还有后半段。找对通知以后，校对员要来回看它和周报。这时反复单击两个文件，标签会在同一位置替换。读者刚看到的「保留上期回顾」消失了，接下来要么靠记忆，要么再去打开通知。

同一个人、同一个文件夹，几秒之间就从查找材料转入对照材料。把参加测试的人分成「喜欢单标签」和「喜欢多标签」两类，很容易错过这个变化。更有帮助的观察是，**一个人从什么时候开始回头找刚才看过的文件？**

如果他打开十份文档，每份只看一次，预览可能工作得很好。若他已经在两份文档间往返三次，还在反复从文件列表打开它们，就值得去问他是否知道双击可以保留标签。有人知道，却偶尔才需要对照。有些人则以为产品一次只能开一份。两种表现相同，适合改动的地方却不同。

对后者，我会先验证一个小改动，在预览标签的菜单里把「保留此标签」和双击方法写清楚，观察下一次校对能否独立完成。若大量工作从第一步就需要并排对照，才有理由测试默认保留标签。后一个方案也要走完寻找材料的阶段，看看最后留下多少无用标签。只测对照的那一分钟，几乎一定会低估前一个阶段付出的代价。

## 留下了标签，改动也保存了吗

图 9 的圆点揭示了另一个容易混淆的决定。软件保留了编辑位置，改过的文字有没有写进原文件？

为了单独检查这件事，我把第一处「南厅」改成「东厅」，停下输入，分别在两套保存设置下读取磁盘上的文件。两次都没有按保存快捷键。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/manual.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/manual.png" alt="手动保存配置下正文显示东厅，周报标签旁有深色圆点，左侧文件图标有数字 1" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 10　默认的手动保存。正文已显示「东厅」，标签右侧出现圆点。停顿两秒后，磁盘上这一行仍写着「南厅」。 <a href="assets/article-media/uiux-default-values/manual.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-default-values/automatic.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-default-values/automatic.png" alt="延迟保存配置下正文仍显示东厅，标签旁的圆点消失，恢复关闭图标" width="800" height="506" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 11　开启延迟一秒自动保存。停顿超过一秒后，标签右侧恢复关闭图标，磁盘上这一行已经写成「东厅」。 <a href="assets/article-media/uiux-default-values/automatic.png">查看原尺寸</a></figcaption></figure>

图 10 里有一处变化很显眼，正文中的场地更新了。另一处变化小得多，标签上多了一个圆点。校对员下一步如果把磁盘上的周报作为附件发送，收件人拿到哪个版本，取决于那处更小的变化。界面上最容易看见的证据，恰好不足以回答他现在最关心的问题。

[VS Code 的保存说明](https://code.visualstudio.com/docs/editing/codebasics#_save-auto-save)区分了写入文件、未保存标记和用于异常恢复的备份。编辑器有机会恢复一段未保存的文字，与另一款软件此刻能不能读到同样的文字，是两个需要分别检验的结果。

这是否意味着自动保存更合适？先看团队拿哪个文件做什么。

如果每人手里有一份私人工作稿，校对完成后再导出交付件，及时保存能减少忘记保存的机会。导出仍然是另一个动作，用户可以在导出之前逐条检查。假如系统把最后一次落盘的内容直接送往公共显示屏，图 11 的结果就不同了。开头已经改到东厅，签到处还写着南厅，一次短暂停顿就可能让观众看到一份前后矛盾的通知。

后一种是假设的业务流程。面对这种需求，我会先和研发画出「编辑中的内容」「已保存的草稿」「对外可见的版本」三者之间的关系。若草稿和对外版本可以分开，自动保存草稿与手动确认发布就能同时成立。即使两者暂时必须共用同一份文件，也要让人知道按下保存会同时影响谁，并在生效前看见完整内容。

一个小圆点足以帮助熟悉编辑器的人找到未保存文件。若用户接下来的决定是把哪个版本交给别人，就要把版本信息放到选择附件或提交的位置。提示贴近决定发生的地方，用户才有机会用上它。

## 上一次选择，应该有效到什么时候

回到开头。校对员在邀请段落里连续查了三次，第一次查地点，第二次查时间，第三次查要带的书。把选区一直保留下来很方便。接下来他说「全文再查一遍旧地点」，键盘上输入的仍然是「南厅」。

如果系统只记录频率，它会得到一条颇有说服力的记录，最近三次都只查了邀请段落。可三次查找属于同一轮局部校对。拿它们去预测交稿检查，相当于把一次任务中的重复操作当成了三次独立的偏好表达。

这也是我会区分「继续做刚才的事」与「以后都照这样做」的原因。前者关心工作进度，后者需要对未来情境有相当把握。可以用几个边界来判断应该把一条记录留多久。

- **换搜索词。** 选区仍清楚可见，用户留在同一轮局部查找里，可以保留范围。同时持续显示「仅在邀请段落内查找」，便于中途接手的人判断。
- **换文件。** 旧选区的起止行在新文件里已经失去原意。可以沿用「南厅」这个词，重新确定范围。若用户明确设置过「选中多行时只查所选内容」，应按新文件中的实际选择重新判断。
- **换项目。** 读书会希望按栏目校对，另一份刊物可能习惯全文检查。适用于某份刊物的约定，不宜在用户不知情时变成所有项目的个人习惯。

前两条是对校对工具的设计建议。第三条可以借鉴 VS Code 的[用户设置与工作区设置](https://code.visualstudio.com/docs/configure/settings#_workspace-settings)。工作区可以简单理解为当前打开的项目。对一个同时支持两种范围的普通设置，在没有更具体规则介入时，项目配置可以覆盖个人配置。

例如，个人偏好使用 16 号字，当前项目单独设为 18。用户在项目里点「重置」，他要回到 16，还是回到软件出厂时的字号？如果这个动作删除的是项目里的特殊值，下一层的个人值就会重新生效。即便操作完全正确，用户也可能以为重置失败，因为他理解的「默认」指向另一层。

这时我会把菜单里的「恢复默认」改写为「移除项目设置，使用个人字号 16」。如果下层值会变化，界面应读取当前实际值。无法可靠取得字号时，也可以只写「改为跟随个人设置」。这句文案同时说明了今天会发生什么，以及将来个人字号变化时，这个项目要不要跟着变。

同样的判断可以用在订单后台。记住「按更新时间排序」，仍能看到所有订单。记住「只看分配给我的订单」，其他人的订单会从列表里消失。后者对个人处理工作很方便，对临时代班却可能造成遗漏。若决定保留它，我会让筛选条件出现在列表标题附近，即使结果为空，也保留切回全部订单的入口。历史记忆带走的信息越多，越需要让用户知道当前视野缺了哪一块。

## 怎样在评审时决定一个默认值

假设需求只有一句「系统根据用户习惯自动缩小查找范围」。我会先拿两份任务相反的周报走一遍，再填下面这张表。表里记录的是本例的设计判断，团队拿到实际数据后可以逐项改写。

| 评审问题 | 本例依据 | 设计决定 |
| --- | --- | --- |
| 用户明确表达了什么 | 选中一个短词，紧接着打开查找 | 带入这个词，允许直接覆盖 |
| 频繁发生的是哪种任务 | 一次局部校对可能连续查很多词 | 分别统计局部校对和交稿检查，按任务计算 |
| 猜错会漏掉什么 | 只查邀请段，签到地址会漏改 | 交稿检查从全文开始 |
| 用户能从哪里发现差错 | 第 8 行可能远在屏幕之外 | 在结果附近写明范围，零结果时也保留 |
| 改变决定需要重做什么 | 用户已经输入正确的搜索词 | 扩大范围时沿用原词，直接更新数量 |
| 到哪里应该停止沿用 | 换文件后，旧选区失去含义 | 区分一次选择和明确设置的长期规则 |
| 用什么结果验证 | 签到地址须更新，上周的记录须保留 | 同时检查漏改、误改和范围判断 |

这里最难定的是第三行。系统怎么知道用户现在已经到了「交稿检查」？若产品里有独立的交稿检查入口，可以直接规定检查范围。若界面只有一个通用查找框，系统只能看到选中了三行、输入了两个字，设计师就不能把自己掌握的剧本当作软件掌握的信息。我的选择会是保留全文查找作为初始行为，把局部范围交给显式选择，同时允许有稳定需求的人修改偏好。

要验证这个决定，可以用图 6 的设置做对照。随机分成两组，一组默认查全文，另一组选中多行就自动限制范围。两组都拿到两份长度接近、地点各异的周报，签到指引放在首屏以外。让参与者先选中邀请段落准备复制，再给出校对任务。一次只核对邀请，另一次核对所有与本周有关的地点。每组各有一半人先做全文任务，周报与任务的配对也轮换。全程不提示切换范围。

先让参与者指出他认为自己查过的段落，再和实际查找范围核对。对全文任务，分别记录漏改签到地址和误改上周记录的人数。对主动发现范围不对的人，观察他们能否在不重输搜索词的情况下恢复。最后才比较耗时。一次零结果可以让人很快结束检查，漏掉的签到地址却要等读者走错门才会暴露。

如果只给评审留一道题，我会保留图 1，把第 8 行及其后面的内容移出视野，再请同事读出查找结果。试想，一位同事说「邀请里没有南厅」，另一位说「这份周报里没有南厅」。两句话只差一个范围，下一步却可能分别是继续检查和直接交稿。

我的修改建议是把图 1 的结果写成 **「所选 3 行内未找到『南厅』」**，旁边提供「查找全文」。即使签到指引远在三十页以后，校对员也能从这一行字知道，那部分还没查过。

---

*图 1 至 11 均截自 macOS 上的 Microsoft Visual Studio Code 1.151.1。周报与场地通知为演示文本。图 1 开启了多行选区自动限定范围，图 11 开启了延迟自动保存。Microsoft Visual Studio Code. Used with permission from Microsoft.*
