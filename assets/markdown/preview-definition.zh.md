# 预览窗口的产品定义：从查看结果到验证改动

作者：李鹏飞  
发布于：2026-12-14  
AI 辅助：Codex  
关键词：产品定义 · 用户体验 · 预览窗口 · 需求分析 · VS Code · Android Studio · Godot  
原文链接：https://lipengfei.top/preview-definition.html

在 VS Code 里锁定一份 Markdown 预览，换到另一份文件，右边的内容留在了原处。再回到原文件，在标题后面加一个词。还没有按下保存，那个词已经出现在锁定的预览里。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/follow.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/follow.png" alt="VS Code 左边正在编辑 Math.md，右边带方括号的预览标题仍然指向 Markdown.md" width="1170" height="615" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 1。左边已切换到 Math.md，右边仍在显示 Markdown.md。两边文件名不同，正文标题也不同。 <a href="assets/article-media/preview-definition/follow.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/unwritten.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/unwritten.png" alt="VS Code 左边 Markdown.md 标签上有未保存圆点，标题新加的 Draft 已出现在右侧锁定预览中" width="1170" height="615" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 2。回到 Markdown.md，在第一行加上 Draft。左上角的实心圆点还在，右边的标题已经变了。 <a href="assets/article-media/preview-definition/unwritten.png">查看原尺寸</a></figcaption></figure>

如果我想对照一份说明文档去写另一份，图 1 正合我意。如果我想把修改前的文字留在右边，一面改、一面比较，图 2 就让我失去了参照。两次操作都可以用同一句话提需求，「希望能把右边的预览固定住」。

在讨论窗口要放在哪里之前，有一个问题值得先想清楚。**用户希望什么东西保持不变，才有可能完成眼前的判断？** 在这里，可能要保留的是一份文件的身份，也可能是它在某个时刻的内容。两个答案会决定产品要不要保存历史、怎样比较差异、退出后能不能找回。等到挑选锁形图标时，这些决定大多已经发生了。

我用 macOS 上的 VS Code 1.149.1 和两份内置扩展说明的副本做了这次走查。自动保存处于关闭状态。截取图 2 时，我还读取了磁盘上那份文件的第一行，里面没有 Draft。这个小检查让我们能够区分两件容易混淆的事。预览已经反映了输入，文件仍然保留着上一次写入的内容。

## 一、设计师参与产品定义，具体要决定什么

一项预览需求交到设计师手里，可能只有一句「希望在右侧实时看到效果」。这句话已经给出了位置、更新速度和大致形态，却没有说明今天缺少预览时，用户在哪一步做不了决定。这个缺口会一直影响后面的设计，甚至影响团队怎样判断这项功能值不值得做。

以写文档为例。作者要检查一段文字有没有被错误地当作标题，通常看一眼排版就能继续写。审阅人要决定能否接受这次改动，至少得分清改了哪里。负责交付的人要确认读者拿到的文件和自己刚核对过的一致，还需要知道交付物取自哪个版本。三个人都可以打开同一个预览。能在这里做完多少工作，取决于产品愿意为哪一种判断提供依据。

如果团队把三种期待都归入「所见即所得」，日后很容易出现互相矛盾的反馈。作者抱怨每次都要先保存，审阅人抱怨刚看完的内容还在变，交付人则问为什么本地打开和网站上看到的不同。三个人都想看准确的结果。这里的准确，分别要求紧跟输入、保住比较基准、接近最终交付环境。

参与这类讨论，设计师可以先试着回答四个问题。谁在什么时刻有一项判断要做？现有办法让他付出了什么代价？产品准备提供哪些足够可信的信息？判断完成之后，他能带着结果去哪里？这几项一旦说清楚，就有条件讨论哪些能力属于本轮工作，哪些可以借助已有工具，哪些承诺暂时没有依据。

