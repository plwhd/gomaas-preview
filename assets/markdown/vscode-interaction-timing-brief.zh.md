# Visual Studio Code 的交互时序设计：当系统无法立即响应，如何保证用户体验的连续性

作者：李鹏飞  
发布于：2026-12-21  
AI 辅助：Codex  
关键词：Visual Studio Code · 交互时序 · 异步交互 · 等待反馈 · 任务恢复 · 体验评估  
原文链接：https://lipengfei.top/vscode-interaction-timing-brief.html

**学习版** · [阅读深度版](vscode-interaction-timing.html)

「把演出页面上所有的 19:00 改成 19:30。」

助手开始修改。你忽然想起，推迟半小时的是开演时间，观众仍然可以七点入场。你赶紧补了一句「等等，入场时间别动」。

这时，你希望助手什么时候听你的？

如果它先把整页改完，再读第二句话，就得回头修一次。如果它正在保存入场说明，即使下一秒就停手，也可能已经把错误的时间写进去了。你看见输入框清空、新消息出现在对话里，心里松了一口气。可这两个变化究竟能证明什么？

这就是交互时序设计关心的事。**用户已经改变主意，系统可能还在执行上一个决定。界面要让人看得出两者差在哪里，也让人有机会把差距补上。**

演出改期是本文的练习情境。下面的图来自 Visual Studio Code 官方资料。你不需要会写代码，只要想象自己在和一位已经动手的同事配合。

## 一、同一个发送按钮，可以约定三种时间

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-interaction-timing/send-dropdown.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-interaction-timing/send-dropdown.png" alt="VS Code 的发送菜单列出停止后发送、加入队列和用新消息引导三项操作" width="615" height="244" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1　先遮住菜单右边的快捷键，只看三个动词。来源 <a href="https://code.visualstudio.com/updates/v1_109">Microsoft · VS Code 1.109 发布说明</a>。 <a href="assets/article-media/vscode-interaction-timing/send-dropdown.png">查看原尺寸</a></figcaption></figure>

假如你补充的是「改完再帮我列一份变更清单」，等第一件事结束很合理。菜单里的 Add to Queue 会让新消息排队，等当前回复结束后再发。你可以提前把下一件事交代好，省得一直记着。

换成「入场时间别动」，你大概不想等整轮结束。Steer with Message 会要求当前请求在手头这次工具执行结束后让出位置，再处理新消息。工具可以理解为助手用来读文件、写文件或运行检查的手段。这里最值得注意的是，**一次工具操作可能修改好几处文字**。你发出纠正和助手能转向的时刻之间，仍然可能有改动发生。

还有一种情况，你发现发错了整份演出资料，想中止当前请求，立即交代另一项工作。Stop and Send 会取消当前请求并发送新消息。至于刚刚写进文件的文字有没有恢复，需要另行核实。

所以，判断入口该怎么设计，可以先给同一按钮换三句日常用语。「做完再说」「这一步结束就换方向」「现在停，听新要求」。如果这三句在你的产品里会造成不同后果，就要想清楚用户如何选择、怎样知道自己的选择何时生效。

## 二、消息发出后，为什么还需要让用户看见它

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-interaction-timing/pending-messages.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-interaction-timing/pending-messages.png" alt="两条待处理消息在输入区上方，悬浮操作和文件改动摘要同时可见" width="759" height="450" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2　上面能看到两条消息，下面能看到一份文件已有修改。来源 <a href="https://code.visualstudio.com/docs/chat/chat-overview">Microsoft · VS Code 待处理消息</a>。 <a href="assets/article-media/vscode-interaction-timing/pending-messages.png">查看原尺寸</a></figcaption></figure>

图里的两句话分别要求添加排行榜、显示高分。试着从上往下读。上方还有消息在等待，下方已经有文件变化。单看这张图，不能判定那份文件由哪条要求改动。两个区域同时存在，给了用户一次核对的机会。我要补充的事情还在队伍里吗？现在出现的改动，是按哪次要求做的？

回到演出改期。假设你刚发完「入场时间别动」，这时画面上显示「文件已更新」。你最想知道的，很可能是这次更新发生在纠正之前还是之后。只加一个更明显的绿色对勾，依旧答不上来。

评审时可以把中间几秒单独写出来。下面是练习的时间安排，和真实产品的处理速度无关。

