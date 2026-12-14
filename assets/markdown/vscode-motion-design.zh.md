# 界面动效的设计判断：从 VS Code 的两个转圈图标说起

作者：李鹏飞  
发布于：2026-12-14  
AI 辅助：Codex  
关键词：交互动效 · 状态反馈 · 加载进度 · 平滑滚动 · 可访问性 · Visual Studio Code  
原文链接：https://lipengfei.top/vscode-motion-design.html

在 Visual Studio Code 里运行一次代码检查，窗口里有两个小圈同时在转。一个跟在终端的任务名称后面，另一个挨着左下角的「Building…」。再往左看，错误数已经是 1 了。

既然已经知道有错，为什么还在转？如果两个圈都消失了，能放心交付这份代码吗？

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/badduring.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/badduring.png" alt="VS Code 的终端标题和底部 Building 旁各有一个弧形图标，编辑器第七行有红色波浪线" width="1080" height="646" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1。同一时刻的三条线索。先看第七行，再看终端任务名右边的小圈，最后看窗口左下角的错误数和构建状态。 <a href="assets/article-media/vscode-motion-design/badduring.png">查看原尺寸</a></figcaption></figure>

[查看同一任务从启动到报错的实机录屏](assets/article-media/vscode-motion-design/task.mp4)。也可以先不看结尾，试着在图里找出能回答上面两个问题的证据。

把这里的动效单独拿出来做，很容易把工作理解成画一个合适的图标，规定它转得多快，再做一段从转圈到对勾的过渡。沿着这次操作往后走，会发现最容易做错的地方恰好是那个对勾。它出现在哪里、出现得早了一步还是晚了一步，都可能改变用户对工作结果的判断。

**设计一段动效，先想清楚用户在变化前后需要做什么决定。** 有时人要决定是否继续等，有时要找回刚才读到的那一行，有时要确定手里的文件能不能用。把这些决定放回连续的操作里，才有依据讨论用转圈、进度条、位移，还是干脆让一行字留在原处。

## 一、加载动效、图标动效、界面动效怎么分

把图 1 里的小圈交给三位设计师整理素材，一位可能把它存进「加载」，一位存进「图标」，另一位收在「界面反馈」。三个文件夹都说得通，因为他们用的是三种分类方法。

「加载」说的是事情进行到了哪一步。打开一份还没取回来的文档，用户在等内容。运行一次检查，文档明明已经打开，用户在等结论。两个地方都能画旋转的小圈，后一个过程叫「检查中」更准确。写对这个动词很重要。它提醒设计师，用户眼前的文档仍有价值，未必需要把它盖起来。

「图标」说的是谁在动。一个小图标可以持续旋转表示任务还在进行，也可以只动一次，交代面板从收起变成展开。它还可以在按下时略微缩小、松开时恢复，让手指得到回应。这三种变化可以由同一个组件实现，结束的条件却完全不同。松手就该结束按压反馈，展开以后箭头要保留新方向，任务还没返回结果时则不能因为动画文件播完了就宣布成功。

「界面动效」有时泛指屏幕上的一切动态变化，团队讨论时也常把它缩小到面板展开、列表重排、页面切换这些涉及空间的变化。遇到这种说法，可以接着问一句，变化前后，用户需要认出哪一个东西仍然是刚才那个？如果能指出来，就有了一条值得跟踪的运动路径。

下面按用户此刻的问题重新整理一遍。同一段操作可以先后经过好几行。

| 用户心里的问题 | 常见做法 | 动起来能补充什么 | 静止后应该留下什么 |
| --- | --- | --- | --- |
| 刚才点到了吗 | 按钮按压、拖动跟手 | 输入和反应之间的联系 | 可继续操作或已受理的状态 |
| 还在处理吗 | 旋转图标、不定进度条 | 等待期间持续可见的活动提示 | 任务名称和当前阶段 |
| 做到哪里了 | 有明确总量的进度条 | 前后两次进度的差异 | 已完成量、总量或剩余量 |
| 刚才看的东西去哪了 | 展开、滚动、重排 | 同一对象在两个位置之间的关系 | 新位置、选中项或阅读位置 |
| 这次操作怎么样了 | 勾叉切换、短暂强调 | 引导注意力回到发生变化的地方 | 结果、对象和能采取的下一步 |
| 这件事值得庆祝吗 | 完成里程碑时的一次性表现 | 表达情绪，区分普通完成和特殊时刻 | 可以回看的成果和继续入口 |

还有一个很实用的分法，按时间由谁控制。拖动滚动条时，进度跟着手走。松开后面板归位，界面自己走完一小段。检查代码时，结束时刻由任务决定。把三者都交成一段固定两秒的视频，研发就得自己猜，手停在中间怎么办，用户突然反向怎么办，任务十秒后才结束又怎么办。

这也是练习动效最省力的起点。选一个熟悉的动作，先各画一张开始和结束的静态图，再试着遮住中间所有帧。若两张图已经足以判断结果，就继续追问中间那段时间有没有等待、有没有东西要跟踪、有没有注意力需要转移。三个问题都答不上来时，可以先保留直接切换的版本，用它做比较。

## 二、为什么已经有一个错误，检查还要继续转

回到那份只有几行的文件。第一行定义了一句问候语，括号里的 `string` 表示它需要一段文字。第五行准备的却是一组数字。第七行把这组数字交给问候函数，编辑器在 `user` 下面画出了红色波浪线。可以把它想成一张要求填写姓名的表格，收到了一串不合格式的内容。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/before.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/before.png" alt="启动任务之前，VS Code 编辑器第七行的 user 已有波浪线，底部显示一个错误" width="1080" height="646" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2。还没有运行这次检查。左下角已经有一个错误，终端尚未展开。 <a href="assets/article-media/vscode-motion-design/before.png">查看原尺寸</a></figcaption></figure>

