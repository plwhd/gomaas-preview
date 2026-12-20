# Visual Studio Code 的多任务交互设计：当多个 AI Agent 同时工作，用户如何掌握全局与分配注意力

作者：李鹏飞  
发布于：2026-12-20  
AI 辅助：Codex  
关键词：Visual Studio Code · AI Agent · 多任务交互 · 信息架构 · 任务优先级 · 上下文切换 · 结果审阅  
原文链接：https://lipengfei.top/vscode-agent-multitasking.html

[阅读学习版](vscode-agent-multitasking-brief.html)

三个助手先后交来三句话。

「已经排除了所有退款订单。」

「待处理列表检查通过。」

「退款后恢复审核的订单，还应该留在待处理里吗？」

如果第三个问题的答案是「应该保留」，前两项看似完成的工作就都有了疑点。第一份修改可能排除了运营人员仍需处理的订单。第二次检查即使真的通过了，也需要知道它究竟检查了什么。

现在想象自己面对一个任务列表。上面两行各有一枚绿色对勾，第三行有一个不起眼的问号。你正在准备把核查结果发给同事。此时，最有用的信息大概是那个问号和两个对勾之间的关系。

这就是多任务交互设计的难点。AI Agent 可以各自同时工作，负责判断的人却得决定先看什么、哪一项可以继续、哪个结果暂时不能用。**一个能帮助人掌握全局的界面，应该让人看出一件事发生变化时，还需要重新考虑哪几件事。**

下文以 Visual Studio Code 的 Agents 窗口、会话列表和文件变更为例。订单是贯穿全文的设计练习。我们从这三句话开始，逐步把任务增加到三十项，看看什么时候应该改变分组、排序、布局和操作方式。

## 一、先确定列表里的一行代表什么

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/agents-window-ui-annotated.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/agents-window-ui-annotated.png" alt="VS Code Agents 窗口，左侧是会话列表，中间显示当前会话，右侧是文件变更，原图用数字标出主要区域" width="1595" height="894" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1　沿着左边选中的 Music Sense HAT 往右看，可以同时读到对话过程与文件修改。来源 <a href="https://code.visualstudio.com/docs/agents/run/agents-window#_agents-window-interface-overview">Microsoft · Agents 窗口概览</a>。 <a href="assets/article-media/vscode-agent-multitasking/agents-window-ui-annotated.png">查看原尺寸</a></figcaption></figure>

看图中几个相距很远的数字。左边选中项下面有一组绿色和红色的增减数，中间靠近输入区的地方写着 39 Files，右边顶部又写了一遍文件数和变更数量。为什么一扇窗口里要把相近的信息放好几次？

从左边浏览项目时，变更规模可以帮助人判断「待会儿需要留多少时间看这份工作」。读到助手的解释后，文件数量变成了一个可追问的线索，「它只说改了一个判断，怎么涉及这么多文件？」到了右边，读者要逐份确认究竟改在什么地方。相同的数字出现在三个位置，支持的是不同阶段的决定。

但如果把 39 直接理解为 39 个任务，后面的交互就会全部走样。一个用户目标可能包含很多次对话，产生许多文件变更。反过来，同一份文件也可能被几个目标共同使用。设计列表前，有必要先确定用户打算独立取得、复查和结束的究竟是什么。

### 会话、对话和用户目标有多大差别

