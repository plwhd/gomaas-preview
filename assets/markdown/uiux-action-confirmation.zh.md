# UI/UX 设计中的操作确认：什么时候需要二次确认，什么时候应该允许撤销？

作者：李鹏飞  
发布于：2026-12-28  
AI 辅助：Codex  
关键词：操作确认 · 错误预防 · 撤销 · 习惯化 · 可逆性 · Visual Studio Code  
原文链接：https://lipengfei.top/uiux-action-confirmation.html

编辑在一份影展参观指南里，把三处「西馆」全部改成了「东馆」。他发现其中一处不该改，按了一次撤销。屏幕上三处都变回了西馆。现在从文件夹里取出这份指南，作为附件发给同事，对方会读到哪个馆？

在 Microsoft Visual Studio Code（下文简称 VS Code）里，我用两份相同的指南做了测试。从文件夹直接取用，一次读到西馆，另一次读到东馆。差别始于用户从哪里发起替换。两条路径中，恰好有一条会在执行前要求确认。

**当我们准备用撤销代替二次确认时，要先说清楚，撤销能把谁手里的哪一份内容恢复到什么状态。** 如果发现错误时仍来得及完整恢复，可以优先考虑直接执行并允许撤销。如果错误可能在被发现前就影响别人，应该把关键的核对机会放到执行之前。

## 同一份指南，同样三处修改，为什么一次弹窗，一次直接执行

春季影展从西馆迁到东馆。参观指南里有三处旧馆名。展览地点和观众入口需要更新，往届回顾应当保留原文。正文只有八行，足以把每次操作的得失看清楚。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/find.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/find.png" alt="文档内的替换框中，搜索词为西馆，替换词为东馆，第 4、5、8 行有匹配标记" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1　在当前文件里查找「西馆」。右上角的 1 of 3 表示选中了三处匹配中的第一处。请留意第 8 行开头的「上届」。 <a href="assets/article-media/uiux-action-confirmation/find.png">查看原尺寸</a></figcaption></figure>

先用文档右上角的替换框执行「全部替换」。界面直接给出了结果。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/replace.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/replace.png" alt="文档正文中的三处西馆都变为东馆，右上角显示 No results，文件名后出现圆点" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2　执行后，「西馆」已找不到。第 8 行现在写着上届影展在东馆举行。文件名右侧出现了一个圆点。 <a href="assets/article-media/uiux-action-confirmation/replace.png">查看原尺寸</a></figcaption></figure>

圆点表示文件有尚未保存的改动。这次使用手动保存，我从编辑器外读取了文件，磁盘上的三处仍然是西馆。关掉查找框，在正文里按一次撤销，三处一起退回，圆点消失。此时编辑器和磁盘的内容相同。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/undo.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/undo.png" alt="撤销后第 4、5、8 行均恢复西馆，顶部文件名旁重新出现关闭图标" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3　撤销的单位是刚才整次替换。往届回顾恢复了，本来已经改对的两行也退了回去。 <a href="assets/article-media/uiux-action-confirmation/undo.png">查看原尺寸</a></figcaption></figure>

再换一个入口。VS Code 左侧有一个放大镜，可以在整个文件夹里搜索。为了排除文件数量的影响，我从结果里移除了另一份文件，只留下同一份指南的同样三处匹配。仍然选择「全部替换」。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/same.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/same.png" alt="左侧搜索只剩参观指南一份文件，中间对话框询问是否把这份文件中的三处匹配替换为东馆" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 4　这次多了一次确认。对话框给出了替换数量、文件数量和新内容。此刻点 Cancel 可以取消，点 Replace 才会执行。 <a href="assets/article-media/uiux-action-confirmation/same.png">查看原尺寸</a></figcaption></figure>

一种常见的设计解释是「批量操作涉及多个文件，所以要确认」。图 4 提供了一个反例。就算这次只改一个文件，侧栏这条路径仍然会询问。接下来才出现了更有分量的差别。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/workspace.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/workspace.png" alt="侧栏提示已经在一个文件内替换三处，正文三处均为东馆，文件标签没有未保存圆点" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 5　确认替换后，正文和图 2 相同，文件名右侧却没有圆点。单独读取磁盘文件，里面的三处也已经是东馆。 <a href="assets/article-media/uiux-action-confirmation/workspace.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/revert.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/revert.png" alt="侧栏仍显示已替换三处，右边正文均为西馆，文件名后出现未保存圆点" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 6　把焦点放回正文，按一次撤销。左边仍记录刚才完成的替换，右边三行已恢复西馆，标签旁出现圆点。 <a href="assets/article-media/uiux-action-confirmation/revert.png">查看原尺寸</a></figcaption></figure>