这张图补上了开头缺少的时间顺序。编辑器在输入过程中就能提供诊断，我随后又主动运行了一次任务，让另一个检查过程对保存的文件给出结论。对这次实测而言，第一条诊断先出现，第二个过程才开始。即使它们最后指向同一个错误，先看到一个问题，也不能替后面的检查宣布结束。

这一区别放进需求评审里，很容易被一句「点击后显示加载」掩盖。究竟在等文件打开，等编辑器找到第一个问题，还是等这次任务完整退出？三个定义会让转圈出现在不同位置，也会让它在不同时间消失。把第一个错误当成结束条件，剩下的检查可能还在继续。把所有红线消失当成结束条件，一份确实存在错误的文件就可能让图标永远转下去。

可以试着把需求写成一句更具体的话。用户启动检查以后，在这次任务尚未结束的时间里，即使继续阅读代码，也能知道检查在进行。任务结束后，用户可以回到这次检查，找到结果。如果失败，还能找到值得先看的位置。

这句话里有两个观察距离。盯着终端的人想知道「这一项还在跑吗」，任务名旁边的旋转图标能把动作和对象绑在一起。继续在编辑器里工作的人，关注点可能已经离开终端。窗口底部的提示给了他另一个查看活动的地方。把终端面板收起时，放在面板里面的标记会跟着离开视野。由此看，评估第二个图标的价值，要把视线从两处同时可见的截图移到用户会切换工作区域的过程里。

这里也有取舍。窗口很小、任务很短、终端一直展开时，两个同时旋转的标记能提供多少额外信息？如果还有下载、同步和索引同时进行，左下角再排三个转圈，用户又怎样判断哪一个和眼前的错误有关？这时，一个能进入任务列表的汇总入口可能更有用。代价是查看某一项多了一步。要不要付这一步，取决于用户需要频繁核对具体任务，还是偶尔确认后台有事在做。