按 VS Code 的[会话概念说明](https://code.visualstudio.com/docs/agents/concepts/sessions)，一个会话把工作区、代码变更和执行状态等组织在一起。在支持的运行方式下，一个会话中可以有多段对话，各自保留自己的历史。对话放在同一个组里，不会自动让每个助手都知道别的对话里说过什么。

这对 UI 设计有直接影响。用户在一段对话里确认「恢复审核的订单必须保留」，再打开旁边一段对话，很容易觉得既然两者放在同一个项目里，另一个助手应该已经知道。界面上表示归属的缩进，却被理解成了信息已经传递。即使没有任何程序故障，用户也可能据此接受一份沿用旧规则的结果。

可以用三张纸条做一次很快的需求梳理。第一张写「修复待处理订单列表」，第二张写「核对退款例外」，第三张写「列表第二页少了一笔订单」。然后请提出需求的人说说哪一张能单独交付，哪一张只是用来判断另一张有没有做完。

如果退款例外已经有明确结论，只需要补进检查范围，它可以是修复任务下的一条验收条件。如果必须等待业务负责人决定，而且结论还会影响导出报表，它就值得被独立追踪。第二页少了一笔订单也一样。若它恰好是那笔恢复审核的订单，这是一份证据。若它来自另一处分页错误，修复工作就需要分开安排。

| 设计时要辨认的对象 | 它能回答的问题 | 适合放在哪里 |
| --- | --- | --- |
| 工作目标 | 过一会儿要交回什么 | 任务标题和项目概览 |
| 尚未确定的规则 | 现在缺哪一个决定 | 待答事项及受影响的工作旁 |
| 一次执行 | 这回具体做到了哪里 | 任务进度和活动记录 |
| 可审查的产物 | 我能用什么核对 | 文件差异、样本和检查结果 |

这里的划分可以用一个很实在的动作检验。假如你把当前这一行标为完成，哪些事还应该留着？如果团队里有人说只清掉这条消息，有人以为项目可以交付，先不要决定对勾放在左边还是右边。这个对勾承载了几个互不相同的结束条件。

## 二、同一组工作，需要两种完全不同的查找方式

周一上午，你只记得上周五和同事讨论过一次订单导出，想找回那段记录。你多半会从项目名、时间、文件名入手。到了下午，距离交付只剩下一段时间，你希望知道还有哪些工作因为等你回答而没有推进。此时逐个展开项目检查，是一件相当费力的事。

这两种需求很容易被概括成「优化任务列表，方便用户查找」。可一旦开始设计导航，它们对第一层分类的要求就分开了。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/sessions-inbox-mode.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/sessions-inbox-mode.webp" alt="VS Code 会话列表的 Grouping 菜单列出时间、工作区、仓库、环境与 Inbox Mode" width="500" height="252" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2　早期实验界面把收件箱与时间、工作区等分组方式放在一起。来源 <a href="https://code.visualstudio.com/updates/v1_146#_inbox-mode-for-sessions-experimental">Microsoft · VS Code 1.146</a>。 <a href="assets/article-media/vscode-agent-multitasking/sessions-inbox-mode.webp">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/sessions-inbox.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/sessions-inbox.webp" alt="收件箱内两条事项需要注意，一项工作仍在进行，下面还有准备合并、暂搁及已完成分组" width="279" height="483" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3　图中的 175 项 Done 只占一行，上方两件需要留意的事可以直接读到标题。来源 <a href="https://code.visualstudio.com/updates/v1_146#_inbox-mode-for-sessions-experimental">Microsoft · VS Code 1.146</a>。 <a href="assets/article-media/vscode-agent-multitasking/sessions-inbox.webp">查看原尺寸</a></figcaption></figure>

### 一条路径找旧事，另一条路径决定下一步

图 2 里有一个值得细想的细节。选择另一种分组方式以后，被重新组织的是同一批会话。用户不必为了今天有事要办，先把某个会话从原项目搬到另一个文件夹，处理完再搬回去。

在[当前会话整理文档](https://code.visualstudio.com/docs/agents/run/sessions/organize-sessions#_triage-sessions-with-inbox-mode)里，Inbox 仍被标为实验能力。切换这种视图，可以从多个项目中找到待答问题、需要查看的结果等工作，原来的自定义分组可以保留。图 2、图 3 记录的是 1.146 当时的入口和分类，后来的分区、开关和措辞有所调整。

可以把它理解为两张索引。项目索引主要依靠相对稳定的归属。处理完一件事，用户仍能从原来的项目里找到它。收件箱索引依靠会变化的需要。「昨天有结果等我看，今天我已经处理过，明天它可能又有新问题。」同一段记录不用一再改名，第二张索引便可以变化。

这种做法在普通后台里也很常见。客户资料按客户名称归档，今天需要我回复的工单却可以跨客户汇总。假如只留下工单收件箱，用户回查一段已经处理过的客户关系就会很困难。只保留客户资料树，值班同事又得逐一展开检查。两种入口各有用处，真正应该统一的是进入详情后看到的对象和处理结果。

### 收件箱清空，能不能说明所有事都做完了

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/sessions-inbox-scope.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/sessions-inbox-scope.webp" alt="收件箱上方明确显示 vscode-docs 和 This Computer，范围下有 Pinned 和 Inbox 两个分区" width="341" height="378" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 4　标题下面两个选择限定了正在看的工作区和环境。来源 <a href="https://code.visualstudio.com/updates/v1_147#_inbox-mode-improvements-experimental">Microsoft · VS Code 1.147</a>。 <a href="assets/article-media/vscode-agent-multitasking/sessions-inbox-scope.webp">查看原尺寸</a></figcaption></figure>

图里最容易忽略的，恰好是解释列表所必需的两个词。假如同一个人还在云端跑着另一项检查，眼下的清单并不能说明那项工作的情况。根据[工作区与环境筛选说明](https://code.visualstudio.com/docs/agents/run/sessions/organize-sessions#_focus-on-a-workspace-or-environment)，筛选会影响包括置顶、暂搁在内的各个分区，选择在窗口重新加载后仍可保留。即使正在阅读的会话被筛出列表，内容本身仍可以保持打开。筛选也不会自动改变新建会话的目标位置。

这几句话对应三个容易被混淆的范围。左边现在列出哪些工作，中间正在看哪一项，按下新建以后会在哪里开始。大多数时间它们看起来相同，用户很容易形成「切到这个项目就都跟着切了」的预期。直到他筛选以后还在旧项目里补了一条要求，才发现中间那一页没有跟着变。

评审时可以专门构造一次错开。先打开甲项目的一项工作，再把列表筛到乙项目，最后准备新建一项云端任务。请同事在提交前依次指出这三个位置。若他只能根据左上角那个项目名回答所有问题，就要考虑让当前内容的归属留在标题附近，让新任务的目标留在输入或发送区域。哪怕同一个项目名出现两次，也比要求人记得三种不同规则容易核对。

列表为空的时候，界面尤其需要说明范围。「本机的订单项目暂无待处理事项」允许用户作出一个有限但可靠的判断。要说「其他项目还有三项」，则必须取得可靠的跨项目计数。产品如果没有这项能力，留一个查看全部的入口就够了。

## 三、四种看起来都像「处理完」的状态

有人打开一份结果，发现需要等产品同事答复，决定下午再处理。过了半小时，助手继续工作又送来一条新消息。此时，这份结果应该回到收件箱吗？

一个合理答案是应该。刚才的内容已经看过，现在发生了新变化，值得再检查。另一个同样合理的答案是不应该。他已经明确决定开完下午的会再看，消息一来就把它送回来，等于替他取消了这次安排。

冲突来自「稍后处理」这四个字。它可能表示「等有新消息时提醒我」，也可能表示「下午三点以前先别回来」。如果设计师把两句话都装进一个布尔开关，开发同事就只能替用户猜一次。

### 把人的安排与机器的进展分别记录

VS Code 的[收件箱操作说明](https://code.visualstudio.com/docs/agents/run/sessions/organize-sessions#_acknowledge-defer-or-finish-work)给出了几个适合比较的动作。仅仅打开对话阅读，不会自动确认已处理当前活动。确认处理、暂搁或推迟，也不会因此停止助手、把会话标为已读或归档。

| 用户此刻的打算 | 对应操作 | 新变化发生后怎样处理 |
| --- | --- | --- |
| 这次更新我处理过了 | Acknowledge | 新活动或通知可以清除本次确认 |
| 先放下，等我主动取回 | Put on Hold | 有新活动或重新加载仍保留安排 |
| 约好一个时间再看 | Snooze 到指定时间 | 不因期间出现新活动提前返回 |
| 有新情况时再叫我 | Snooze 到新活动出现 | 新活动或通知可使它返回 |

再加入「置顶」，事情就更有意思了。置顶的项目在确认、暂搁或推迟以后仍可以留在置顶区。它所在的位置和它是否需要你现在处理，已经不能相互替代。这个细节提示我们，拖到某一组、显示哪枚标记、接下来怎样运行，完全可能各有自己的依据。

我会先给一条任务写出一整句能读懂的话。「订单导出仍在运行。我读过上一轮消息，决定下午三点再查。这项工作固定在列表顶部。」这句话没有逻辑冲突。若设计稿只允许从「运行中、已读、稍后、置顶」四个标签里任选一个，界面便无法说清事实。

当然，没有必要把四个标签全贴到一行。人正在等结果，标题下方可以优先说明「仍在生成导出文件」。人打开稍后处理的清单，时间就更有价值。置顶用位置和可读的分区标题表达。详情保留查回其余信息的办法。**能同时成立的事实要分别保留，画面只优先回答眼前的问题。**

### 为什么把一项工作送回收件箱，它却没出现在收件箱里

同一份文档里还有条很容易漏掉的规则。Return to Inbox 会撤销暂时的处理安排，会话接下来按当时的实际活动归类，未必进入名为 Inbox 的分区。想象你把仍在运行的任务从暂搁中取回，结果它去了工作中。系统按规则做对了，用户也确实没有在刚才那个位置找到它。

这是一个值得在评审里展开的命名问题。用明确目的地命名按钮，人自然会到那个地方找。如果最终位置还取决于运行状态，可以在操作后给出实际去向，例如「已恢复显示，当前在工作中」，并留一个能直接定位的入口。只要用户经常需要跟到结果处，说明目的地就比显示一句「操作成功」更实用。

再往前一步，可以让参与者分别做两件事。「这条问题我暂时不想看，让它下午再来」和「让它别再修改文件」。观察第一下都按向哪里。若两个人都找暂停图标，下一步可以把一个动作命名为「稍后查看」，另一个明确写出「停止执行」及其后果。图形仍然可以很简洁，动词需要交代究竟是谁要停下来。


## 四、谁应该排在最上面

按最近更新时间排列，有个实在的好处。刚才中断了一项工作，回来时从第一行找，很容易接上。可是一个助手每隔几秒就有新进展，另一项工作却因为缺少答案停了半天，前一种工作会不断回到上面，后一种则可能越沉越深。

把等待时间最长的排到最上面，问题也没有完全解决。上周留给自己看的一个备选建议，可能比今天阻碍交付的决定等得更久。两种排序都找得到准确的数据，都不一定把人带到最值得处理的地方。

### 先给「需要我」找证据

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/needs-you.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/needs-you.webp" alt="一段对话以询问页面使用浅色还是深色主题收尾，左边相应会话标题旁有带问号的标记" width="800" height="176" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 5　留意正文里最后一句问话与左边 theme question 的关系。来源 <a href="https://code.visualstudio.com/updates/v1_150#_identify-sessions-that-need-follow-up-preview">Microsoft · VS Code 1.150 后续回应识别预览</a>。 <a href="assets/article-media/vscode-agent-multitasking/needs-you.webp">查看原尺寸</a></figcaption></figure>

并非所有问题都会以正式的提问控件出现。有时助手只是写了一句话，「还需要我把测试一起更新吗？」然后结束这一轮。系统确实拿到了一个完整回复，列表如果只显示已完成，用户又得打开每一段回答，读到结尾才能知道助手还在征询意见。

VS Code 的这项预览能力尝试识别此类情况。在符合条件时，一段普通文字里的问题也能获得待回应标记。图 5 里，浅色还是深色这个选择和会话列表之间，由一个小图形连接起来。按该版说明，开启这项能力后，判断模型识别到的追问会使用与等待输入相同的图标。悬停说明和读屏标签可以解释为什么被标记。对需要从许多会话里挑出问题的人，帮助可能很大。随之出现的设计难点是，「这句话在提问」和「任务因为缺少答案无法继续」有多大差别？

回到开篇。助手问「恢复审核的订单要保留吗」，可能直接影响筛选规则。另一句「要我顺便把例子写进说明吗」，读起来同样客气，也有问号，却可以等主任务结束再想。若系统只能识别提问的形式，合适的说法可以是「可能需要回复」，同时露出被识别的那句话。只有确实知道执行受阻，才说明哪一项工作正在等待。

### 用一张小表决定先后，不急着发明分数

我会先请团队按同一个目标排一次顺序。今天要让运营人员拿到一份可信的待处理订单名单。下面三行即使按任意顺序出现，参加评审的人也应该能据此解释自己的选择。

| 当前事项 | 先不处理的后果 | 处理前还缺什么 |
| --- | --- | --- |
| 筛选修改已经写好 | 若直接采用，可能误排一类订单 | 查明是否按退款历史一律排除 |
| 样本检查返回通过 | 同事可能误用这次结论 | 确认检查版本和样本范围 |
| 恢复审核的规则待答 | 两项工作都可能要重做 | 查到有效规则，必要时找有权决定的人 |

假如修改还在独立副本里，结果也没有对外使用，我会先查第三行。假如同事正在把未经复核的检查结论发出去，第一步就要先指出「这份结果暂不能作为交付依据」。两次的业务重要性没有变，改变顺序的是下一步影响即将发生在哪里。

实际设计中，不妨让产品、设计和研发各自排一次，找出大家分歧最大的两行。先请双方把理由补完整，「我以为再晚一点就会发生什么」。如果一个人以为修改还只是一份建议，另一个人以为已经改到了共享文件，排序之争其实暴露了界面没说清楚修改的位置。此时先修正工作状态的表达，通常比调一组权重更有价值。

### 用户自己指出重要的事，系统还能帮到哪里

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/inbox-priorities-2026120701.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/inbox-priorities-2026120701.webp" alt="收件箱提示可以编写自己的优先事项，下面有 Edit Priorities 入口与关闭控件" width="277" height="197" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 6　系统能协助挑选，但要先知道这个人眼下关心什么。来源 <a href="https://code.visualstudio.com/updates/v1_150#_inbox-priorities-preview">Microsoft · VS Code 1.150 收件箱优先事项预览</a>。 <a href="assets/article-media/vscode-agent-multitasking/inbox-priorities-2026120701.webp">查看原尺寸</a></figcaption></figure>

VS Code 的做法里有一个适合借鉴的限制。用户可以描述自己关心的主题，让匹配的会话在所属分区内靠前。自己明确标为高优先级的会话，又有独立的排序位置。主题命中不会把正在工作的会话变成需要回答的问题。

例如我这周要完成订单筛选，就可以把相关工作提到前面。但有关订单的一份运行记录，仍然只是一份运行记录。界面如果因为主题相关便把它移进待处理组，反而要求用户花时间证明它不用处理。**相关性能够改变查看顺序，却不能凭空产生一项待办。**

[当前文档](https://code.visualstudio.com/docs/agents/run/sessions/organize-sessions#_automatically-prioritize-sessions-experimental)还写明了自动判断用到的材料与范围。启用相应能力时，判断模型会使用符合条件的会话标题、最近一条助手消息以及启用的个人优先事项。每次评估有范围限制，文档列出的是最近更新的三十个可见、未归档会话。组织也可以用策略限制这类功能。

这里出现了一个容易被忽略的反例。最久没动的那条待答问题，恰好可能落在一轮判断之外。设计自动排序时，值得让用户能查回完整的原始列表，能看到某一行因为什么靠前，也能自己纠正顺序。没有被挑出来，只能说明眼前的推荐里没有它。不能据此向用户保证其余事项都不重要。

## 五、该常驻一块面板，还是需要时再打开

把讨论带回具体界面。假设有人提议给工作台右侧新增一个两百多像素宽的任务面板，方便同时看三项进度。怎样判断这块空间花得值不值？

我会拿用户上一段实际工作来比较。第一次，他在写测试，只在完成一个小节以后看一眼其他进度。第二次，他在核对规则，几乎每读到一个例外就要往回看样本。第三次，他已经准备交付，需要集中扫完所有未解决的问题。三种情况，工作数量完全相同，固定面板能省下的动作相差很大。

### 把布局决定写成两个连续动作

「查看任务」还不足以分配空间。把它补成「读完一条规则，立即对照一笔订单」，需要同时出现的内容就清楚了。把它改成「写完一个小节，确认有没有新问题」，一处稳定的提示和一个可返回的清单可能已经够用。若下一步是「逐一核对今天剩下的决定」，清单本身就可以成为主要区域。

| 相邻的两个动作 | 更值得试的布局 | 需要付出的代价 |
| --- | --- | --- |
| 连续编辑，偶尔确认进度 | 常驻简短状态，按需展开 | 需要多一步才能看见细节 |
| 阅读规则，反复比对样本 | 保留规则，旁边切换证据 | 每块区域的有效宽度减少 |
| 连续处理不同项目的问题 | 集中列表，突出当前问题 | 需要明确返回原项目的路径 |
| 长时间审阅一份复杂修改 | 扩大详情，保留待办入口 | 其他活动较难顺带察觉 |

决定并排显示以前，拿最长的项目名、最像的两笔订单和一段会自动换行的说明试一遍。假如两边都露出了内容，决定答案的那个「未」字却被截在末尾，用户仍然需要分别展开核对。多出的一栏没有真正减少切换，只是让切换发生在更小的空间里。

### 看一眼就能决定的事，才有机会搬到列表里

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/inline-session-actions.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/inline-session-actions.webp" alt="三条置顶会话中有一条下方直接显示 Address Comments 操作，其他行保留标题和来源" width="335" height="249" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 7　相近的三行里只有一行展开了具体行动。来源 <a href="https://code.visualstudio.com/updates/v1_146#_session-list-inline-actions-experimental">Microsoft · VS Code 1.146 列表内操作实验</a>。 <a href="assets/article-media/vscode-agent-multitasking/inline-session-actions.webp">查看原尺寸</a></figcaption></figure>

在这一版的实验功能里，某些检查失败和评审意见可以直接从会话列表发起处理。图里那枚按钮出现在相应项目标题下面。它至少保留了一层对象关系，读者可以先认出哪一项工作，再看它能做什么。

把这种处理带到订单案例，可能有人希望在列表里直接放上「保留」「排除」两个按钮。这样确实少点一次。可列表有没有告诉人，选择会作用到这一笔、这一批，还是以后所有恢复审核的订单？如果三种后果都可能，省掉的那一页恰好是用户需要查证的地方。

一种更稳妥的尝试是把「查看两笔差异」放在行内。它让用户少走一步，同时不会替他得出结论。等拿到足够的信息再决定保留或排除。判断一个操作能否放到列表，可以先遮住详情，只留下当前行，请同事解释按完以后会发生什么。出现两个相互矛盾的答案，就值得补条件或把决定留到详情。

### 当多个区域都能操作，当前对象要格外清楚

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/session-needs-input-high-contrast.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/session-needs-input-high-contrast.webp" alt="高对比度深浅主题内，待输入行具有边缘标记，问题与命令分别出现在标题下方" width="828" height="293" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 8　试着分清「这里有事要答」与「我下一次按键会作用在哪里」。来源 <a href="https://code.visualstudio.com/updates/v1_147#_clearer-focus-and-session-attention">Microsoft · VS Code 1.147 焦点与会话提示</a>。 <a href="assets/article-media/vscode-agent-multitasking/session-needs-input-high-contrast.webp">查看原尺寸</a></figcaption></figure>

图中两项都需要注意。一项展示一个待答问题，另一项展示一条命令和允许操作。这两行可以同时需要处理，键盘此刻直接控制的位置却应该能够被单独辨认。待办标记、当前选中和键盘焦点如果都依靠相同的整行底色，用户就很难预测下一次按键的影响。

VS Code 的[网格布局说明](https://code.visualstudio.com/docs/agents/run/agents-window-configuration#_arrange-sessions-in-a-grid)还区分了同时可见与当前活动的窗格。可以把会话分开放置，某一时刻只有一个窗格处于活动状态。从列表里选择另一项工作，未固定的活动视图可能被替换。这条规则会影响设计师如何安排长期参照物。

设想你把规则放在左边，样本放在右边。换一笔订单时，你希望右边更新，规则仍在原处。此时如果刚才为了复制一句话点过左边，再选新样本，哪一侧会被替换？请参与者在按下之前指出来。若他预期的是固定参照，而系统依据最后一次点击选择目标，就可以考虑提供固定参照的方式，或让即将被替换的区域提前可辨。布局设计到这一步，才开始真正触及连续操作。

## 六、两个会话分开了，为什么仍然会改到同一份文件

开头的助手一边修改筛选，一边有人复查结果。如果两边看到的文件正好相同，修改到一半，检查可能读到一个还没完成的版本。若两边使用各自独立的副本，检查又可能从头到尾都看不到刚才的修改。无论采用哪一种方式，单独一句「检查通过」都不足以判断能不能采用结果。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/agents-window-new-worktree-2.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/agents-window-new-worktree-2.png" alt="Agents 窗口新会话输入区上方的 Branch 菜单展开，两个选项分别说明使用当前仓库或新建单独的工作副本" width="1396" height="299" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 9　输入要求之前，工作位置已经可以选择。来源 <a href="https://code.visualstudio.com/docs/agents/run/agents-window#_choose-where-an-agent-makes-changes">Microsoft · 选择 Agent 修改文件的位置</a>。 <a href="assets/article-media/vscode-agent-multitasking/agents-window-new-worktree-2.png">查看原尺寸</a></figcaption></figure>

### 用两张纸理解工作树

把订单规则打印两份。在第一张上改掉一句话，把第二张交给同事校对。同事说「这句话没错」，你很自然会问他看的是哪张纸。两份文件在软件里有相同的名字，界面又常常只显示文件名，这个本来很自然的问题就容易被漏掉。

图 9 中的 New Worktree 借助 Git 工作树，给这项工作准备一个单独的工作目录。另一项选择则在已有的仓库目录里工作。按[工作树说明](https://code.visualstudio.com/docs/agents/run/worktrees#_choose-folder-or-worktree-isolation)，需要共享现有修改的工作可以选用同一个目录。适合独立推进的修改，可以分别放到工作树里。仅仅新开一段对话并不能把文件分开。

两张纸的比喻也有局限。新工作树通常以选定的已提交版本为基础，默认不会带上原目录里尚未提交的改动和未跟踪文件。另行配置了文件复制规则时，还要核对实际包含的内容。如果用户刚在原目录里手写了一条例外，再启动独立复查，恰好可能漏掉最想检查的那一行。几项工作还可能共用外部服务或测试数据。文件已经分开，外部影响仍需另查。

因此，设计「独立工作」选项时，说明文字要帮助人作出两个方向的判断。它能避免哪些互相影响？它也会让哪些刚才看得见的材料不再可用？只写「更安全地独立工作」，容易把第二个代价藏起来。

### 工作位置应该出现在哪里

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/editor-worktree-location-2026112301.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/editor-worktree-location-2026112301.png" alt="同一编辑器的工作树菜单列出多个位置，Current 与勾号标出当前工作树，状态栏也显示对应位置" width="1920" height="142" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 10　这是编辑器聊天视图中的位置选择示例。红框为官方原图标注。来源 <a href="https://code.visualstudio.com/docs/agents/run/chat-view">Microsoft · Chat view</a>。 <a href="assets/article-media/vscode-agent-multitasking/editor-worktree-location-2026112301.png">查看原尺寸</a></figcaption></figure>

图 9 是开始时选位置，图 10 是工作过程中重新确认位置，两张图来自不同界面。当前文件夹和工作树决定接下来读写哪些内容。每一次操作前都弹出路径让人确认，连续编辑很难进行。把位置只放在最初一次设置里，用户在三个窗口之间切几次，又可能忘了自己到了哪一份。

我会给三个时刻不同的可见程度。刚开始安排工作时，用清楚的描述帮人选择。持续编辑时，留下简短、稳定、能展开的身份信息。准备采用结果时，重新并列显示这份结果来自哪里、准备交到哪里。如果今天只改当前副本，没有跨越边界，就不必要求用户反复确认整条路径。

最后把三份工作按依赖重新排一下。查清退款规则可以和收集正反样本同时进行。规则确认后，助手可以在候选副本里修改。最终核验必须针对包含这份修改的版本。这样做并没有让所有工作都排队等待，只在需要共享同一个事实的地方，要求前后两步确实接上。


## 七、替用户切到下一项之前，先看他还想不想留在这里

处理收件箱时，最让人觉得顺手的一种安排，是答完一个问题，下一项自动出现。接连处理十几条短问题时，不必反复回到列表寻找下一条。可在前面的订单例子里，我刚说完「保留恢复审核的订单」，很可能还要再补一句，「有些订单恢复过两次，按最后一次状态判断」。

这时候，输入框仍在同一个位置，下一项工作却已经换成了导出报表。熟练使用键盘的人很可能一边构思下一句话，一边按下发送。直到助手问「要把这个条件也加到报表里吗」，才发现刚才那句话进了另一段对话。

### 界面向前走一步，人可能还停在上一件事里

Sophie Leroy 在 2009 年的[任务切换研究](https://www.sciencedirect.com/science/article/pii/S0749597809000399)中讨论了注意力残留。一个人开始处理下一项工作时，先前的任务仍可能占据部分思考。用这个概念看界面，最值得追问的是，系统认定「这一轮结束」的那个时刻，人是否也已经有条件放下它。

按 [VS Code 的收件箱说明](https://code.visualstudio.com/docs/agents/run/sessions/organize-sessions#_work-through-the-inbox)，在收件箱里发送回复或明确批准一次工具请求后，可以配置接下来的焦点去向。默认的自动行为会考虑是否接入读屏软件。也可以选择留在当前对话。拒绝请求、自动批准和后台动作不会按同样方式触发自动前进。

这套条件值得仔细读。连续处理的效率和看清刚刚操作的后果，在同一个动作上发生了冲突。刚才答的是一道短选择题，后续可以独立执行，连续前往下一项可能正合心意。刚才答的是一条会影响许多文件的规则，人可能想先看助手如何理解，再决定是否离开。单凭「已经按了发送」还不能区分这两类意图。

设计师可以在测试中分别安排一轮批量处理和一轮需要追问的任务。前一轮记录找下一项的动作次数，后一轮观察补充说明发到了哪里。若批量处理大幅加快，却经常把第二句话送错地方，可以考虑只在用户明确进入连续处理时切换，或在当前问题旁提供由人发起的「处理并看下一项」。这类方案的优劣，单靠计算少按了几次鼠标很难看出来。

### 留下一份草稿，意味着保留哪些东西

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/sessions-drafts.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/sessions-drafts.webp" alt="会话列表的 Drafts 分区显示两条草稿和各自的项目，分区标题右侧显示数量 2" width="280" height="236" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 11　两个已经想好但还没有送出去的要求，也有可找回的位置。来源 <a href="https://code.visualstudio.com/updates/v1_147#_save-and-resume-drafts-experimental">Microsoft · VS Code 1.147 草稿实验</a>。 <a href="assets/article-media/vscode-agent-multitasking/sessions-drafts.webp">查看原尺寸</a></figcaption></figure>

这张图里最有用的信息，可能是标题下方那个不起眼的项目名。假如我只写了一句「把这个例外也补进检查」，没有当时选中的文件和项目，过一晚就很难知道「这个」指什么。

1.147 的实验功能说明提到，新会话草稿可以保留文字、附件、引用、工作区及相关配置。离开时保留草稿，并不会启动一个助手去执行。发送后，等请求被接受才从草稿中移除。这里同时照顾了两种担忧。还没想好时，不要替我提前做。已经写好时，也别因为发送失败就让我重写。

不过，把原样保存下来的材料再打开，也有一个时效问题。昨天引用的文件今天可能已经改了。昨天需要问的例外今天可能已经确定。对仍在变化的内容，恢复草稿时值得辨认原来的依据与当前材料有没有区别。人可以决定保留原来的提问、更新引用，或者直接放弃。仅仅把发送按钮重新点亮，还没有解决旧要求会影响新版本的问题。

### 怎么帮人找回那句没想完的话

Robert DeLine 和 Chris Parnin 的[编程任务恢复研究](https://www.microsoft.com/en-us/research/publication/evaluating-cues-for-resuming-interrupted-programming-tasks/)调查了 371 位程序员的工作与中断经历，另用实验比较了笔记和不同形式的自动恢复线索。研究中的自动线索对恢复任务有所帮助。具体做法包括把之前的活动汇总，或按时间呈现与代码有关的记录。这给设计师提供了一条比「恢复到上次页面」更细的思路。

上次页面能把我带回订单筛选文件。上次选择的两行代码，能把我带到正在比较的分支。上次留下的判断「取消订单已排除，还缺恢复审核的正例」，才能帮我决定接着查什么。三者都可能有用，最后一项却并不总能从光标位置推断出来。

可以先让系统保留能核实的动作，例如最后对照过哪两笔订单，哪一项检查尚无结果。再留一点地方，让用户为自己写下一句暂时的判断。不要把自动推测写成「你已经确定要保留 C38」。一个人看了很久的记录，恰好可能是他最没有把握的那一笔。

## 八、两项结果都显示通过，为什么仍然不能交付

把时间拨回开头。我们现在有两笔用于复查的订单。B26 取消后退过款，应该从待处理列表消失。C38 也退过款，后来恢复审核，应该留在待处理列表。助手甲将所有有过退款的订单排除。助手乙用 B26 做检查，得到了预期结果。助手丙提出了关于 C38 的问题。

这里并不需要有谁提供假消息。甲确实改了文件。乙确实看到 B26 消失。丙认真指出了一种没被讨论过的情况。只要用户把前两项完成合在一起理解成「这个故障解决了」，一笔仍然需要处理的订单就会从运营人员眼前消失。

### 用反例检查「通过」的作用范围

如果今天只能给结果列表补一列，我更愿意先写「核对过什么」。打开两份结果看一下。

| 当前材料 | 可以支持的判断 | 还不能下的结论 |
| --- | --- | --- |
| 候选修改按退款记录排除订单 | 已经找到一条可改变列表的逻辑 | 这条逻辑符合所有审核规则 |
| B26 已从修改后的列表消失 | 取消样本符合预期 | 应当保留的订单都还在 |
| 已经确认 C38 要保留 | 复查需要加入恢复审核一例 | 现有版本已经保留了它 |

此时就算给三行全部换成绿色，也还缺一份证据。要在准备交付的同一版文件上，既看到 B26 消失，又看到 C38 保留。前一项用来查原来的问题，后一项用来防止修复造成另一种错误。两种方向的样本放在一起，检查才有机会发现「全都删掉」这类表面奏效的方案。

若三份工作在不同副本上推进，还要多问一句，乙看到的版本是否包含了甲的最后一次修改。假设助手先后运行过两轮检查，旧版本的结果晚到了一分钟。按到达时间排在最上面，看起来最新，实际对应的文件却更旧。结果旁写出检查对象、依据的版本与覆盖的样本，比再加一个「刚刚」更能减少误判。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/multi-diff-editor-cards.webp" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/multi-diff-editor-cards.webp" alt="多文件差异视图分别列出格式化函数、调用处和数据结构，颜色标出删改内容" width="800" height="566" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 12　上面的格式化函数用了到期日，下面的调用处也在改变。图片是另一项代码修改示例。来源 <a href="https://code.visualstudio.com/updates/v1_150#_cards-in-the-multi-diff-editor">Microsoft · VS Code 1.150 多文件差异视图</a>。 <a href="assets/article-media/vscode-agent-multitasking/multi-diff-editor-cards.webp">查看原尺寸</a></figcaption></figure>

这张图里，第一块修改决定待办事项的到期日如何出现在文字里，第二块涉及创建待办事项时传入的日期。即使不熟悉程序，也可以沿着同一个概念把两处变化连起来看。界面用文件边界把材料分开，审阅的人却在沿着一个问题跨文件阅读，「这项日期从哪里来，又在哪里被显示？」

订单任务里也有这样的阅读路线。用户可能从筛选规则去看列表，再去核实分页统计，最后检查导出结果。若评审界面只能按助手名字来回切换，所有关联都得由人记着。可以保留原文件路径，同时允许从一条验收条件进入它关联的几份证据。没有自动建立关系的把握时，可以让审阅者把关键证据临时放在一起。先解决一次需要同时看到的比较，不必一开始就建设很复杂的自动关联能力。

### 归档是人的整理决定，接纳修改是另一件事

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-agent-multitasking/agent-sessions-archive.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-agent-multitasking/agent-sessions-archive.png" alt="聊天视图中一个会话行的归档动作以红框标出，旁边仍显示文件增减规模和时间" width="500" height="269" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 13　这枚勾号位于会话列表中。观察它的作用对象，再判断它能证明什么。来源 <a href="https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions#_archive-sessions">Microsoft · 管理会话</a>。 <a href="assets/article-media/vscode-agent-multitasking/agent-sessions-archive.png">查看原尺寸</a></figcaption></figure>

如果单独拿出图里的勾号，让人猜它做什么，可能获得「通过」「完成」「接受」几种不同答案。按官方说明，聊天视图提供归档动作，Agents 窗口里也有标为完成的入口。工作树的修改如何纳入目标项目，另有[审阅和整合流程](https://code.visualstudio.com/docs/agents/run/worktrees#_review-and-integrate-changes)。一项会话离开活动列表，并不能代替那一步。

项目里可以拿一个极端情况检验设计。有两套备选修改，最终只采用其中一份。另一份同样已经讨论完毕，值得收起来，免得每天还在待办里出现。它的结论应该是「未采用，保留比较依据」。如果产品规定只有采用修改才能把任务收起来，用户就会被迫在长期堆积和误报成功之间作选择。

还要留心资源清理。有的归档路径可能涉及工作目录或容器的处理，而标记完成也不能保证工作目录已经移除。需要清理资源时，用户关心有没有未整合的内容、哪些文件会受影响、以后能否恢复。把这些后果与单纯整理列表分清楚，用户才敢经常整理。否则越熟悉风险的人，越可能留下一个永远不敢清空的列表。

### 换成设计团队自己的交付，关系仍然成立

假设团队正在改一套价格展示组件。界面设计师把价格从一行改成两行，内容同事已经完成中英文核对，研发也交回一份组件预览。三项工作在进度表里都可以打勾。到了评审当天，业务又补了一条要求，促销结束后仍然要看得见原价。

你会把哪几张卡片重新打开？如果文字只核对过商品名称，原价字段没有改变，那份翻译成果仍然可以保留。若英文版的版面检查只用了一行价格，它就需要补一次验证。研发交回的预览能否继续用，则取决于它用的组件版本、示例数据和促销状态。按负责人把三项工作全部打回，会白白重复一部分劳动。只把新要求加在最后，又可能让旧检查继续冒充完整结论。

这时，一份简单的验收记录就可以帮团队缩小复查范围。给每条结论记下审阅对象、适用条件和依据。例如「英文商品名在窄屏下完整，采用两行价格，未显示原价」。条件改变时，后续人员可以指出哪些证据需要补齐。即使产品还没有自动关联任务的能力，先改善结论的写法，也能让人少翻几次评审记录。

## 九、把三项工作增加到三十项，怎样看出设计还能不能用

如果明天要评审一块任务面板，可以做一个不需要接入真实模型的桌面练习。准备三十条具体记录，先用纸条或普通表格排出来。三十在这里用来增加辨认和切换的难度，与前面产品文档提到的自动判断范围没有关系。

其中十条属于订单项目，十条属于客户资料，另外十条属于报表。故意让每个项目都有一项叫「修复筛选」，再准备两个版本号只差一位的检查结果。留出一项已经很久没动、却会影响今天交付的问题。让另外一项不断产生无须人回应的进度。在材料足够相似时，身份、排序与状态的缺陷才容易显现。

### 第一轮，给同一份清单两个不同的目标

先告诉参与者「请找回昨天讨论导出字段的那一项」。再请他「看看今天哪些事如果不先回应，别人就没法交付」。第一轮允许使用项目与日期，第二轮观察他是否开始逐个打开详情、自己记一份待办。若只测第一道题，按项目排列可能表现很好。只测第二道题，收件箱可能显得足够。两道题放到一起，才知道两种视图之间需不需要稳定的转换入口。

为了判断是否真有必要增加一个面板，可以先比较两个非常接近的版本。甲保留原项目树，提供待答筛选。乙在相同数据上加一份独立收件箱。记录找到目标需要展开多少项目，同时观察处理以后能不能顺利回到原来的位置。若筛选就能满足两种需要，单独建设一块长期占据空间的区域便缺少理由。若每天都得反复跨项目汇总，独立入口就有了更具体的价值。

### 第二轮，让列表在最不方便的时候变化

让参与者先指出准备打开的那一行。等他把指针移过去，给另一项任务发来一份新结果。若清单立即按更新时间重排，原来那一行就可能移走。再用键盘走一次。假设当前焦点停在第二行，第一行刚刚被归档，按下回车打开的是刚才选中的对象，还是现在排第二的另一个对象？

一种候选做法是浏览期间先标出有新变化，等人主动刷新或处理完眼前一项再调整顺序。另一种做法是维持实时排序，但让焦点、选中和具体操作都跟随原对象，并在位置改变时提供可辨认的线索。前一种更容易稳住阅读，代价是紧急事项可能还在视野外。后一种让最新情况更快出现，对目标稳定和可访问性的要求却更高。

把两种方案放在同一轮任务里，分别观察错点和遗漏。即使新结果必须立刻到达，也不必让已经按下的按钮在抬手时换了操作对象。若那条工作已经失效，可以明确告诉用户刚才的目标已变化，让他重新选择。

### 第三轮，把其中一条规则改掉

让参与者读完「检查通过」，再补入 C38 恢复审核的事实。请他为准备接班的同事写两句话，说明哪些结果仍可以用，哪些地方还要重新看。这个动作能同时检验列表有没有交代工作依赖、结果范围和待核验的内容。参与者就算一路点对了按钮，也可能写出一份依据不足的交接。

| 要观察的能力 | 记录什么 | 下一步优先检查哪里 |
| --- | --- | --- |
| 找到该处理的工作 | 首次选中是否正确，误开的详情数 | 范围、标题、排序理由 |
| 在变化中认准对象 | 重排前后的目标、实际操作对象 | 焦点、选区和动作绑定 |
| 识别旧结果的限制 | 是否指出缺失样本和对应版本 | 结果摘要与证据关系 |
| 放下再回来 | 首次正确接续的动作，漏掉的判断 | 原位置、草稿与尚未作出的决定 |

做完这一轮，团队可以把交付收在几份很小的材料里。一份清单说明每行是什么、谁还要用它。一张状态表把系统进度与人的处理决定分开。一组前后画面覆盖新消息到达、切换、返回和结果失效。最后留下能被再次执行的验收题目。文章里的练习提供了题目，实际结果需要通过项目走查和使用者验证取得。

如果只能做一次评审，就把开头的第三句话遮住，等所有人看完「已排除」和「检查通过」再揭开。请大家指出现在最先要查什么，刚才那两项结果哪一部分还成立。

我希望一块好的任务面板，在这一刻能帮人说出一句准确的话。

**这次检查只证实了 B26 已被排除。交付前，还要在同一个最终版本上确认 B26 不出现、C38 仍保留。**

---

十三幅配图来自 Microsoft 的 Visual Studio Code 官方文档及版本说明，保留原图和原有标注。不同版本的实验或预览功能、入口及默认设置可能变化，出处见各图图注。资料许可见 [Microsoft vscode-docs](https://github.com/microsoft/vscode-docs/blob/main/LICENSE.md) 和 [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/)。
