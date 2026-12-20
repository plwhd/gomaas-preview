# 三个 AI 助手同时工作，我该先看哪一个？

作者：李鹏飞  
发布于：2026-12-20  
AI 辅助：Codex  
关键词：Visual Studio Code · AI Agent · 多任务交互 · 信息架构 · 任务优先级 · 上下文切换 · 结果审阅  
原文链接：https://lipengfei.top/vscode-agent-multitasking-brief.html

[阅读深度研究版](vscode-agent-multitasking.html)

你让三个 AI 助手一起查一个订单问题。一个在修改筛选条件，一个已经交回检查结果，另一个问你「退款后又恢复审核的订单，还算待处理吗？」

假设面板上写着「进行中 1，已完成 1，等待回答 1」。你知道了三项工作的进度。可你能决定先点哪一项吗？

再给你一条线索。第一个助手正在修改的，恰好就是第三个助手问的那条规则。

如果这份名单马上就要交给运营人员，我会先查第一个助手按什么规则在改。如果它已经打算把所有退过款的订单排除，就先别把这份修改用到正式名单里。接下来查清规则，告诉相关助手，再看第二个助手刚交回的检查有没有覆盖这种例外。

**多任务界面要优先展示能改变处理顺序的信息。** 只显示进度，容易把最费力的工作留给人自己去做。

## 一、把三个助手的名字换成三个工作结果

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/sessions-inbox.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/sessions-inbox.webp" alt="VS Code 的收件箱中，上面两项有问号和需要注意的说明，下面一项仍在工作" width="279" height="483" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1　上面两项等人注意，下面一项仍在进行。来源 <a href="https://code.visualstudio.com/updates/v1_146">Microsoft · VS Code 1.146 版本说明</a>。 <a href="assets/article-media/vscode-agent-multitasking/sessions-inbox.webp">查看原尺寸</a></figcaption></figure>

图中第一项是选择通知方式，第二项是改进收件箱的键盘导航。下面正在进行的是重构侧栏布局。把标题遮住，只留下问号和进度，你仍知道有两件事需要看，却很难判断哪件跟自己手上的工作有关。

做设计时，可以把需求里的「助手一、助手二、助手三」划掉，换成它们各自负责交回的东西。再给每项工作补上「谁要用它」。

| 工作 | 要交回什么 | 谁要用它 |
| --- | --- | --- |
| 修改筛选 | 一份候选修改 | 核查订单的人 |
| 复查样本 | 哪些订单仍然显示 | 决定是否接受修改的人 |
| 澄清例外 | 恢复审核的订单是否保留 | 前两项工作都要用 |

表格一填完，排序的理由就出来了。一个问题会影响两项工作的有效性。哪怕它最早提出、最久没有更新，也值得先查。

## 二、别让用户靠记忆算出谁在等谁

设计稿里的一行常写成「订单筛选 · 等待确认」。试着把它改成「恢复审核的订单是否保留？将影响筛选与复查」。

后一行多占了一点空间，却可能帮人少打开两个页面。因为它说清了要做的决定，还告诉人为什么现在值得处理。要用这种写法，团队得有依据知道两项工作确实依赖这条规则。如果只是助手从相似的标题猜出来的，就保留用户核对关联的机会。

再做一个反向练习。假如正在改的是表头字号，复查的只是订单号能否复制，它们都能独立完成。这时第三项虽然在等人，用户也可以先做完眼前的事。**判断一个问题有多急，先看晚回答会影响什么。**

## 三、让用户明白，暂时放下以后谁还在继续

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/sessions-inbox-scope.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/sessions-inbox-scope.webp" alt="收件箱上方显示工作区和运行环境，下面分别是置顶和当前收件箱条目" width="341" height="378" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2　这里看到的项目受上方工作区和环境选择限制。来源 <a href="https://code.visualstudio.com/updates/v1_147">Microsoft · VS Code 1.147 版本说明</a>。 <a href="assets/article-media/vscode-agent-multitasking/sessions-inbox-scope.webp">查看原尺寸</a></figcaption></figure>