图 6 里有三条看起来相互矛盾的线索。左边报告刚才执行过什么，中间显示此刻正在编辑什么，顶部的小圆点说明这份内容还没写回文件。再次读取磁盘，里面仍写着东馆。

| 操作节点 | 文档内替换 | 侧栏替换 |
| --- | --- | --- |
| 执行替换后 | 画面为东馆，文件为西馆 | 画面和文件均为东馆 |
| 回到正文撤销一次 | 画面和文件均为西馆 | 画面为西馆，文件为东馆 |
| 此时直接从磁盘取附件 | 取得西馆版本 | 取得东馆版本 |

以上是手动保存、文件起初无待保存改动、只改一份本地文件时的结果。换成自动保存，检查时机就会影响答案。这里没有实际发送邮件，附件指直接读取当时磁盘上的文件。

从界面能观察到两条路径的行为差异。至于设计团队当初为何保留这个弹窗，单靠实测无法还原。对今天要做类似设计的人，更有用的是看清两条路径分别给用户留了几次核对机会。

在文档中改字，用户还可以读完再决定要不要保存。从侧栏执行这次替换，确认之后文件就变了。假如另一个程序会立刻读取它，刚才省掉的那次保存，恰好也是编辑最后一次可以拦住错误的机会。

## 哪种错误能靠再问一次拦住

请把自己放回图 4。你知道要把西馆改为东馆，眼前写着「将 1 个文件中的 3 处替换为东馆？」你会点什么？

如果你原本只想替换光标所在的这一处，「3 处」可能立刻让你停下来。如果你确信文件里三处写的都是今年的展览，这句话就完全符合预期。即使逐字读完，也很可能同意执行。