| 时刻 | 发生的事 | 当时能确认什么 |
| --- | --- | --- |
| 第 0 秒 | 发出改期要求 | 用户已经发起操作 |
| 第 2 秒 | 补充入场时间不变 | 界面收到了补充 |
| 第 3 秒 | 上一轮写入完成 | 两个时间可能都变了 |
| 第 4 秒 | 助手开始处理补充 | 已开始按新要求核对 |
| 第 7 秒 | 打开文件逐项核对 | 入场七点，开演七点半 |

如果只画初始页和最后一页，团队很难发现第三秒有问题。把第三秒停住，请一个同事指给你看「现在能放心把这页交给票务了吗」。听听他依据的是一条消息、一个完成图标，还是两个已经核实的时间。

再改一下这道题。用户看到第三秒的画面，担心助手还会改错，就自己动手把入场时间改回七点，顺手加上「从东门入场」。现在到了第七秒，两个时间都对了，东门那句话却不见了。按原来的验收标准，这一轮竟然还能通过。

所以，设计师准备第二份测试材料时，可以专门给等待中的人安排一次手动修改。请他做完以后先说出打算保留哪几件东西，再一起打开结果核对。这样能发现一种很隐蔽的损失，用户已经帮系统纠正了错误，系统随后又覆盖了他刚做的工作。

## 三、什么时候可以让用户先去忙别的

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-interaction-timing/terminal-tool-continue-in-background.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-interaction-timing/terminal-tool-continue-in-background.png" alt="一条运行中的命令旁有 Continue in Background 操作" width="687" height="73" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3　红框标出让命令转到后台继续的入口。来源 <a href="https://code.visualstudio.com/updates/v1_109">Microsoft · VS Code 1.109 发布说明</a>。 <a href="assets/article-media/vscode-interaction-timing/terminal-tool-continue-in-background.png">查看原尺寸</a></figcaption></figure>

VS Code 在运行耗时命令时，可以让命令留在后台，助手先做别的事，之后再查结果。这张图特别适合拿来讨论哪些操作应该保持可用。

假设系统正在检查演出页面。你可以先写一段交通说明。要是你又改了开演时间，就得确认稍后返回的检查报告针对哪一版内容。若你准备把通知发给观众，更需要知道关键时间有没有核对完。

同样是等待，写交通说明、修改受检内容、发送通知，三个动作需要的条件各不相同。整页锁住会白白浪费写说明的时间。全部放开，又可能让旧报告给新内容作了担保。

有一个简单的评审办法。把等待期间还能点的按钮逐个读出来，问「它需要用到正在等的结果吗」「它会改变这份结果成立的条件吗」。两个回答都是「否」，就有理由让用户继续。只要有一个回答是肯定的，先把依赖关系说清楚，再决定要提醒、重新检查，还是暂时限制那一个动作。

还有一个判断标准。人离开以后，系统如果突然需要他回答问题，原来的「处理中」就会误导他继续等。把这一步也排练一次。让同事在另一个文件里写字，观察他能否发现任务已经停下来等他，又能否保住刚输入的那一行。若一条通知让他误按了确认键，提示虽被注意到了，工作却受到了干扰。

## 四、花十分钟检查自己的设计稿

前两分钟，找一个需要等待的操作，比如搜索、导出或保存。写下用户刚点完时最想确认的事。点了保存的人可能还想知道，现在能不能关掉窗口。

接下来三分钟，在开始和结束之间插入一个动作。把搜索词换掉，把导出范围缩小，或在保存途中又改一个字。把先发出的结果安排在最后回来。看看画面会显示哪个词、哪份文件、哪一次保存。

再用三分钟，和研发核对产品实际能知道什么。假如系统只能确认停止请求已经送出，界面可以先说「正在停止」。等执行端确认结束，再交代哪些内容已经改变。如果暂时查不到结果，就需要留下可回查的位置。

最后两分钟，写一句可以实际验收的话。例如，「保存旧稿的回执到达后，新输入的那个字仍然可见，页面仍提示有修改未保存」。这句话能直接拿去测试，也能让研发判断当前系统是否做得到。

**下次评审加载中的画面，试着先问一句，用户在这几秒里要是又做了一件事，回来时还能相信眼前的结果吗？** 很多交互问题，恰好藏在这第二个动作里。

---

截图来自 Microsoft 的 VS Code 文档和发布说明，保留原图，出处见图注。[文档许可说明](https://github.com/microsoft/vscode-docs/blob/main/LICENSE.md) · [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/)。