VS Code 给扩展作者的[状态栏指南](https://code.visualstudio.com/api/ux-guidelines/status-bar)提到了用旋转图标呈现后台活动，[通知指南](https://code.visualstudio.com/api/ux-guidelines/notifications)则建议尽可能在相关区域展示进度，谨慎使用全局通知。把两条建议放在一起，可以得到一个布局判断。先在事情发生的地方说清楚它属于谁，再看用户离开那里以后，是否仍然需要知道它在继续。第二处提示要有自己的读者和时机。

还有一个容易忽略的细节。此次记录里，两个图标的旋转周期都是 1.5 秒。这个数只说明图形转一圈需要多长时间。让小圈加速一倍，检查工作一行也不会少。即使执行检查的进程已经失去响应，只要绘制界面的部分还能刷新，圈仍有可能继续转。对一个等得有点久、准备判断是否需要重试的人，最近一次得到的输出、正在检查的文件名、可用的终止入口，都比把圈转得更急有用。

## 三、设计结束的那一刻，要看用户下一步去哪里

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/badfinish.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/badfinish.png" alt="任务结束后终端显示 TS2345 和退出码 2，任务标题后出现叉号，窗口底部不再显示 Building" width="1080" height="646" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3。第一次检查结束。右侧的圈换成叉号，底部的构建提示退场，错误数仍然是 1。 <a href="assets/article-media/vscode-motion-design/badfinish.png">查看原尺寸</a></figcaption></figure>

这张图里，两个小圈都完成了工作。现在用户最需要的动作变成了定位。终端里有一长串文字，最可用的几部分是文件名、括号里的 7 和 37、错误编号，以及「数字数组不能传给需要文字的位置」这个原因。它们分别帮助人找到文件、找到行列、检索同类问题、理解该改什么。

如果把这段体验做成一个漂亮的失败动画，播完两秒就恢复成原来的运行按钮，会丢失什么？一个正好盯着按钮的人知道失败了，却还要自己找错误。一个回到窗口稍晚的人，连有没有跑过都未必能确认。两个问题的解决办法不同。前者要有从结果通往问题的路径，后者需要结果能留到他回来。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/problems.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/problems.png" alt="VS Code 的 Problems 面板列出 greeter.ts 的问题，末尾标明第七行第三十七列" width="1080" height="646" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 4。切到「问题」面板后，文件、原因和行列出现在同一条记录中。 <a href="assets/article-media/vscode-motion-design/problems.png">查看原尺寸</a></figcaption></figure>

再看一个容易漏掉的分岔。第七行在报错，我改的却是第五行。红线指出了不匹配暴露的位置，给变量赋值的地方才是这次决定修改的位置。动效如果只追求「准确地把视线吸到红线那里」，很可能做完了一半。用户接下来还得在相隔几行甚至几个文件的地方来回核对。持续闪烁的强调会反复把视线拉回已经读懂的地方。

一个更合适的分工是，位置刚变时给一次足以察觉的提示，随后交给能随时回看的行号、波浪线和问题条目。要不要再次强调，取决于用户是否主动从列表重新定位，或者诊断本身发生了值得重新阅读的变化。人在附近敲一个字、系统又检查了一遍、同一个错误被重新送达，都不必自动获得一次新的视觉强调。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/fixed.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/fixed.png" alt="第五行已改成 Jane User，问题面板显示当前没有检测到问题" width="1080" height="646" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 5。修改并保存以后，编辑器里的诊断清空了。此时还没有第二次运行刚才的检查任务。 <a href="assets/article-media/vscode-motion-design/fixed.png">查看原尺寸</a></figcaption></figure>

这是整条流程里最值得停下来的画面。假如需求写的是「问题数归零，播放检查通过的动画」，这一刻就会出现一次令人愉快的误报。编辑器有充分理由显示当前没有检测到问题。至于刚才失败的那次任务，它仍然以失败结束。新的文件得交给新的检查，才能得到新的任务结果。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/goodfinish.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/goodfinish.png" alt="重新运行检查后，终端的 TypeScript Check 任务名旁出现静止的对勾" width="1080" height="646" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 6。重新运行同一项检查后，任务名旁出现了对勾。把它和图 3 的同一位置对照看。 <a href="assets/article-media/vscode-motion-design/goodfinish.png">查看原尺寸</a></figcaption></figure>

做动效交付时，可以在对勾旁补上三个平时不会画在界面上的信息。它属于哪一个任务，针对哪一份内容，依据哪一次回报出现。放在这个例子里，就是第二次运行的类型检查、改成文字并保存后的文件、这次进程成功结束。产品不一定要把三个字段全部展示出来，设计和研发却需要对它们达成一致。

再想远一步。用户启动检查以后又改了一个字，上一份文件的成功结果此时刚刚回来。直接在任务历史里给上一轮打勾，说得通。直接在当前文件旁播放「已通过」，就把同一条事实扩大了。如果界面承诺的是当前文件已经通过，产品还得知道文件有没有变化。拿不到这个信息时，把文案收窄为「上次检查通过」，把入口留在任务上，反而更准确。

到这里，设计判断已经影响到产品要保存哪些信息、成功可以承诺到哪一步。它发生在画第一条运动曲线之前。

## 四、同样是等待，什么时候用转圈，什么时候用进度条

假设你准备下班，电脑上还有一份资料没下载完。一个旋转的图标能告诉你任务仍处于活动状态，却很难帮你决定是合上电脑，还是再等一会儿。把问题换成「这份文件还差多少」，进度条就有了比转圈更具体的用途。

下面四张图来自 Chrome 的下载记录页。为了稳定地观察暂停和恢复，我在本机以受控速度传输一份公开的 TypeScript 文件。网页没有自制下载组件，图中从文件名到进度条都来自浏览器自己的下载管理界面。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/download.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/download.png" alt="Chrome 下载记录显示已下载 56.2 KB，共 214 KB，还剩 8 秒" width="810" height="328" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 7。横条走了大约四分之一。上方同时给出速度、已接收量、总量和预计剩余时间。 <a href="assets/article-media/vscode-motion-design/download.png">查看原尺寸</a></figcaption></figure>

图里有四个数字，各自支持一个判断。214 KB 说的是这次任务有多大，56.2 KB 是已经收到多少，18.8 KB/s 是当时的传输速度，还剩 8 秒则是根据进展作出的估计。把剩余量除以当前速度，大致能算出这个时间。速度一变，预计时间也会变。进度条往右走，剩余秒数却增加，在传输减速时完全可能同时发生。

这说明「还剩多久」和「已经做了多少」要分开设计。前者适合帮人安排时间，后者适合让人确认已有进展。网络不稳定时，如果只有一个频繁改口的倒计时，用户很难看出文件其实还在增长。保留已接收量，就多了一种独立判断进展的依据。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/paused.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/paused.png" alt="同一文件暂停后，进度条停在原处，速度为 0 B/s，文字显示已暂停" width="810" height="328" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 8。仍然是 56.2 KB。图 7 和图 8 中的蓝色横条几乎一样长，操作含义已经变了。 <a href="assets/article-media/vscode-motion-design/paused.png">查看原尺寸</a></figcaption></figure>

暂停是个很好的设计练习。试着只留蓝条，盖住文字。一个主动暂停的任务、一段暂时没有新数据的网络传输、一个已失败但可以重试的任务，都可能停在四分之一。仅凭「不动了」，读者没法决定继续等、主动恢复，还是检查网络。

这张图里还出现了文件名删除线。单看删除线，有人可能把它理解为文件已经取消。旁边明确写出「已暂停」，就能把解释范围缩小。设计评审如果只把下载中的图标和暂停后的图标放大看，很容易把注意力花在笔画、颜色和动势上。退回正常尺寸，读一遍整行，再问能不能恢复，才知道哪条信息真正解决了问题。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/resumed.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/resumed.png" alt="恢复后的 Chrome 下载记录显示已接收 114 KB，共 214 KB，还剩 5 秒" width="810" height="328" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 9。从这条记录的更多操作中恢复下载。已接收量增加到 114 KB，蓝条超过一半。 <a href="assets/article-media/vscode-motion-design/resumed.png">查看原尺寸</a></figcaption></figure>

恢复以后，这条记录的已接收量从 56.2 KB 增加到了 114 KB。要判断下载有没有从头开始，还得看刚恢复时的数字有没有归零。单看图 9 的终点，无法还原途中发生了什么。如果底层只能重新开始，界面就应该解释为什么要从头下载，给用户机会重新决定。把进度条从旧位置平滑地补到新位置，很可能掩盖了真实代价。尤其在下载大文件时，保留了多少工作量会影响人是否愿意再试一次。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/saved.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/saved.png" alt="Chrome 下载完成后显示蓝色文件名和文件夹入口，进度条与倒计时已经消失" width="810" height="328" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 10。文件已经下载完成。原来的进度区域让出了空间，文件名和在文件夹中查看的入口留了下来。 <a href="assets/article-media/vscode-motion-design/saved.png">查看原尺寸</a></figcaption></figure>

做一段从 99% 涨到 100% 的收尾动画，能带来视觉上的完整感。图 10 给出了另一个结束标准。用户现在可以去找这份文件了。假如字节已经收齐，还要等解压、校验或写入，产品就要决定进度条究竟代表「传输」还是「准备可用」。前者可以在传输结束时走满，随后明确交代下一个阶段。后者需要把后续工作也算进去，否则用户面对的就是一条已经走满、仍然不能操作的进度条。

[IBM Carbon 的进度条指南](https://carbondesignsystem.com/components/progress-bar/usage/)区分可确定进度和不确定进度。实践里最难的往往是判断手里的数字值不值得画成比例。检查一百份文件，处理完五十份，当然可以写「已检查 50 份」。若剩下五十份里有几个特别大的文件，做完一半的件数和用掉一半的时间就相差很远。进度条旁写清单位，比单独显示「50%」更诚实，也更有解释力。

### 骨架屏适合解决另一种等待

还有一种常被放在加载动效素材库里的形式，叫骨架屏。它用几块静态或带明暗变化的占位区域，先把即将出现的标题、图片、正文的位置留出来。它最有用的地方在于，内容陆续到达时，用户大致知道东西会落在哪里，已经能读的部分也不必频繁搬家。

用下载记录来想这个问题。初次打开一个内容结构已知、数据尚未返回的列表，预留几行位置有意义。图 7 已经有文件名、总量和操作入口，若每次刷新进度都把记录换回闪动的灰块，用户反而要重新找文件。此时最合理的变化可能只涉及一截蓝条和几个数字。页面的其他部分越稳定，越容易比较。

再做一个删减实验，把骨架上的扫光去掉，保留占位。如果内容出现时布局依然稳定，说明刚才那项收益主要来自空间预留。是否还值得加一层循环扫光，要看用户会不会把静态占位误认成空白、旁边有没有更明确的加载信息，以及这片区域会不会长时间占着阅读视野。对一个包含十几张卡片的列表，这项判断应该放在整屏里做。

## 五、从一个小图标到整条下载流程

图 7 到图 10 都有一个前提，用户已经打开下载记录，愿意把注意力放在文件上。换到另一种常见情形，下载刚开始，人还在读发起下载的那篇文章。此时如果把速度、大小、预计时间和一组操作按钮全部展开，就把一个顺手做的动作变成了页面主任务。

Chrome 团队在[桌面下载体验改版说明](https://blog.chromium.org/2023/08/redesigning-chrome-downloads-to-keep.html)里介绍过另一处界面。下载在进行时，地址栏旁的动态图环提供一眼可见的进展。完成时，下载面板可以自动展开，随后收起。团队还提到，他们根据早期反馈调整了自动展开的频率，并提供了关闭自动展开的选择。这里说的是浏览器工具栏，和前面实测的完整下载记录页互为补充。

为什么完成时反而可能需要比进行中更明显的变化？因为此时第一次出现了一个新的、值得立即采取的动作。等着打开文件的人可以开始阅读了。对他而言，省掉寻找文件的过程很有价值。对刚刚下载一份参考资料、准备晚点再看的人，同一个自动展开的面板则可能正好挡住下一段文字。

两个用户可以是同一个人，甚至只隔了几分钟。第一次下载表格是为了马上填，第二次下载附件是为了归档。若只按「新手喜欢明显反馈，熟手喜欢安静」来分组，很难解释同一个人的两种期待。更有解释力的变量是，下一步依不依赖这个结果，以及短时间里会收到几次同类结果。

这给图标动效提出一个具体的先后关系。刚发起下载时，要让人知道任务去了哪儿。下载期间，小图标可以承担低干扰的进度提示。任务完成时，根据用户是否需要立即接手，短暂提高提醒强度。等用户主动查询，完整记录再给出文件名、时间和操作。每一处都展示一遍全部信息，会把同一件事情反复推回人眼前。

### 图标变化时，先分清它在说状态还是动作

一个方块用作「停止」按钮，通常表达按下之后会发生什么。任务旁一个叉号却可能告诉你之前发生了什么。图 3 里，叉号紧挨着任务名，同一行最右边还有关闭面板的叉号。图形近似，所指的时间一个朝过去，一个朝未来。只把叉号做得更生动，不能解决读者究竟该不该点它的问题。

做这类设计时，可以请同事分别替两个图标补一句话。若读出来是「这次检查失败」，它应该和任务结果放在一起，有需要时提供查看原因的入口。若读出来是「关闭面板」，它得有清楚的点击区域、悬停提示和键盘焦点。两者确实需要合并时，也要能说清点击结果。例如失败标记可以打开详情，点击以后却不该意外关掉证据所在的面板。

再看播放和暂停之间常见的图标变形。正在播放时，按钮上的两条竖线通常告诉人下一步可以暂停。把三角形过渡成两条竖线，可以交代这个位置换了动作。可刚点播放时，内容也许还在缓冲。此时如果已经允许用户取消播放意图，显示暂停有道理，旁边仍需说明正在缓冲。若根本不接受第二次输入，图标提前变成暂停，就做出了暂时兑现不了的操作承诺。

对这类小图标，最有效的检查时刻往往是动画播到一半。用户第二次按下去，系统按哪个动作处理？图形还在变形，能操作的区域有没有跟着缩小？用键盘把焦点停在这里，按钮的名称有没有随可执行动作一起改变？如果这些问题没有答案，逐帧打磨两条线如何旋转，帮助就相当有限。

## 六、界面转场的价值，可以用一行文字来检验

转圈和进度条都在讲时间。接下来换一段没有网络请求、也没有后台任务的动效。打开 VS Code 里的一份长文档，读到第十三行，按一次向下翻页键。请先记住这一行开头的单词「Licensor」。

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/smoothbase.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/smoothbase.png" alt="VS Code 打开的许可证文本中，第十三行以 Licensor 开头，接近窗口底边" width="955" height="528" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 11。翻页前。第十三行占了两行显示空间，插入点停在单词前。 <a href="assets/article-media/vscode-motion-design/smoothbase.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/middle.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/middle.png" alt="平滑滚动中间帧，第十三行移到窗口中上部，第十五行的大段正文已进入视野" width="1910" height="1056" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 12。平滑滚动中的一帧。标题栏和文件标签没有跟着正文一起移动。 <a href="assets/article-media/vscode-motion-design/middle.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/vscode-motion-design/arrive.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/vscode-motion-design/arrive.png" alt="翻页结束后第十三行在视口上方，插入点移到第十八行" width="955" height="528" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 13。翻页后。第十三行仍在视野内，光标已经到了第十八行。 <a href="assets/article-media/vscode-motion-design/arrive.png">查看原尺寸</a></figcaption></figure>

可以分别看两段很短的实机记录，先看[即时跳转](assets/article-media/vscode-motion-design/instant.mp4)，再看[平滑滚动](assets/article-media/vscode-motion-design/smooth.mp4)。两次从同一位置向下翻一页，窗口宽度、文字换行方式和最终落点相同。读的时候只做一件事，接着「Licensor」那一段往下读。

即时跳转把新位置直接交给了读者。要接着读，得在新画面里认出刚才那段文字。平滑滚动多给了一条线索，原来接近底边的段落往上移动，下面的新段落从同一方向补进来。即使来不及看清途中的每个字，读者也有机会沿着方向找到原来的段落。这个过程中，左边的行号和上方固定的文件名各有用处。前者跟着内容移动，后者表明自己仍在同一份文档里。

图 13 还揭示了一个容易忽略的问题。若只检查翻页完成后光标是不是可见，这次操作已经通过验收。但读者想接回的内容在第十三行，光标停在第十八行。文本编辑里，阅读位置和输入位置可以相隔很远。只用光标落点衡量动效是否有效，就漏掉了阅读这件事。

这也是为什么要比较「从按键到继续读对下一句」需要多久。即时跳转很快交出了画面，之后可能要花一些时间寻找。平滑滚动占用了一段时间，却有机会减少重新寻找的时间。这两段时间还可能重叠，人可以在运动中开始定位。设计师如果只拿秒表量动画有没有超过某个数值，就没有量到真正想改善的工作。

Christian Klein 和 Benjamin Bederson 在 CHI 2005 的[《Benefits of Animated Scrolling》](https://www.cs.umd.edu/~bederson/images/pubs_pdfs/p1965-klein.pdf)中，比较了无动画以及 100、300、500 毫秒的滚动过渡。参与者要朗读不同排版的文字，还要在符号文档里计数。研究报告里，阅读和符号任务取得最大平均用时改善的条件不同，分别出现在 300 和 500 毫秒。值得借用的是他们把读、数和出错都放到了评价里。直接把其中一个毫秒数写进所有界面的规范，会丢掉这个实验最重要的条件差异。

### 什么时候应该放弃这条运动路径

把刚才的目标改成「去第八百行看一个明确的错误」。中间七百多行和当前判断几乎没有关系。若让每行都按可追踪的速度经过屏幕，用户要为无关内容等待。若把整段路程压进原来一次翻页的时间，满屏文字又会快速掠过，连起初想追踪的那一行也很难认出。

这时我更愿意直接到达目标，让文件名、目标行、所在函数和返回入口承担定位工作。到达时如果需要提示，把变化放到目标行附近。近距离翻页借助相邻两屏的共同内容，远距离定位借助目的地的标识和可返回性。两者都在解决迷路的问题，所需的证据完全不同。

还有一种情况容易被单次演示漏掉。按住翻页键时，用户可能正快速寻找一段很显眼的标题。如果每个按键都排队等前一段过渡播放完，松手以后页面还在走。界面逐次兑现了收到的指令，却让人失去了停在目标附近的能力。测试这类动效，至少要连按、突然松手、马上反向各试一次。观察最后一次输入能否及时改变运动，往往比讨论第一次起步够不够柔和更有收获。

## 七、时长和缓动到底怎么定

第一次给研发标注动效，最常卡在「写多少毫秒」。可以先在时间线上标四个点。用户按下按钮，界面承认收到操作，任务给出真实结果，用户能做下一步。最后再把动画放上去，看看它跨过了哪几个点。

比如点击检查，按下的反馈可以立即发生。系统受理以后，入口要能反映是否允许再发一次。检查花多长时间由任务决定。完成的消息一到，结果和下一步应该及时可用。最后的对勾即便还在绘制，用户也已经有理由打开报告。把这几件事分别标出来，常常能发现设计里多出了一段等待，系统早已做完，界面还要求人看完一段表演。

### 短任务闪一下，长任务又怕人等急了

同一个检查，有时很快返回，有时要等一阵。所有请求一开始就出现大面积加载层，短任务可能让整个界面闪一下。反过来，所有反馈都等一会儿再出现，手快的人可能以为第一次没点中，又按了一次。

可以把「收到操作」和「需要持续等候」拆开。入口立即给出小范围回应，重复提交是否允许也在这时确定。较明显的等待提示可以稍后出现。如果它出现之前结果已经回来，就直接呈现结果，并撤销还没执行的显示计划。否则很容易出现一种怪现象，对勾先出来，过一会儿转圈反倒补上了。

要给这段延迟选一个起点，可以请研发拿出同类任务从受理到返回的耗时分布，尤其看看首次启动和反复执行之间差多少。再在常用设备上回放短、中、长几种真实过程。短的那组检查是否出现一闪而过的空白，中间那组检查是否容易连点，长的那组检查是否看得出事情还在继续。没有数据时也能先做这三种条件的走查，把参数标为待验证。整站统一一个延迟值，解释不了为什么保存一句话和首次打开一个大项目要同样处理。

如果等待提示已经出现，结果恰好紧接着返回，是否要强制让它多转一会儿，以免显得突兀？先看突兀来自哪里。按钮忽然变宽，把旁边的操作顶开，又立刻缩回，问题可能主要出在布局。预留图标的位置、固定按钮宽度，往往就能去掉这次跳动。给转圈额外加一段最低展示时间，付出的是每个碰巧落在这个区间的用户都要多等一会儿。

### 缓动改变的是时间如何分配

把一块面板从收起到展开的路程等分成四段。如果在整个过程中都以相同速度运动，每段路程的用时就一样，这叫线性变化。若开始走得快，快到目的地时逐渐放慢，叫减速缓动。两者可以在同一时刻到达，读者在前半段看到的内容却很不同。

以底部「问题」面板为例，下面是一种设计推演。用户想看错误，面板开始出现时可以较快交代它从哪里来，接近最终高度时放慢，给眼睛一个稳定的落点。可如果整片代码在每一帧都重新排版，刚才读到的行在反复变化，就应该先减少大范围重排。把同一段位移调得更柔软，解决不了阅读位置被多次改变的问题。

旋转图标则是另一种情况。它每转一圈都要接回起点。若照搬面板到达时的减速，以接近静止的速度收尾，再突然加速，人可能每隔一圈就感觉任务顿了一下。若确实要表达分阶段推进，节奏变化可以有用。单纯表示持续活动时，先试匀速循环，再检查接缝能不能被察觉，更容易判断。

[Carbon 的动效规范](https://carbondesignsystem.com/elements/motion/overview/)把日常操作中强调效率的动效和更富表现力的动效分开讨论，也区分进入、退出和界面内移动的曲线。借用这套规范时，我会先选一个一天会反复遇到的操作，再选一个很少发生的成果时刻。前者连续做十次，检查有没有十次都被迫看的部分。后者在庆祝结束后再打开，检查成果是否仍然找得到。这样比给整个产品贴上「活泼」或「专业」的标签更容易定下尺度。

## 八、减少动态效果以后，用户靠什么完成同一件事

有人通过跟随文字移动找回上一段，也有人会因为大幅滚动感到不适。如果产品把继续阅读的唯一线索放在那条运动路径里，一旦关闭动画，就很难兼顾这两类需要。

VS Code 提供了工作台级的 `workbench.reduceMotion` 设置，官方在[版本说明](https://code.visualstudio.com/updates/v1_66)里解释了跟随系统、开启和关闭的选择。另外，编辑器还有一个控制平滑滚动的独立设置 `editor.smoothScrolling`。我分别调整了这两个条件，再回到刚才那一页。

先把工作台的减少动态效果设为关闭，只改变编辑器的平滑滚动选项。开启平滑滚动时，能看到图 12 那样的中间画面。关闭时，这次采样只记录到起点和终点。再回到平滑滚动开启的条件，只把工作台的减少动态效果设为开启，仍然记录到了文字经过多个中间位置。这个差异值得特别写进测试用例。仅仅确认偏好设置已经打开，不能回答一段具体的运动还在不在。

对照图 11 和图 13，可以找到几条不依赖运动的线索。相邻两屏保留重叠的文字，左侧行号跟随内容，当前输入行有底色，文件标签留在原处。假如还想改善连续阅读，可以比较多留一行上下文和少留一行的区别。多留能增加识别机会，也会减少每次翻页新读到的内容。这个取舍可以通过读一段、翻一页、接着读来检验。

等待反馈也要做同样的替换。把旋转图标停在半圈，剩下的形状可能像一个残缺的圆。留下「正在检查 greeter.ts」，完成时换成「检查失败，查看第 7 行」，用户依然能理解过程和下一步。下载量也可以直接更新数字，不必让每次跳动都带一段滚动数字的特效。减少运动时要逐项找回原先由运动传递的消息。

做网页时，有三条容易混在一起的可访问性要求，分开读更有用。

[WCAG 2.2 的 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)是 AAA 级，涉及由交互触发的运动动画。除非运动对功能或传达信息必不可少，应允许停用。用它审视翻页，可以问，关闭那段位移以后，能否到达同一个位置并继续阅读。

[2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)是 A 级。对于自动开始、持续超过五秒、与其他内容并列呈现的移动、闪烁或滚动信息，除必要情形外，需要给出暂停、停止或隐藏的办法。自动更新的信息另有条件，不能把五秒直接套过去。拿下载举例，停止一段装饰性的扫光和暂停文件传输会带来完全不同的后果。用户可能只想安静地看正文，同时让下载继续。

[4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)是 AA 级，关注状态消息能否通过程序识别，让辅助技术有机会在不移动焦点的情况下传达它。页面里一个图环转得很明显，使用读屏软件的人未必知道刚才发生了什么。反过来，每收到一点数据就播报一次，也可能盖过正在阅读的内容。需要把开始、可操作的变化和最终结果挑出来，放回实际朗读顺序里听。

这三条针对网页。借它们检查桌面软件时，可以把问题带过去，分别操作键盘、系统偏好和辅助技术，记录真正发生的变化。只凭几张截图，无法给出读屏体验的结论。

## 九、怎样交付一段可以评审、可以验收的动效

如果交付物只有一段顺利完成的录屏，团队看到的是一次碰巧按预定顺序发生的过程。动效越依赖外部任务，越需要补上顺序被打乱时的规则。下面用开头的检查任务整理一份交互说明示例。前四行取自刚才的操作，第五行补上一次需要另行验证的中断情形。

| 发生的事 | 用户需要知道什么 | 动效和静态信息如何分工 | 验收时查什么 |
| --- | --- | --- | --- |
| 启动检查 | 哪个任务已受理 | 任务名旁表示活动，底部提供后台线索 | 已存在的错误不会被误当成新任务的结论 |
| 检查失败 | 哪一步失败，去哪里改 | 停止旋转，留下失败标记和可定位的输出 | 离开再回来，仍能找到这次失败的原因 |
| 修改并保存 | 当前诊断发生了什么变化 | 更新错误数与问题列表 | 诊断归零不会替刚才的任务打勾 |
| 再次运行成功 | 哪一轮检查通过 | 结束活动提示，在对应任务旁显示结果 | 成功结果对应正确的文件和运行记录 |
| 中途请求终止 | 请求已收到，还是任务已结束 | 必要时保留「正在停止」，确认后给出终止结果 | 正常结束与终止请求碰在一起时，按实际结果显示 |

最后一行通常比成功动效更能暴露需求缺口。用户按下停止，系统先收到了请求，随后才有机会结束进程。在这段间隔里，检查也可能自己跑完。若设计用「停止按钮按下」直接触发「已取消」，用户会以为刚才没有生成结果。若系统其实已经生成报告，他就可能白白再跑一遍。

要解开这个问题，设计师可以拿着表去问研发，产品能不能区分收到请求和实际终止，能不能识别返回结果属于哪一次运行。再和产品经理决定，当两件事几乎同时发生时，用户最需要保留的证据是哪一份。技术上只能确认「停止请求已发出」时，文案就停在这一层。等有了最终结果，再结束等待。这种讨论直接决定界面能说什么，也决定动画何时可以安全退场。

下一步再补视觉细节。把图标出现前后的占位、持续运动的周期、成功和失败各自的静态图、动画中途再次操作的行为、减少动态效果时的替代方式放在一起。对面板和滚动，额外标出哪个对象保持不动、哪个对象跟随输入、反向时从哪里接着走。这样即使演示视频没能打开，接手的人也知道该实现什么。

### 评审时不要只问哪一个更顺滑

第一轮可以拿图 5 做一次判断题。先让参与者看完一次失败，再看到修正后的空问题列表，问「如果现在要交出这份文件，你还想确认什么」。记下对方主动寻找的证据。若许多人把空列表理解为已经重新检查过，优先改的是诊断和任务结果之间的关系。放大成功图标很可能让误解更牢固。

第二轮观察中途离开。让人开始下载后继续读一段文字，之后找到文件。记录完成提示有没有遮住正在读的句子、用户回来时能否找到记录、有没有再次发起相同下载。单独看「完成提示的点击率」会偏爱更醒目的方案，甚至可能把为了关掉干扰而发生的点击算成收益。把阅读是否中断和文件是否顺利找到放在一起，才能判断这次打断值不值得。

第三轮回到翻页。选长度和难度相近的两份材料，让不同参与者交换体验两个版本的先后顺序，避免第二次因为已经读过就显得更快。记录从翻页到正确接读的时间，分开记下漏读、重复读和反向滚动，也询问是否不适。有人更喜欢即时跳转，有人更容易跟随短距离移动，这些差异值得保留，尤其在决定默认值和个性化选项时。

这些是可以实施的验证方法。前面实机记录能确认界面发生了什么，至于哪一种处理更适合目标用户，还需要看人在任务中做出的判断。初学时即使暂时没有条件组织正式测试，也可以先给自己留一道有答案的题，再开产品核对。比如看完图 1，写下「圈停下来以后，我要去哪里区分成功和失败」，然后再看图 3 和图 6。

我会把这个练习留到每次动效评审的最后。关掉播放，等画面完全静止，想象自己刚从别处回来。两个小圈都不见了，能不能从任务旁的叉号找到错误，从文件名回到修改处，从下一轮的对勾确认这次检查已经通过？把这条路走一遍，就能替开头的两个小圈划出职责。它们负责告诉人检查还在进行。判断能不能交付，要看圈停下来以后，界面留下了哪一次检查、哪一份文件的结果。

### 配图与材料

图 1 至图 6、图 11 至图 13 和三段录屏取自 macOS 上的 Visual Studio Code 1.149.1。示例参照 [TypeScript 入门文档](https://www.typescriptlang.org/docs/handbook/typescript-tooling-in-5-minutes.html)，使用 TypeScript 6.0.3。通过 [VS Code 任务](https://code.visualstudio.com/docs/debugtest/tasks)运行单文件类型检查，任务名为本次演示所设。翻页材料为 TypeScript 包内的 Apache License 2.0 文本，编辑器开启自动换行。录屏以实际窗口帧按采集时序编码，首尾延长停留，方便观察。

图 7 至图 10 取自 Google Chrome 158.0.8127.109 的下载记录页。传输对象为 TypeScript 包内的 `lib.es5.d.ts`。图中速度、剩余时间和进度属于这次本机传输。文中的产品行为来自实机操作及所链接的公开资料，布局取舍、交付示例与验证方法为设计分析。

<details>
<summary>VS Code MIT 许可全文</summary>

<pre style="white-space:pre-wrap;overflow-wrap:anywhere">
MIT License

Copyright (c) 2015 - present Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the &quot;Software&quot;), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
</pre>

</details>

<details>
<summary>TypeScript 附带的 Apache 2.0 许可全文</summary>

<pre style="white-space:pre-wrap;overflow-wrap:anywhere">
Apache License

Version 2.0, January 2004

http://www.apache.org/licenses/&#32;

TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

1. Definitions.

&quot;License&quot; shall mean the terms and conditions for use, reproduction, and distribution as defined by Sections 1 through 9 of this document.

&quot;Licensor&quot; shall mean the copyright owner or entity authorized by the copyright owner that is granting the License.

&quot;Legal Entity&quot; shall mean the union of the acting entity and all other entities that control, are controlled by, or are under common control with that entity. For the purposes of this definition, &quot;control&quot; means (i) the power, direct or indirect, to cause the direction or management of such entity, whether by contract or otherwise, or (ii) ownership of fifty percent (50%) or more of the outstanding shares, or (iii) beneficial ownership of such entity.

&quot;You&quot; (or &quot;Your&quot;) shall mean an individual or Legal Entity exercising permissions granted by this License.

&quot;Source&quot; form shall mean the preferred form for making modifications, including but not limited to software source code, documentation source, and configuration files.

&quot;Object&quot; form shall mean any form resulting from mechanical transformation or translation of a Source form, including but not limited to compiled object code, generated documentation, and conversions to other media types.

&quot;Work&quot; shall mean the work of authorship, whether in Source or Object form, made available under the License, as indicated by a copyright notice that is included in or attached to the work (an example is provided in the Appendix below).

&quot;Derivative Works&quot; shall mean any work, whether in Source or Object form, that is based on (or derived from) the Work and for which the editorial revisions, annotations, elaborations, or other modifications represent, as a whole, an original work of authorship. For the purposes of this License, Derivative Works shall not include works that remain separable from, or merely link (or bind by name) to the interfaces of, the Work and Derivative Works thereof.

&quot;Contribution&quot; shall mean any work of authorship, including the original version of the Work and any modifications or additions to that Work or Derivative Works thereof, that is intentionally submitted to Licensor for inclusion in the Work by the copyright owner or by an individual or Legal Entity authorized to submit on behalf of the copyright owner. For the purposes of this definition, &quot;submitted&quot; means any form of electronic, verbal, or written communication sent to the Licensor or its representatives, including but not limited to communication on electronic mailing lists, source code control systems, and issue tracking systems that are managed by, or on behalf of, the Licensor for the purpose of discussing and improving the Work, but excluding communication that is conspicuously marked or otherwise designated in writing by the copyright owner as &quot;Not a Contribution.&quot;

&quot;Contributor&quot; shall mean Licensor and any individual or Legal Entity on behalf of whom a Contribution has been received by Licensor and subsequently incorporated within the Work.

2. Grant of Copyright License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to reproduce, prepare Derivative Works of, publicly display, publicly perform, sublicense, and distribute the Work and such Derivative Works in Source or Object form.

3. Grant of Patent License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable (except as stated in this section) patent license to make, have made, use, offer to sell, sell, import, and otherwise transfer the Work, where such license applies only to those patent claims licensable by such Contributor that are necessarily infringed by their Contribution(s) alone or by combination of their Contribution(s) with the Work to which such Contribution(s) was submitted. If You institute patent litigation against any entity (including a cross-claim or counterclaim in a lawsuit) alleging that the Work or a Contribution incorporated within the Work constitutes direct or contributory patent infringement, then any patent licenses granted to You under this License for that Work shall terminate as of the date such litigation is filed.

4. Redistribution. You may reproduce and distribute copies of the Work or Derivative Works thereof in any medium, with or without modifications, and in Source or Object form, provided that You meet the following conditions:

You must give any other recipients of the Work or Derivative Works a copy of this License; and

You must cause any modified files to carry prominent notices stating that You changed the files; and

You must retain, in the Source form of any Derivative Works that You distribute, all copyright, patent, trademark, and attribution notices from the Source form of the Work, excluding those notices that do not pertain to any part of the Derivative Works; and

If the Work includes a &quot;NOTICE&quot; text file as part of its distribution, then any Derivative Works that You distribute must include a readable copy of the attribution notices contained within such NOTICE file, excluding those notices that do not pertain to any part of the Derivative Works, in at least one of the following places: within a NOTICE text file distributed as part of the Derivative Works; within the Source form or documentation, if provided along with the Derivative Works; or, within a display generated by the Derivative Works, if and wherever such third-party notices normally appear. The contents of the NOTICE file are for informational purposes only and do not modify the License. You may add Your own attribution notices within Derivative Works that You distribute, alongside or as an addendum to the NOTICE text from the Work, provided that such additional attribution notices cannot be construed as modifying the License. You may add Your own copyright statement to Your modifications and may provide additional or different license terms and conditions for use, reproduction, or distribution of Your modifications, or for any such Derivative Works as a whole, provided Your use, reproduction, and distribution of the Work otherwise complies with the conditions stated in this License.

5. Submission of Contributions. Unless You explicitly state otherwise, any Contribution intentionally submitted for inclusion in the Work by You to the Licensor shall be under the terms and conditions of this License, without any additional terms or conditions. Notwithstanding the above, nothing herein shall supersede or modify the terms of any separate license agreement you may have executed with Licensor regarding such Contributions.

6. Trademarks. This License does not grant permission to use the trade names, trademarks, service marks, or product names of the Licensor, except as required for reasonable and customary use in describing the origin of the Work and reproducing the content of the NOTICE file.

7. Disclaimer of Warranty. Unless required by applicable law or agreed to in writing, Licensor provides the Work (and each Contributor provides its Contributions) on an &quot;AS IS&quot; BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied, including, without limitation, any warranties or conditions of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A PARTICULAR PURPOSE. You are solely responsible for determining the appropriateness of using or redistributing the Work and assume any risks associated with Your exercise of permissions under this License.

8. Limitation of Liability. In no event and under no legal theory, whether in tort (including negligence), contract, or otherwise, unless required by applicable law (such as deliberate and grossly negligent acts) or agreed to in writing, shall any Contributor be liable to You for damages, including any direct, indirect, special, incidental, or consequential damages of any character arising as a result of this License or out of the use or inability to use the Work (including but not limited to damages for loss of goodwill, work stoppage, computer failure or malfunction, or any and all other commercial damages or losses), even if such Contributor has been advised of the possibility of such damages.

9. Accepting Warranty or Additional Liability. While redistributing the Work or Derivative Works thereof, You may choose to offer, and charge a fee for, acceptance of support, warranty, indemnity, or other liability obligations and/or rights consistent with this License. However, in accepting such obligations, You may act only on Your own behalf and on Your sole responsibility, not on behalf of any other Contributor, and only if You agree to indemnify, defend, and hold each Contributor harmless for any liability incurred by, or claims asserted against, such Contributor by reason of your accepting any such warranty or additional liability.

END OF TERMS AND CONDITIONS
</pre>

</details>