唐纳德·诺曼在[《设计心理学》第一卷修订版的序言](https://jnd.org/preface-design-of-everyday-things-revised-edition/)中，专门介绍了第五章对两类错误的区分。结合 Nielsen Norman Group 对[操作失误（slip）](https://www.nngroup.com/articles/slips/)和[判断错误（mistake）](https://www.nngroup.com/articles/user-mistakes/)的分析，前者指计划可行，执行时偏离了计划。后者指用户可能准确完成了计划，计划本身却建立在错误的理解上。

把这一区别带回评审，会改变设计师准备展示的信息。

| 出错经过 | 判断障碍 | 设计选择 |
| --- | --- | --- |
| 想改一处，误按全部替换 | 两个命令容易混淆 | 区分入口，执行前显示数量，执行后支持整次撤销 |
| 以为搜索只覆盖本届展览 | 不清楚当前检查范围 | 在操作旁持续标明范围，让用户能改选 |
| 知道有三处，以为都该改 | 缺少判断例外的上下文 | 展示原句与所属栏目，允许排除个别结果 |
| 当时改得正确，主办方后来又换了安排 | 需要找回过去的内容 | 保留版本，支持比较和有选择地恢复 |

第四种情况属于事后需求变化。把它也记为误操作，团队就可能从「恢复旧版的人很多」得出「保存前应该多问一次」的结论。无论编辑当时多谨慎，都无法从确认框里预见明天的安排。

我会在评审中让提出加弹窗的人补完一句话。「用户原以为……，看到……以后，可能会改选……」图 4 可以填成「原以为只改当前一处，看到共三处以后，可能会取消并改用单次替换」。如果中间只能填「看到系统又问了一遍」，就值得回去查明，用户究竟为什么会做错。

## 预览里哪一行最值得保留

现在把入场券也放回搜索结果。本届参观指南两处，往届回顾一处，入场券一处，共四处匹配。我们希望改对其中三处。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/review.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/review.png" alt="左侧列出两个文件的四处结果，右侧替换预览显示本届展览和往届回顾两组修改，左侧上届那行末尾有叉号" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 7　点开「上届影展」这一条。左边只露出了半句话，右边的替换预览保留了栏目标题、原句和改后的句子。行号旁的减号和加号区分了修改前后。 <a href="assets/article-media/uiux-action-confirmation/review.png">查看原尺寸</a></figcaption></figure>

看图 7 时，可以先遮住右边。左侧有文件名、有数量，还有带删除线的旧字和准备换上的新字。对于想检查「有没有把西馆误写成北馆」的人，这些信息已经很有用。对于想检查「哪些地方必须保留西馆」的人，反倒是右侧一行完全没有改动的「往届回顾」最有价值。

[VS Code 的搜索与替换预览](https://code.visualstudio.com/docs/editing/codebasics#_search-and-replace)给出了逐处检查的机会。这里有个值得迁移到其他界面的视觉设计判断。决定一行内容能否省略时，可以先把它删掉，再问读者能否作出同样的决定。两个字号、间距相同的栏目标题，一个可能只是重复文件名，另一个却决定下面整段能不能改。

接着点左边「上届影展」那条结果末尾的叉号。这个动作把该匹配从当前结果中移除，原文仍然保留。剩余三处可以一起处理。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/reduced.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/reduced.png" alt="搜索列表变为两个文件三处结果，指南仅有地点和入口两项，入场券只剩地点一项" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 8　指南右侧的数字从 3 变成 2，入场券仍为 1。右侧现在预览的是入场券。 <a href="assets/article-media/uiux-action-confirmation/reduced.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/done.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/done.png" alt="替换完成后的搜索侧栏显示两个文件共替换三处，参观指南第 4、5 行是东馆，第 8 行仍是西馆" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 9　执行后，两份文件共替换三处。核对两份文件，入场券和本届指南都改为东馆，上届的记录仍为西馆。 <a href="assets/article-media/uiux-action-confirmation/done.png">查看原尺寸</a></figcaption></figure>

图 4 和图 9 都出现了「三处」。前一次包括了一条不该改的历史记录，漏掉了入场券。后一次恰好符合要求。**数量可以揭示规模异常，却无法证明选对了对象。** 这也是许多后台批量操作里，确认框写得很详细，用户依然会做错的原因之一。

假设要向三位参展者发送布展通知。预期发三个人，界面也显示三人，但有两位参展者同名。再把数字放大一倍，对识别同名者没有帮助。若负责联络的人平时按展位认人，我会在姓名旁并列展位号和参展机构，允许原地移除或补选，保留已经核对过的两人。若联络人一直按邮件地址工作，就应该给他可辨认的地址。设计师需要问清楚，工作人员平时凭什么确认「就是这个人」。

预览也有成本。假如每次都要翻过几百条记录，最后一屏仍然只能靠猜。对此，我会优先把选中条件、例外项和会受到不同影响的分组列出来。例如，「本届参展者」里混入了往届名单，就让人能单独展开那一组。系统只有在拿得到届次字段时才能可靠地这样做。若数据只有姓名，就要在导入名单时保留来源，或者请操作者分批核对。这一处需求会影响数据如何保存，单独调整弹窗宽度解决不了。

## 三个按钮，分别让用户从哪里继续

有些弹窗值得保留，因为用户下达的命令里还缺一个决定。试着只改指南里的展览地点，暂时不动入口，也不保存，然后关闭当前标签。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/close.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/close.png" alt="关闭有未保存改动的参观指南时，出现 Don&#x27;t Save、Cancel 和 Save 三个按钮" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 10　标题问是否保存对「参观指南.txt」的修改。下方说明放弃保存会丢失改动。三个按钮依次为「不保存」「取消」「保存」。 <a href="assets/article-media/uiux-action-confirmation/close.png">查看原尺寸</a></figcaption></figure>

用户说「关闭」，已经交代了要不要继续看这份文件。至于刚才的一行改动要不要留下，单凭关闭动作还不知道答案。弹窗把这两个决定放在一起，给出了三条去路。

选择「保存」，把当前改动写回文件再关掉标签。选择「不保存」，放弃这次编辑，标签也关掉。选择「取消」，取消的是关闭请求，编辑继续保留在眼前。这次实测按 Esc 返回正文后，屏幕上是刚改的东馆，文件里仍是西馆。用户有机会先把入口一并改好。

有时团队为了简化弹窗，希望只保留「确定」和「取消」。试着把它们填回这张图。标题如果叫「是否保存更改」，取消究竟表示不保存并关闭，还是留在这里？把一个按钮删掉以后，有一种后续状态失去了明确入口。按钮数量要从需要保留的出路推导。

再看另一个同样发生在文件上的动作。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/trash.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/trash.png" alt="移除入场券时，对话框写明可以从废纸篓恢复，底部为取消和移至废纸篓，另有不再询问复选框" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 11　在左侧文件列表请求删除入场券。正文说明可以从废纸篓恢复，执行按钮写的是 Move to Trash。此次停在确认步骤，随后取消。 <a href="assets/article-media/uiux-action-confirmation/trash.png">查看原尺寸</a></figcaption></figure>

图 11 中，标题用「删除」对应用户刚刚发出的命令，按钮用「移至废纸篓」说明接下来会发生什么。「可以恢复」和「仍然确认」同时成立。哪怕文件内容能找回，它从原位置消失的这段时间，也可能恰好有人要取用。对于只在本机整理临时副本的人，这个风险又很小。

「不再询问」把设计问题延伸到了下次。假设某项服务既能移到回收站，也能因存储位置不同而只能永久删除。用户在前一种对话框勾了不再询问，能否跳过后一种提醒？我的判断是只有在恢复条件相同的操作上才沿用这个偏好。后台一旦发现原定的回收站不可用，就应停在原处，说明条件变化，重新提供出路。这是设计建议，图 11 没有展示这种异常。

还有一项容易在静态稿里遗漏的决定。打开对话框时，键盘焦点落在哪里？图 11 里「移至废纸篓」周围可见一圈焦点线。若永久删除也沿用同样的焦点安排，习惯连续按回车的人可能直接越过警告。[W3C 的模态对话框指南](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)建议，对难以逆转的最后一步，可以考虑让初始焦点落在破坏性最小的操作上。评审要实际用键盘走一遍，试试回车会执行什么、Esc 能否退出、退出以后还能否找到原先选中的文件。

## 每次都问，用户还有多少机会发现这次不同

假设整理影展材料时，每移除一张临时图片都要点一次「确定」。连续处理了十几张以后，下一项变成了唯一的一份参展名单。弹窗大小、按钮文案、键盘焦点都相同，只有正文中间一句从「可以恢复」变成「无法恢复」。

界面上，警告已经出现。动作上，沿用前十几次熟悉的节奏就能越过它。设计师把变化藏在了最需要停下阅读的那一小段里，同时又给了用户一条完全不必阅读的熟路。

这类现象经常被统称为「警告疲劳」。设计时还可以再区分一下。**习惯化**指反复接触同一种刺激后，反应逐渐减弱。还有一种更容易被忽略的现象，叫作**刺激泛化**。用户对熟悉提示形成的反应，也可能延伸到外观相近的新警告。

Vance 等人在 [2019 年的在线实验](https://www.usenix.org/conference/soups2019/presentation/vance)中考察了普通通知对安全警告的影响。他们观察到，通知和警告的外观相似程度会影响这种迁移。参与者对警告的注意和遵从行为都受到影响。研究还特意区分了泛化与疲劳，结果支持前者。研究对象是安全警告，移到文件管理场景，值得检验的是相似的操作节奏会不会让人漏掉后果的变化。

因此，我会把一串实际任务放到同一张评审稿上。哪些提示只是重复用户刚发出的指令？其中多少次，用户有理由改变主意？哪一次会失去恢复机会？如果一连串低风险操作都可以找回，我倾向于让它们直接完成，集中反馈处理结果，保留撤销入口。到了永久删除，才需要用户停下来核对文件名、数量和后果。

也有产品要求输入对象名称。[GitHub 删除代码仓库的流程](https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository)要求输入仓库名来核对要删除的对象。假如用户打开了两个名称相近的项目，手头还持有一份写着目标名称的工单，这一步给了他交叉核对的机会。若他只照抄弹窗里的名字，输入正确也只能说明两行字相同。至于仓库是否还被别的项目使用，要给出相关项目的信息才有机会判断。

## 说「可以撤销」之前，先走完一次恢复

[Nielsen 的可用性原则](https://www.nngroup.com/articles/ten-usability-heuristics/)把错误预防和用户控制与自由分开讨论。前者要求尽量减少容易出错的条件，后者关心人走错以后怎样退出。两件事可以落在同一个功能里，保护不同阶段的决定。

例如，编辑刚按完替换就发现手滑，最方便的是一次撤销整批改动。但如果他接着改好了票价、开放时间和联系方式，隔天才发现往届回顾被改错，他想保住后面所有正确的劳动。即使撤销记录还在，一步步退回昨晚也会把今天改对的内容一起撤掉。

<figure style="margin:1.5em 0"><a href="assets/article-media/uiux-action-confirmation/recover.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/uiux-action-confirmation/recover.png" alt="时间线中的两条 File Saved 记录，右侧比较第 5 行的西馆南门与东馆南门，菜单包含比较和恢复内容" width="880" height="540" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 12　分两次保存指南，先改展览地点，再改观众入口。打开较早的记录，右侧只有入口这一行不同。菜单提供比较和恢复内容等操作。 <a href="assets/article-media/uiux-action-confirmation/recover.png">查看原尺寸</a></figcaption></figure>

[VS Code 的本地历史记录](https://code.visualstudio.com/updates/v1_66#_local-history)可以保存某一时点的文件内容，并与当前文件比较。为看清两次相邻保存，图 12 把合并记录的时间窗口设成了零。使用其他配置时，相邻的修改可能归到同一条记录里。

图 12 中，如果展览地点应该是东馆，观众仍需从西馆南门进入，较早的版本正好满足要求。假如改完入口后又更新了票价，直接恢复整份旧稿就会带回旧票价。这时对照版本，取回需要的那一行，更容易保住后来做对的事。一个恢复入口好不好用，取决于用户能否辨认旧版本，以及能不能只取回丢失的部分。

再把指南交给负责发送邮件的同事。同样叫「撤销」，在不同时间点能做到的事情差别很大。

| 机制 | 可改范围 | 关键信息 |
| --- | --- | --- |
| 执行前确认 | 在最后一步决定是否继续 | 这次要影响谁，是否还有例外 |
| 预览与修正 | 改掉其中一项，保留其他选择 | 差异、上下文、排除入口和更新后的范围 |
| 延迟执行 | 在等待期内取消尚未完成的动作 | 等待多久，何时生效，取消是否成功 |
| 即时撤销 | 逆转刚完成的一次操作 | 撤销一项还是整批，结果是否已保存 |
| 回收站 | 一段时间内找回被移走的对象 | 保存期限、恢复位置、谁有权限操作 |
| 版本恢复 | 找回过去某一时刻的内容 | 版本差异、覆盖范围、后续改动如何保留 |

[Gmail 的取消发送设置](https://support.google.com/mail/answer/2819488?hl=zh-Hans)提供 5、10、20 或 30 秒的取消时间。这个窗口适合点完发送马上想起忘带附件的情形。等参展者回信指出地址错误，编辑能做的已经变成发更正通知。即使自己电脑里的指南恢复了，也无法靠改文件更新收件人手里的附件。

[Gmail 对删除邮件的说明](https://support.google.com/mail/answer/7401?hl=zh-Hans)给出了另一种时间尺度。普通邮件移入「已删除邮件」后，通常可以在 30 天内恢复，提前永久删除则失去这条路径。帮助页还专门提示，删除的草稿无法从那里恢复。设计规范如果只写「删除后可在 30 天内找回」，套到草稿上就成了一句错误的承诺。

要判断一条短暂出现的撤销提示够不够用，我会对照两个时间。用户最早什么时候有证据发现错误？系统最迟什么时候还允许他独立挽回？如果证据要到第二天对账时才出现，给当天的提示多加五秒帮助有限。更有用的是保留操作记录，让有权限的人第二天仍找得到那批对象。

恢复还涉及其他人。假设同事已经在新地址上补充了交通说明，编辑再恢复旧版，可能顺带抹掉同事的补充。这时需要先比较双方改动，遇到同一处内容有冲突时交给人选择。若通知已发送，就把已送达的对象列出来，让编辑知道哪些人需要补发更正。

## 设计评审时，怎样决定保留哪一步

以一条具体需求收尾。假设展务后台准备加入「批量发送场地变更通知」，产品经理担心误发，建议发送前加一道确认。设计师可以先拿一份样例名单和一封样例邮件开会，按下面的次序做判断。

**先查容易出错的地方。** 请负责发信的人演示一次如何选名单、取附件和核对地址。记录他在哪一步需要对照第二份材料。再查看以往更正通知的原因，区分误点发送、混入往届名单、附件版本过旧。有记录时，把问题次数和相应的操作总次数一起列出来。一天处理上千份草稿和一年只发几次全员通知，不能只按收到的投诉数排序。

**接着判断错误会传到哪里。** 把「选中收件人、生成附件、提交发送、进入发送队列、送达」依次写下来。请研发标出哪一步还可以取消，哪一步只能撤回尚未发出的部分。若选完名单以后系统还会动态加入新报名者，用户确认的名单与实际发出的名单可能不同。此时应当固定已核对的名单，或者把新增和移除的人单列出来，再请用户决定。

**把核对机会留在还能纠正的地方。** 如果主要风险是旧附件，发送页应能直接打开即将发出的那一份，露出展馆、入口和日期。若主要风险是混入往届人员，应显示名单来源和例外分组。核对页已经完整展示这些信息，最后一步也明确写着「向 36 位参展者发送」，它本身就可以承担确认作用。在后面再问一次「确定发送吗」，很难多发现一份过时的附件。

这也符合 [WCAG 2.2 成功准则 3.3.4 的说明](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)。对准则列明的法律承诺、金融交易、修改或删除用户可控的存储数据以及提交测试答案等网页场景，可逆、检查输入并允许纠正、提交前复核确认并纠正，是可选的保护途径。说明中特意排除了要求每次日常保存都弹出确认的理解。这里借用它区分保护手段的思路，具体发信流程仍要按实际后果评估。

**最后把取消和失败也写进验收。** 假设 36 封通知中已有 12 封发出，其余 24 封成功取消。此时只提示「已取消」，编辑可能以为没有人收到通知。更准确的反馈是「已停止发送。12 封已发出，24 封已取消」，并提供已发出名单。系统只知道请求已提交、还没收到结果时，先显示「正在确认发送结果」，等记录返回再更新。已发出和已送达也要分开，避免把系统还不知道的事写成结论。

验证方案时，我会做两版只使用模拟名单的原型。两版都有同样的附件预览、名单核对和明确的发送按钮，其中一版最后多一次确认。让两组参与者分别连续处理几轮普通通知，在其中一轮放入一位同名的往届参展者，另一轮换入文件名相同、入口地址不同的旧附件。轮换异常出现的次序，避免第一次出错后学会的检查方法只影响某一个方案。

观察三个结果。第一，实际有多少次误发被拦住，在哪一步发现。第二，内容完全正确时，多出的步骤造成多少中断和重复检查。第三，部分发送后请求取消的人，能不能独立指出还要通知谁。单看弹窗取消率，一个返回去查了一眼、什么都没改的人，和一个及时换掉旧附件的人，贡献的是同一次取消。

如果两组都能在附件预览里识别旧稿，额外确认只增加了正常任务的停顿，我会删去那一步。若参与者经常在名单核对后无意触发发送，而最后一次确认能拦住这些误触，就有理由保留，同时继续检查按钮位置和键盘触发方式。要是两组都没认出同名者，下一轮该改的是名单里用来辨认身份的信息。

回到开头那份指南。我又从侧栏替换了三处，回到正文撤销，停了两秒。屏幕上写着西馆，磁盘上仍然是东馆。再按一次保存，重新从文件夹读取，才拿到西馆版本。

这就是我会写进验收单的最后一步。**离开操作发生的页面，去下一位使用者取用结果的地方，再核对一次。**

---

*图 1 至 12 均为 macOS 上 Microsoft Visual Studio Code 1.151.1 的实测截图，使用自拟的影展文档和应用内对话框。文中的展务后台与发信测试为设计推演。Used with permission from Microsoft.*