在 VS Code 的[实验性收件箱](https://code.visualstudio.com/docs/agents/run/sessions/organize-sessions#_acknowledge-defer-or-finish-work)中，把会话暂搁，改变的是它在列表里的安排。助手仍可能继续工作。反过来，用户打开一条消息读过，也不等于已经处理了它。

试着给你的设计稿加两行注释。一行写「点完之后，人在哪里还能找到它」，另一行写「点完之后，系统还会继续做什么」。要是这两行写出的后果差别很大，就值得重新考虑按钮名称。

例如「稍后看」可以把待办留到下午。「停止这次修改」需要实际控制执行过程，还要交代已经改过的内容怎么办。如果两个操作都用一个暂停图标，人可能带着完全不同的预期离开。

另一个值得检查的细节藏在图 2 上方。那里写着工作区名称和 This Computer。假如用户只查看这一台电脑上的工作，其他环境里正在等他的问题可能不在眼前。清空列表时，用「当前范围没有待答事项」，比笼统地说「全部处理完毕」更准确。

## 四、什么情况下才值得把三项工作并排展开

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/agents-window-ui-annotated.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/agents-window-ui-annotated.png" alt="VS Code Agents 窗口左边是会话，中间是当前对话，右边显示修改过的文件与内容" width="1595" height="894" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3　观察同一个工作名称和文件变更如何联系起来。来源 <a href="https://code.visualstudio.com/docs/agents/run/agents-window#_agents-window-interface-overview">Microsoft · Agents 窗口</a>。 <a href="assets/article-media/vscode-agent-multitasking/agents-window-ui-annotated.png">查看原尺寸</a></figcaption></figure>

看图中左边选中的 Music Sense HAT，中间是相关讨论，右边是实际修改。三块区域共同服务于核对这一件事。若此时平均分成三个聊天窗口，人还得自己来回寻找修改依据。

在订单案例里，我会先让用户同时看到「例外规则」与「修改后的订单名单」，其余任务保留在列表。若用户只想确认另外两个助手还有没有在工作，两行简短状态就够了。当用户真要比较两份候选方案，再为它们打开并排空间。

判断布局时，问一句就很有用。**用户往左看一眼、再往右看一眼，是为了比较哪两个具体内容？** 如果答不出来，不妨先让其中一个区域收起来试试。

还有一个判断会直接影响布局。两个对话窗口里的助手，会不会改到同一份文件？根据 [VS Code 的工作树说明](https://code.visualstudio.com/docs/agents/run/worktrees)，使用同一个工作文件夹的对话可能改到相同的文件。分别打开两个窗口，并不会自动得到两份独立副本。

这时与其再加一个头像，不如让参与者在动手前说出「左边改完，右边看到的是哪一份」。如果答不上来，可以把文件所在位置放到操作旁，再试一次。屏幕上的分隔线很容易给人一种印象，以为两份工作也已经分开了。

再想一想，审核完成时应该给用户看什么。你手里有两笔订单。B26 取消后退过款，应该从名单里消失。C38 退过款，后来恢复审核，应该留下。如果助手只核对过 B26，即使它报告检查通过，也可能把两笔都删掉了。

这时，我更愿意把一行「检查通过」改成「B26 已排除，C38 尚未核对」。前提是团队确实知道这次查过哪些样本。列出一项还没查的内容，就把下一步交代清楚了。要是检查工具只能返回一个成功信号，至少让用户能打开原记录，别让界面替它保证整张名单都正确。

## 五、拿一份设计稿做十分钟练习

先把列表从三条增加到三十条，故意放进五个同名项目。请同事找出「今天不处理就会让其他人返工」的那一项。记录他需要打开几次详情，靠什么认出它。

等他正准备点选目标时，再让另一项任务完成。看看列表重排以后，手指下面还是不是刚才那一项。

最后让他回答一个问题，再回到原来的文件。先别问用起来顺不顺，看看他是否记得刚才正在核对哪一笔订单，能否接着做完。

第一次找不到，检查标题和关联信息。第二次点错，检查动态排序和位置变化。第三次回来忘了做到哪里，检查原位置和未完成的判断有没有保留下来。这三种问题在用户嘴里可能都是一句「任务多了就乱」，需要修改的地方却各不相同。

---

订单与练习为设计推演。图 1、图 2 记录不同版本的实验功能，界面名称和分组可能变化。三幅配图均为 Microsoft 官方原图。参见 [vscode-docs 许可说明](https://github.com/microsoft/vscode-docs/blob/main/LICENSE.md) 和 [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/)。