在 Jesse James Garrett 的《用户体验五要素》中，战略层讨论产品目标与用户需求，范围层把方向落实到功能规格与内容需求。结构层再处理交互设计和信息架构。拿预览来读这几个层次，战略层要解释为什么值得让人提前看到结果，范围层要决定允许他检查到哪一步，结构层才有足够依据安排预览与源文件怎样联系。[《用户体验五要素》第二版，出版方样章及目录](https://ptgmedia.pearsoncmg.com/images/9780321683687/samplepages/0321683684.pdf)

这几个层次也会互相纠正。图 2 那样的一次实际操作，就能把范围层遗漏的问题带回来。假如大家在会上都同意支持锁定，看到预览跟着改字时，有人说「这就是我要的」，另一个人却说「怎么还在变」，此时值得先停下来追问两个人要完成的工作。改一个更醒目的锁定状态，仍然只能让其中一人满意。

### 从一句需求里找出可核实的损失

在访谈中，我会请提出需求的人找出最近一次不得不离开编辑器去确认结果的记录。看他打开了什么，比较了哪两处信息，最后做了哪个决定。尤其留意他在离开之前做了什么准备。有的人先存一份副本，有的人在浏览器里保留着旧页面不敢刷新，有的人给同事发一张截图，请对方以这张为准。准备动作往往比用户最后说出的功能名更能提示问题在哪里。

这些动作仍要核实原因。有人复制一份，是为了以后找回被删掉的段落。有人复制一份，是因为审批期间原文还会继续改动。前者可能已有撤销和文件历史可用，症结在于恢复入口难找。后者需要一份双方都能辨认、不会继续漂移的内容。直接计算「有多少人会复制文件」并不能决定是否要做版本冻结。

英国政府服务手册在[用户需求研究指南](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)里建议从用户想要获得的结果出发，持续验证需求。对预览来说，一种很有用的追问是，假如今天的预览打开得再快一倍，你还会离开这里吗？如果对方仍然坚持去看正式导出的那一份，就要追问外面多了哪项证据。也许缺的是版本号，也许是最终字体，也许是一个只有运行时才会出现的行为。这会把设计工作引向完全不同的地方。

## 二、先决定要不要增加一个预览窗口

预览要长期占掉一块本来可以用来工作的地方。窗口一旦并排，正文可能更早换行，长标题被挤到第二行，原先同时可见的前后段落也会减少。换来的好处是，每次输入后可以直接检查结果。假如用户隔上半小时才看一次，这笔空间交换就需要另外解释。

图 2 左边的标题在编辑器里占一行，右边却占了两行。编辑器的文字和渲染后的标题大小不同，内容区域也各有自己的留白。右边让作者立刻知道标题被正确识别，换行却只说明它在眼前这块宽度里怎样排列。要是用户此刻关心的是文章发布后首页卡片会占几行，右边这幅画面越精致，越可能让人过早相信自己已经检查完毕。

因此，判断要不要做预览，先看已有工作方式里哪一次往返最昂贵。连续写作时，一段内容刚刚完成，作者对改动的记忆最清楚。来回切到其他程序、刷新、滚回相应段落，这些动作会切断连续阅读。并排预览可以缩短这次往返。整篇读完才进行的校对，则可能更需要一个占满可用宽度的阅读视图。先把这两种频率分开，比先规定预览默认占三分之一更有用。

也有一种情况，用户从头到尾只核对一次，却仍然值得投入。交付前核对最终结果的频率很低，出错后可能需要撤回、重发、重新通知每一个接收者。这里就要比较一次出错的影响和提前发现它的可能性。能复用正式输出流程生成一份待审文件，常常比在编辑器里维护第二套近似的排版规则更有说服力。代价是等待时间和每次生成的开销，需要用真实任务判断能否接受。

这给出了几种值得在立项时一同比较的选择。它们占用的工程资源不同，对用户的承诺也不同。

| 用户卡住的地方 | 可以优先考察的能力 | 何时仍然不够 |
| --- | --- | --- |
| 看出错误后要从头找回原段落 | 从结果定位到来源 | 来源分散或已经发生变化 |
| 输入几行就得切换一次查看效果 | 与当前输入同步的并排预览 | 需要核验的是最终设备表现 |
| 改完以后说不清与上次有何区别 | 选定基准后的差异比较 | 双方没有约定哪次修改算基准 |
| 交付之前无法确认接收者将拿到什么 | 查看实际生成物并标明版本 | 查看之后又重新生成了不同的内容 |

如果研究最后发现，人们已经可以很快看到结果，主要耽误在改错以后找不到原处，那么这一轮最有价值的决定，很可能只是补好返回路径。此时少做一个常驻窗口，既节约界面空间，也减轻用户管理两份视图的负担。设计师参与产品定义，有时就是要给团队提供这种可以少做、同时仍能解决问题的选项。

## 三、预览跟着谁走，决定它能不能充当参照

回到开头的两份文档。我解除预览锁定，再切到 Math.md。左边仍是图 1 的数学扩展说明，右边这次也换成了数学扩展说明。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/reference.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/reference.png" alt="解除锁定切到 Math.md 之后，左右两侧都显示 Markdown Math 标题，预览中的代码片段有底色" width="1170" height="615" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 3。与图 1 对照。左边当前文件相同，右边标题已从带方括号的 Markdown.md 预览变成 Preview Math.md。 <a href="assets/article-media/preview-definition/reference.png">查看原尺寸</a></figcaption></figure>

[VS Code 的 Markdown 文档](https://code.visualstudio.com/docs/languages/markdown)把这种行为称为动态预览。通常右侧跟随当前活动的 Markdown 文件。锁定后它留在指定文档上。两种行为分别节省了一类重复操作。连续浏览多份文件时，动态跟随省去了每切一份都要重新指定预览的动作。对照一份材料去修改许多其他文件时，锁定省去了每次切换都要找回参照物的动作。

这里最容易混淆的是文件身份与内容版本。图 1 说明其他文件获得焦点，没有把预览带走。图 2 又说明，已经绑定的那份文件继续接受输入，预览也继续反映修改。对这项功能更完整的定义可以写成，固定预览的文档来源，并继续显示这份文档当前的编辑内容。后半句把用户可能误以为不再变化的东西明确写了出来。

倘若用户说「我想保留刚才那一版」，后续至少还有两个问题。刚才指上一次存盘、提交到版本库的内容，还是他主动确认过的时刻？保留是为了读、为了比较，还是为了随时恢复？如果用户只想在写下一段时还能看见原来的开头，独立滚动就可能够用。若是为了审稿，必须明确比较双方。要支持恢复，又多了如何处理当前未保存修改的问题。

VS Code 恰好已有另一条产品路径。对已经打开的 Markdown 差异比较，可以选择用渲染后的预览来查看变化。读者可以看到排版结果中改了哪些词句。它成立的前提是比较视图已经有了两边的材料。单份文档预览里的锁定，没有替用户选出那个旧版本。两项功能都把内容留在屏幕上，做的工作却有一道关键差别，一项持续指向同一个对象，另一项明确给出比较对象之间的变化。[Markdown 差异预览](https://code.visualstudio.com/docs/languages/markdown)

产品定义会在这里影响信息架构。如果比较基准来自版本管理，就有理由让用户从历史记录或变更列表发起比较，进入后保留两边版本的身份。如果用户一直在同一份原稿里写作，只想查看格式，要求他每次先选择基准就很费解。入口放在哪里，应当顺着用户手上已经有的信息来推导。知道自己要查哪个版本的人，从版本进入更自然。正在输入的人，已经把目标文件交给了编辑器。

还有一个容易混进来的要求，叫作「同步」。文件可以跟随当前选择，内容可以跟随每次输入，位置可以跟随滚动。这三种关系都可以称为同步。VS Code 允许分别设置编辑器滚动是否带动预览、预览滚动是否带动编辑器。作者从源文向下写时希望结果跟过来，停下来翻阅结果时又可能希望源文留在刚才的位置。两个方向可以有不同的决定，说明产品在处理的其实是一次工作里谁暂时带路的问题。

## 四、允许在结果上改字，产品多承担了什么

在同一台电脑上，我重新打开那份扩展说明。这一次，从文件的打开方式里选择 Markdown Editor。左侧写标记、右侧看结果的分工消失了。文章占据了编辑区，右上角出现一把锁和一支铅笔。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/reader.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/reader.png" alt="VS Code 内置 Markdown Editor 的只读状态，标题下 Notice 显示粗体，右上方选中锁形控件" width="1170" height="615" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 4。Markdown Editor 的只读状态。注意右上角的锁，以及正文里加粗的 Notice。 <a href="assets/article-media/preview-definition/reader.png">查看原尺寸</a></figcaption></figure>

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/edit.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/edit.png" alt="Markdown Editor 切到编辑状态，选中的 Notice 段落浅底高亮，粗体标记的星号显现" width="1170" height="615" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 5。切换到铅笔后点击 Notice。当前段落的标记重新出现，其他段落仍以排版后的样子呈现。 <a href="assets/article-media/preview-definition/edit.png">查看原尺寸</a></figcaption></figure>

这里的锁和图 1 里的预览锁定是两件事。前者控制能否直接改动正在阅读的文档，后者控制预览会不会换到另一份文件。两处用词相似，真正要防止的意外却不同。阅读时怕不小心写进一个字符，跨文件工作时怕参照物被替换。官方把图 4、图 5 对应的 Markdown Editor 列为实验性功能，本文讨论这个版本中可以实际打开的行为。[VS Code 内置 Markdown 编辑器说明](https://code.visualstudio.com/docs/languages/markdown)

人们说「希望能在预览里直接改」，常常出现在找错以后。看到一个错字，得回到左边，在一长段带有标记的原文中找到相同位置，再把它改掉。用户希望缩短的正是这段路。为了缩短它，团队最少可以做什么？

VS Code 的分栏预览已经提供了一种选择。双击预览中的元素，编辑器可以打开对应文件并滚动到靠近该元素的源代码行。大段查找工作由系统完成，最后的输入仍然发生在源文中。若错误大多集中在容易找到的短段落里，回到附近的行就够了。若一行源文很长，眼睛还得把刚才看见的片段从中认出来，定位到行的收益就会打折扣。

图 5 又往前走了一步。用户在阅读的位置开始编辑，光标所在段落露出一部分书写语法。原来看到的是粗体 Notice，动手时看得见使它加粗的星号。这些星号对阅读没有帮助，对编辑却很有用。要在粗体结束的地方追加一个词，光标位于星号里面和外面，会产生不同的排版结果。把标记重新露出来，给了人一个判断输入范围的机会。

代价也在图里。图 4 和图 5 使用相同的窗口大小，进入编辑的段落多了一层底色和空间，下方的 Features 标题位置也跟着动了。对读完一段、偶尔修一个字的人，局部变化可以换来较短的修改路径。若任务是逐行确认最后的换行和段落间距，进入编辑引起的位移可能干扰原先的检查。两种工作放在同一张页面里，需要知道什么时候要把版面还给读者。

对于产品团队，最大的变化发生在这张图以外。一旦允许直接修改，产品就要处理选区、撤销、输入法、粘贴、保存、外部文件变更，以及从一种编辑方式切换到另一种时如何保留尚未写完的内容。看似增加一个铅笔入口，实际是在决定由哪个地方承担编辑责任。若团队还不能保证改动能准确回到来源，就应该先问，定位到正确的地方是否已经解决了多数困难。

我会在研究里把这段工作分开计时。用户从发现错误到看见对应源文用了多久，从看见源文到完成修改又用了多久，最后有没有返回结果再找一次原位置。第一段最慢，先试改善定位。第二段里反复认错格式边界，才有依据进一步比较就地编辑。第三段频繁丢失位置，可能要修复的是两边的滚动和返回行为。三段都能被概括成「修改太麻烦」，所需投入却相差很大。

## 五、预览可以看起来很完整，仍然漏掉最重要的组合

对文档，判断的依据主要是来源和版本。到了软件界面，还得加上设备、主题、字体、语言、内容和运行状态。设计团队常说要尽量接近真实环境。真实环境有很多种，预览究竟准备代表哪一种？

Android Studio 为使用 Jetpack Compose 编写的界面提供预览能力。团队可以把一小块界面单独显示出来，并为它指定不同的查看条件。Compose 是 Android 的一套界面开发工具，下面几张图只需要看每块画面上方的说明，就能理解产品怎样组织比较。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/font.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/font.png" alt="Android Studio 官方文档中的 Hello World 预览，分别标为 large font 和 small font" width="638" height="269" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 6。同一段英文文字在两种字体缩放条件下呈现。每块结果上方都保留了条件名称。 <a href="assets/article-media/preview-definition/font.png">查看原尺寸</a></figcaption></figure>

图 6 把一句话重复了两次。它省去了在设备里调整字号、退出设置、重新回到同一页，再努力回想刚才那行有多宽的过程。把两个结果放在一起，差异从需要记忆的先后变化，变成眼睛可以来回比较的空间关系。

更有意思的是下一张图。原有的大字号和小字号之外，又加入西班牙语。可以先数一下，按直觉这里应该出现多少份结果。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/multi.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/multi.png" alt="Android Studio 官方多预览示例同时列出 large font、small font 和 Spanish，对应两种英文大小与一份西班牙语结果" width="637" height="485" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 7。顶部两份是不同大小的 Hello World，底部另有一份 Hola mundo。 <a href="assets/article-media/preview-definition/multi.png">查看原尺寸</a></figcaption></figure>

图里是三项。根据 [Android Developers 对多预览的解释](https://developer.android.com/develop/ui/compose/tooling/previews#preview-multipreview)，不同的多预览注解会各自生成指定的变化，合在一起不会自动穷举所有组合。设计师可以从图 7 确认这里有两种字体条件，也有一份西班牙语文案。仅凭这张图，无法确认西班牙语在放大字号时仍然排得下。

这是一种很容易出现在评审会议里的分歧。设计师问「大字号看过了吗」，开发说看过了。接着问「西班牙语呢」，回答仍然是看过了。两句都完全属实，真正可能挤掉下一行内容的组合却还没有人看过。**能不能把两次检查的结论合在一起，取决于两个条件会不会共同影响同一处结果。**

字号和文案长度都会影响文字需要的宽度。可用宽度又受到窗口、边距和旁边控件的约束。若团队关注的是一行能否容纳完整的按钮文字，这几个因素就有理由放在一起检查。反过来，若只想看某个图标在浅色和深色背景上是否可辨，先切换主题可能已足以回答当前问题。给所有内容、语言和屏幕尺寸都生成一遍，未必增加同样多的判断依据。

这里还有一个容易被「全面覆盖」掩盖的成本。三种屏幕宽度、四个字号、两套主题、五种语言，全部组合已经有一百二十份。若每份再加上加载、有数据、无数据和失败四种状态，就达到四百八十份。生成这些画面需要资源，读完它们也需要人的时间。更难的是，出现一处差异时，谁能说清它究竟由哪一个条件引起？

我会先请团队列出最怕漏掉的几种结果。例如主要动作被挤出可见区域，错误说明盖住输入内容，或放大文字之后仍能看见标题却无法读完必要说明。再从每一种结果倒推最可能一起造成它的条件。先有常用环境作为参照，单独改变一项寻找差异，再把可能相互影响的条件放在一起。这能让预览的数量服从检查目的，也让团队说得清楚，为什么眼前偏偏放了这几份。

从产品范围看，首先要决定的是让用户自由探索，还是让不同的人能反复查看同一组条件。前一种工作需要快速调整，试完可以离开。后一种工作需要知道每份结果来自哪些设置、怎样重现、下次比较时哪些条件必须一致。如果评审中反复出现「我这里没问题」，还要追问两个人查看的是否真是同一组材料。继续增加设备选项，可能让分歧变得更难复现。

## 六、从能看、能点到能运行，证据怎样变化

Android Studio 还有一处很细的分工。人在预览上移动指针，可以看到局部界面的轮廓，点击轮廓能够回到该部分的代码定义。切换到交互预览，才可以在一个隔离的环境里试输入、手势和状态变化。两种操作都能发生在预览附近，点击的目的正好不同。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/outline.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/outline.png" alt="Android Studio 官方预览中输入框的 Label 有浅蓝轮廓，工具区显示手形和运行图标" width="846" height="258" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 8。官方文档用输入框说明从预览定位代码。蓝色轮廓圈定了 Label，输入框中还有正文 Hello。 <a href="assets/article-media/preview-definition/outline.png">查看原尺寸</a></figcaption></figure>

如果当前问题是「哪段代码生成了这个标签」，一次成功的点击应该把人带离预览。要是问题换成「输入后标签会移到哪里」，一次成功的操作反而需要把人留在画面里。同样是点击以后画面跳到了代码区，前者可能很顺利，后者却可能意味着用户失去了正在检查的输入状态。

这个差异会直接影响数据分析。把「点击后离开预览」都算作流失，就会把准确定位来源的成功算成失败。更合适的是先看进入时选择了哪一种工作方式，再看目标动作有没有发生。检查来源要看是否到达对应定义、有没有马上回头重新寻找。检查输入要看能否推进到目标状态、是否意外跳出了画面。两种任务共用一项点击率，很难给下一版提供方向。

再往前，工具里还有一个明确叫作 Run Preview 的入口。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-definition/device.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-definition/device.png" alt="Android Studio 官方截图中 Run Preview 的提示说明可在模拟器或正在运行的设备上运行这一项预览" width="548" height="169" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 9。Run Preview 的提示中明确提到了模拟器和设备。这里改变了运行地点。 <a href="assets/article-media/preview-definition/device.png">查看原尺寸</a></figcaption></figure>

[Android Studio 的预览说明](https://developer.android.com/develop/ui/compose/tooling/previews#run-preview)明确区分了这些环境。在编辑器内，交互预览与其他预览隔离，可以很快尝试局部变化。把指定预览部署到模拟器或设备时，它会以项目应用里的新 Activity 运行，与应用共享上下文和权限。文档也特别注明，预览注解里指定的宽度、地区语言等参数不会照原样应用到这次部署。

这条说明对产品定义极有价值。把一个西班牙语预览送到设备上运行，不能仅凭它是从那张预览启动的，就断言设备也采用了同样的语言和宽度。运行环境在某些方面更接近实际使用，先前刻意设置的检查条件却可能不再成立。设计师需要分别确认，哪些条件随这次操作带过去，哪些改由目标环境决定。

同样，编辑器中的 Compose 预览存在[无法直接访问网络等限制](https://developer.android.com/develop/ui/compose/tooling/previews#preview-limitations)。给界面传入一份准备好的数据，可以很有效地检查一条长内容会不会被截断。它无法凭这次显示证明服务此刻能返回数据，也不能证明登录过期后应用会回到正确页面。前一个问题需要稳定地重现指定内容，后两个需要真实的状态转换和外部依赖。把它们都交给同一份预览，团队很难同时得到可重复性和现场真实性。

因此，我会把「更接近实际使用」继续拆成能对照的条件。字体和屏幕尺寸是否相同，输入动作能否发生，数据来自哪里，权限是否与目标用户一致，进入当前页之前经历了哪些状态。对一个具体判断，需要相同的可能只有其中两三项。缺一项会推翻结论的条件，要优先保留。为了追求形式上的逼真把额外条件全部引入，有时反而让一个简单错误变得难以重复。

## 七、运行画面可以选中对象，为什么修改还会消失

在前面的例子里，用户主要想检查结构、外观和局部行为。Godot 又多了一类事情，必须等项目运行起来才能看见。某个物体在运动中出现异常，暂停以后，检查者希望选中它，看看这一刻的属性。这里的对象可能在打开项目文件时还不存在。

Godot 是一款开源游戏引擎。通过它的嵌入运行功能，项目可以在编辑器内部呈现，旁边保留用于检查项目的工具。[Godot 嵌入运行文档](https://docs.godotengine.org/en/stable/tutorials/editor/game_embedding.html)说明，即使画面嵌在编辑器里，项目仍然运行在独立进程中。对使用者来说，两个环境近到可以在同一块屏幕里来回操作，里面的内容却有不同的生命周期。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-window-controls/game-bar.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-window-controls/game-bar.png" alt="Godot 的 Game 工具栏同时提供时间控制、Input、2D、3D 以及对象选择和观察工具" width="596" height="45" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 10。Godot 的嵌入运行工具。Input 允许项目接收操作，2D 和 3D 提供对应的节点检查能力。 <a href="assets/article-media/preview-window-controls/game-bar.png">查看原尺寸</a></figcaption></figure>

在二维或三维检查中，点到的节点可以交给检查器查看和修改。这里的节点是一项可以单独检查的场景对象。按官方说明，通过这种方式修改的是运行中的对象，项目停止后这些修改不会保留。想把变化留在本地场景里，需要从本地场景树找到相应节点去修改。若希望本地场景修改同步体现到运行中，还要留意同步场景变更的设置。

从用户眼里看，直接改一个数值，画面立即跟着变，这几乎是最有说服力的成功反馈。可它最多说明这一次试验生效了。用户需要的可能是通过这次试验找到可行的数值，然后把它带回以后每次都能用到的地方。前一步做得越顺，后一步的边界就越值得交代清楚。

能否干脆把运行状态写回去？先看这个值代表什么。物体当前位置可能来自起始位置，也可能是经过一段时间的运动才到达的中间结果。把当前坐标写成起始位置，下一次运行就会从半路开始。这样虽然成功保留了那一组数字，却可能把用户原本想复现的过程改掉。要判断能不能写回，必须理解当前状态是怎样产生的，哪个来源才有理由接受它。

这一点对设计师尤其重要。人们常用「所见即所得」描述直接操作的便利，但当画面来自一段执行过程，眼前的结果未必能唯一地倒推出源头。看到物体偏左，可能要改的是起点、速度、触发时间，也可能只是观察视角。把数值写回哪个字段，涉及用户希望下一次发生什么。靠提高定位精度、给按钮加上保存图标，推导不出这个意图。

图 11 展示了另一个容易被界面外观掩盖的区别。

<figure style="margin:1.5em 0"><a href="assets/article-media/preview-window-controls/modes.png" target="_blank" rel="noopener noreferrer"><img src="assets/article-media/preview-window-controls/modes.png" alt="Godot 窗口模式设置的官方截图，黄色框内列出三种嵌入方式，右边保留 Inspector 区域" width="465" height="225" style="display:block;max-width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>图 11。Godot 文档标出的窗口设置。主窗口内嵌、浮动窗口与关闭嵌入，决定了用户还能带着哪些检查能力观看。 <a href="assets/article-media/preview-window-controls/modes.png">查看原尺寸</a></figcaption></figure>

使用带嵌入工具的浮动窗口，画面离开了主编辑器，检查能力仍然可以跟过去。关闭嵌入，项目也会在单独窗口里出现，Game 工具栏和相应的直接选取能力却不再提供。两种方式从远处看都有一扇单独的窗口，产品用途已经不同。这使「独立打开」成为一句还不够完整的需求。有人想把画面移到另一块屏幕上方便检查，有人想尽量接近交付后的正常体验。要不要保留检查入口，取决于他为什么要离开主窗口。

把图 10 和图 11 放在一起，可以更清楚地看见产品能力的边界。允许体验运行、允许检查运行、允许试改当前状态、允许永久改变项目，是四项可以分别成立的能力。每前进一步，产品都要多解释一件事。从运行到检查，需要分清输入交给谁。从检查到试改，需要说明改动发生在哪一轮。从试改到写回，要能指出源头和将来的影响。用户在画面里点中一个对象，只能证明系统找到了这一次的目标。

## 八、把观察写成一份可以参与评审的产品定义

回到设计团队开会的现场。桌上已经有并排文档、多个设备条件下的界面、可以直接检查对象的运行窗口。它们都叫预览，每个产品都做得很深。若照着三者的功能取合集，团队会得到实时同步、版本历史、多尺寸、交互试用、暂停、属性检查、直接编辑和设备运行。清单上的每一项都能找到成熟产品作为依据，仍然无法回答为什么需要在同一个地方提供它们。

为了示范怎样做取舍，下面只取 VS Code 文档预览中的一项工作来写定义。这是依据公开行为整理的分析示例，供设计评审练习。它不代表 VS Code 团队内部的立项材料。

**产品要帮助正在编写 Markdown 的人，在离开当前段落之前判断内容结构是否符合预期。** 写作者可以看到当前编辑内容经过渲染的结果，辨认标题、列表、链接和代码块的范围，并从有问题的地方回到对应源文附近。预览默认服务于正在编辑的文档，跨文件核对时可以保留指定文档。保留来源期间，预览继续反映这份文档的编辑变化。用户能够据此决定是否继续写，或回去修正当前段落。发布后的最终样式和某次历史版本的完整内容，需要另有依据。

这段定义看似普通，却可以直接否决几种颇有吸引力的想法。若为了复现最终发布环境，要求每次必须先保存、生成整个站点再返回结果，就会推迟连续书写中最有价值的反馈。若为了保证锁定以后绝不变化，连当前文件的编辑也不显示，检查者又失去了输入之后立即核对的机会。两个建议各自解决了一类真实问题，都需要另找能承接那类工作的地方。

### 为什么把任务结束的位置写进定义

「离开当前段落之前」限定了时间，「回到对应源文附近」限定了处理范围。少了前一句，五秒钟生成一份漂亮结果和输入后立即看见一处变化，都可能被叫作快速。少了后一句，团队即使交付了排版准确的阅读页面，也可能把最费力的找回原处留给使用者。

还应留意「附近」这个看似不够严谨的词。VS Code 文档对双击回到源文的描述就给定位精度留出了余地。一个渲染后的段落可以来自几行原文，点击的是段落中的空白，程序未必能推出用户要修改的准确字符。产品可以先让用户回到正确的段落，再评估是否值得做更细的映射。若团队在没有对应能力时承诺每次准确回到字符，就把原本有价值的段落定位变成了一个经常失败的功能。

### 设计师如何提出首版范围

沿用上面的任务，我会优先保证输入和预览指向同一份工作内容，关键结构可以辨认，看到异常后有可靠的返回路径。接着查明跨文件核对是否真的频繁发生。如果确实有人必须一边对照一份说明，一边连续修改另外几份，那么固定来源的能力就有理由提前。直接编辑和历史比较分别需要不同的证据，不能只因为它们也能放进同一个窗口就一起排进来。

| 候选能力 | 对当前目标的判断 | 什么证据会改变取舍 |
| --- | --- | --- |
| 显示尚未保存的编辑 | 优先保留，才能边写边核对 | 目标改成交付审阅，要求只看已确认版本 |
| 从结果回到源文 | 优先保留，缩短发现和修改间的往返 | 来源由多份材料生成，需要先提供来源选择 |
| 固定一份文件 | 看跨文件对照的频率与中断代价 | 切换文件经常导致参照丢失，用户不得不反复重开 |
| 直接编辑渲染内容 | 先验证定位之后还有多少困难 | 返回正确段落后，仍频繁改错格式或放弃修改 |
| 比较版本与冻结结果 | 单独评估审阅需求 | 两人必须依据同一份不再变化的内容作出决定 |

这个表里最重要的是最后一列。它让设计师对自己的判断负起责任。今天建议延后的功能，在什么证据出现后值得重新讨论？如果说不出来，所谓优先级很可能只是个人偏好。反过来，当访谈和操作记录真的表明频繁丢失参照，先前仅为单文档写作成立的决定也应该调整。

### 同样一段往返，值得投入多少

范围还有一层与产品目标有关的判断。对一个主要服务于源码写作的编辑器，预览的价值可能在于让作者少花时间找回错误段落，继续用熟悉的方式完成修改。对一个希望让审阅人直接参与修订的文档工具，要求审阅人回到源码，可能恰好挡住了最想服务的那批人。即使两边测出的往返时间完全相同，下一笔投入也可以不同。

评估第一种情况时，可以优先比较更准确的定位和直接编辑。对熟悉源码的人，前者若已经消除了大部分重复查找，再增加一套编辑体验，剩下能节省的时间可能有限。团队还要为两种编辑方式长期维护格式兼容、撤销和选择行为。每支持一种新的语法，两边都要重新检查。这些持续成本应该和首次开发投入一起进入范围讨论。

换到第二种情况，只看已经顺利完成的人就会低估问题。那些看见源码就把修改意见发回给同事的人，没有留下很长的编辑耗时，因为他们压根没有在这里编辑。研究要把这一次转交也记录进去，追踪意见经过谁、等了多久、抄回去有没有偏差。如果产品的目标就是减少这段转交，直接修订能改变谁有能力把工作做完，价值会超过单次节省的几秒。此时也值得同时比较批注和建议修改，确认审阅人究竟需要改动原文的权限，还是需要一条可以被作者准确采纳的意见。

### 在产品、设计和研发之间分清需要谁来回答的问题

产品负责人需要判断哪一种工作值得优先投入，以及解决它会怎样改变用户继续使用产品的理由。设计师可以把使用者现在如何绕路、何时需要核对和在哪一步失去把握，整理成可以一起观察的过程。工程师能够说明系统拿得到哪些版本、渲染结果和来源之间有没有稳定对应，以及哪种更新会引起整页重载。三个角色面对同一次操作，掌握的是不同种类的事实。

拿同步预览来说，设计师若发现用户以为右边是已保存内容，就需要同时带回图 2 这样的操作记录，以及参与者在操作前后的具体判断。研发可以据此核对预览读的是编辑缓冲区还是磁盘文件。产品负责人再判断当前主要用户是边写边看，还是依据已存文件审批。若工作目标没变，也许只需明确预览来源。若两种任务都重要，就要分开入口与成功条件。会议到这里才有充分依据决定要不要多做一种预览。

## 九、怎样知道产品定义选对了

很多预览功能上线后，很容易得到一组漂亮的数字。打开次数增加，停留时间增长，用户在编辑器内部完成了更多点击。可一个预览反复丢失位置，人也会频繁重开。一次审阅找不到正确版本，停留时间同样会增长。需要先规定什么行为才算完成了原本的判断。

对前一节的文档任务，我会给参与者一份带有真实章节结构的材料，请他核对列表、标题和代码块，发现问题后按自己的方式修正。第一轮不提示预览入口，看看他现在依靠什么判断。再给一份难度接近的材料，观察使用预览后，能否在正确位置发现同类问题。为避免第二次单凭记忆得出答案，可以调换材料出现的顺序，并让不同参与者从不同方式开始。

记录时把发现、定位、修正、复核分开。参与者有没有发现问题，第一次返回是否到了正确段落，修正后能否确认没有破坏相邻内容。时间可以从看见异常记到重新确认结果。若预览让人更快看到错误，却没有缩短完成修正的时间，就去找后半段多出的动作。可能发生了两次定位，也可能是每次刷新后都得滚回原处。这比再看一次平均帧率更能帮助判断下一笔投入该放在哪里。

第二组任务专门检查人会不会相信得过头。让参与者固定一份文档，切到另一份，再回到原文添加一个词。操作前先请他预测，右边会不会跟着换文件，新词会不会出现，磁盘文件有没有同时改变。操作后请他拿出自己愿意交给同事的那一份。预测与结果之间的差异，能够帮助我们分辨，哪些人没有找到功能，哪些人已经熟练使用，却一直误解了结果的含义。

同样的检查放到 Android Studio，可以请参与者依据图 7 说明已经看过哪些组合，还需要补哪一种条件。如果他能很快找到三份画面，却误以为西班牙语在两种字号下都已通过检查，团队就要考虑怎样显示实际覆盖范围。放到 Godot，可以在修改运行节点后请他说明下一次运行会从什么状态开始，再与实际结果核对。三组任务分别检查版本、环境和修改归属。它们都在测量预览给出的信心是否有事实支持。

还有一种结果值得认真对待。用户看完预览，主动离开当前工具，去设备上运行或查看正式生成物。如果他清楚知道尚缺哪条证据，能够把刚才发现的问题带过去，顺利完成最后的判断，这次离开就是成功。预览已经帮他把检查范围从整份工作缩小到了一个明确问题。把人强留在窗口里的目标，反倒可能鼓励他在证据不足时作出决定。

以上是可以用于验证的研究设计。实际项目要先取得原有工作方式的记录，再确定什么差异值得投入。对一次错误就会造成较大返工的任务，我会优先追查误认版本、以为修改已经保存、把缺失的检查项当作已通过这些具体事件。对于可以随时重做的日常核对，则值得多看反复寻找和等待的时间。两类任务不必使用同一套评价标准。

回头看那个始终锁着、标题却发生了变化的预览。它很适合帮助作者回答「刚才写进去的东西会怎样显示」，也能够让人换一份文件继续对照。要是交付人问「同事昨天确认的究竟是哪一份」，这扇窗口就该把他带到有版本依据的地方。

**预览窗口的产品定义，可以从用户看完以后准备说的那句话开始写。** 「这一段可以继续写了」「这个字号还要再测一次」「这个数值只在本轮有效」。设计师要做的是找到让这句话成立的证据，把证据送到需要它的时刻，并在证据不足时，留下一条继续核对的路。

### 配图与材料

图 1 至 5 为 macOS 上 VS Code 1.149.1 的实机截图。所用文档分别取自 Microsoft 的 [Markdown 扩展说明](https://github.com/microsoft/vscode/blob/main/extensions/markdown-language-features/README.md)和[数学公式扩展说明](https://github.com/microsoft/vscode/blob/main/extensions/markdown-math/README.md)，副本重命名以便对照，图 2 在临时副本上添加了 Draft。[VS Code 开源许可](https://github.com/microsoft/vscode/blob/main/LICENSE.txt)

图 6 至 9 为 Android Developers 的 [Compose 预览文档](https://developer.android.com/develop/ui/compose/tooling/previews)原图，由 Android Open Source Project 提供，见 [Android 内容许可](https://developer.android.com/license)及 [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)。

图 10、11 来自 [Godot Engine 文档《Game embedding》](https://docs.godotengine.org/en/stable/tutorials/editor/game_embedding.html)，署名 Juan Linietsky, Ariel Manzur and the Godot community，按 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 使用，由 WebP 转存为 PNG。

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
<summary>Apache 2.0 许可全文</summary>

<pre style="white-space:pre-wrap;overflow-wrap:anywhere">

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      &quot;License&quot; shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      &quot;Licensor&quot; shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      &quot;Legal Entity&quot; shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      &quot;control&quot; means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      &quot;You&quot; (or &quot;Your&quot;) shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      &quot;Source&quot; form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      &quot;Object&quot; form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      &quot;Work&quot; shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      &quot;Derivative Works&quot; shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      &quot;Contribution&quot; shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, &quot;submitted&quot;
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as &quot;Not a Contribution.&quot;

      &quot;Contributor&quot; shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a &quot;NOTICE&quot; text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an &quot;AS IS&quot; BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets &quot;[]&quot;
      replaced with your own identifying information. (Don&#x27;t include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same &quot;printed page&quot; as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
</pre>

</details>

## 相关延伸阅读

- [预览窗口的交互设计：从 Godot 与 VS Code 看运行控制、全屏与对象操作](https://lipengfei.top/preview-window-controls.html)
