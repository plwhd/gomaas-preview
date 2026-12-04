# Visual Studio Code 的信息架构：工作台如何组织文件、任务与项目边界

作者：李鹏飞  
发布于：2026-12-04  
AI 辅助：Codex  
关键词：VS Code · 信息架构 · 工作台 · 多根工作区 · 上下文导航 · 扩展治理  
原文链接：https://lipengfei.top/vscode-information-architecture.html

一个开发者打开 Visual Studio Code，在左侧看见应用和文档两个项目，编辑区已经打开两份同名的配置，底部终端还留着昨天的构建输出。今天的改动是统一一个筛选项的名称：先找到实际定义，再修正文档，验证结果，最后分别检查两个仓库里的差异。这个任务的第一步通常很快，输入文件名，候选就会出现。真正耗时间的是认清候选属于哪里，以及确认下一步会动到哪里。同一个窗口里的目录、打开的文件、会话当前路径和仓库，可以同时有效，也可以分别指向不同地方。 [Visual Studio Code，多根工作区](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces) · [管理多个仓库](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes)

这就是 Visual Studio Code（下文简称 VS Code）值得从信息架构角度研究的地方。它把「工作目标」「信息的位置」「动作的作用范围」分别交给合适的界面组织：活动栏让人切换看问题的角度，编辑器组让正在比较的文档并存，工作区聚合这次会用到的目录，终端与源代码管理则保留自己的执行范围。这样一来，开发者可以在一个窗口中完成完整任务，窗口却无法仅靠一个全局高亮告诉人所有操作会落在哪里。产品需要在每次主要切换及提交动作之前，让本来分开的几个范围重新对齐。

## 一、研究问题与分析思路

《UI/UX 工程设计规范》把信息架构拆成模块划分、页面层级和导航结构。分析 VS Code 时，模块要回答用户带着什么问题进来，层级要回答信息在什么结构中，导航要回答使用者怎么进入、切换和恢复。一个真实任务可能反复跨越这些结构。先用场景把问题串起来，再画架构图，才能解释有些操作为什么快捷，有些操作虽然一步可达却容易做错。本文使用当前产品文档、扩展 UX 规范及实际界面截图。改名案例为分析用场景，交互改进属于待验证的设计推论。 [《UI/UX 工程设计规范》](https://lipengfei.top/uiux-engineering-design-spec.html) · [Visual Studio Code，界面](https://code.visualstudio.com/docs/editing/getting-started/userinterface) · [扩展 UX 指南](https://code.visualstudio.com/api/ux-guidelines/overview)

Garrett 的《用户体验要素》提供了两个有用的观察尺度。结构层关注信息与行为怎样组织，对应这里的文件归属、能力划分和命令规则。框架层关注导航、界面和信息怎样呈现，对应活动图标、路径、候选列表以及执行范围的提示。两个尺度结合起来，问题会更具体。找不到移动过的面板时，可能只是入口缺少定位线索。改错仓库时，要先查明系统的仓库选择规则和执行主体，再判断把哪条路径放在按钮旁，才能在操作前消除歧义。 [Garrett，《The Elements of User Experience》](https://www.pearson.com/en-us/subject-catalog/p/Garrett-Elements-of-User-Experience-The-User-Centered-Design-for-the-Web-and-Beyond-2nd-Edition/P200000000272?view=educator)

全文以三个判断为线索。第一，为什么 VS Code 允许一个文件出现在 Explorer、搜索、Git 和诊断等不同组织方式里？第二，为什么工作台位置可搬动，命令还能有比较稳定的入口？第三，为什么看到了正确文件，一条终端命令或一次暂存仍可能落到另一个地方？这些问题最后要落到设计交付。功能表测得出入口是否齐全，跨区任务才测得出人能否认对对象、保留现场并核对结果。

## 二、按工作目标划分模块，理解同一资源的不同入口

工作台的主骨架由编辑器区、活动栏、主侧栏、辅助侧栏、面板和状态栏组成。这是空间划分。做产品 IA 时，还要画一层能力和信息对象的关系。找文件时，路径是关键。定位一处报错时，诊断的文件和行号是关键。选入一次提交时，仓库、路径和差异是关键。三种问题可以最终打开同一个文档，入口却分别服务于不同判断。按外观把功能分成“左边的”“下面的”和“中间的”，在默认布局中勉强好记，用户搬动一个视图后就无法继续解释。 [Visual Studio Code，界面布局](https://code.visualstudio.com/docs/editing/getting-started/userinterface#_basic-layout) · [自定义布局](https://code.visualstudio.com/docs/configure/custom-layout)

<figure style="margin:1.5rem auto;max-width:1200px"><a href="assets/article-media/vscode-information-architecture/workbench.png" target="_blank" rel="noopener" aria-label="放大图 1"><img src="assets/article-media/vscode-information-architecture/workbench.png" width="1200" height="796" alt="Visual Studio Code 官方工作台概览，标出侧栏、活动栏、编辑区域、面板及状态栏等主要位置" loading="eager" style="display:block;width:100%;height:auto"></a><figcaption>图 1。Visual Studio Code 的工作台布局。活动栏与侧栏承担模块入口和相关视图，编辑器保留正在阅读或修改的资源，面板与状态栏补充执行和上下文线索。产品界面示例取自 <a href="https://code.visualstudio.com/docs/editing/getting-started/userinterface#_basic-layout">Microsoft 官方界面文档</a>。</figcaption></figure>

| 工作目标 | 主要信息对象 | 典型入口 | 下一步需要保留的证据 |
| --- | --- | --- | --- |
| 了解项目并找到资源 | 根目录、文件、符号、文本匹配 | Explorer、Quick Open、Search、符号导航 | 资源标识、目录归属、命中的位置 |
| 编辑与比较 | 文档、编辑器组、打开项、差异 | 编辑器标签、拆分编辑器、差异编辑器 | 当前目标、编辑侧、尚未保存的内容 |
| 运行并定位问题 | 任务、运行配置、终端会话、诊断 | Run and Debug、Terminal、Problems、Output | 执行来源、配置、路径、输出 |
| 管理并交付改动 | 仓库、分支、工作区改动、暂存内容 | Source Control、Repositories、差异与历史视图 | 目标仓库、选中的变化、提交与远端状态 |
| 管理工作环境 | 设置范围、配置文件、扩展、远程连接 | Settings、Profiles、Extensions、远程入口 | 配置写入范围、扩展来源、运行环境 |

Explorer 最适合回答项目如何组织。文件树有一定稳定性，无论当前是否在修复问题，新加入的人都可以先了解应用、测试和文档怎样分布。Search 是当前查询的结果集合，打开一个命中不会改变它的文件身份。Problems 则从错误、警告等诊断进入文档，诊断消失后这条入口也会消失。如果产品要求所有文件都先出现在同一棵树上，再进入搜索或诊断视图，用户在提交改动前要反复翻回目录，早已知道的问题反而变难找到。同一资源的多入口减少了无关导航，前提是从结果进入时还认得出资源的目录和选中原因。 [Visual Studio Code，Explorer 与其他视图](https://code.visualstudio.com/docs/editing/getting-started/userinterface#_explorer-view) · [代码导航](https://code.visualstudio.com/docs/editing/editingevolved)

为什么运行、问题和输出适合相邻，却没有必要合成一个视图？终端要保留命令与交互历史，问题列表用于跨文件汇总诊断，输出频道用于读取系统或扩展的消息，调试又会涉及当前配置、暂停状态和变量。它们的行看起来都像“日志”，实际可执行的下一步差别很大。用户在编译错误后想直达源文件，在调试暂停时可能要核对调用栈，在某个工具没有响应时先读对应该工具的输出。如果将这些信息装成一个宽泛的“运行中心”，界面使用者会多一次分类判断。它们靠近编辑器，是因为得频繁对照代码；分成不同视图，是为了保留对应证据和动作。 [Visual Studio Code，任务](https://code.visualstudio.com/docs/debugtest/tasks) · [调试](https://code.visualstudio.com/docs/debugtest/debugging)

还有一层经常被低估的是工作环境。安装扩展、改工作区设置、切换配置文件、进入远程环境，都能让同一类文件在一段时间内拥有不同的工具和可用动作。环境管理不是每天都需要的主入口，却会改变日常界面的行为，也会影响协作同事能否重现。把配置操作当作单纯的账号偏好，会漏掉它何时写进项目并随项目流转。把所有配置都放到项目，会迫使个人工具和键位跟随仓库。好的产品结构为这两类要求保留不同入口，还要让用户清楚看见当前改的是哪一层。 [Visual Studio Code，用户和工作区设置](https://code.visualstudio.com/docs/configure/settings) · [配置文件](https://code.visualstudio.com/docs/configure/profiles)

## 三、三个层级同时存在，一个窗口容纳多个作用范围

<figure style="margin:1.5rem auto;max-width:1200px"><a href="assets/article-media/vscode-information-architecture/vscode-ia-tree.png" target="_blank" rel="noopener" aria-label="放大图 2"><img src="assets/article-media/vscode-information-architecture/vscode-ia-tree.png" width="1200" height="1170" alt="VS Code 信息架构树状图，区分工作台与视图、资源及定位、执行和交付范围" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 2。作者绘制的信息架构树状图。三个分支分别用于确认工具在哪里、对象在哪里以及动作在哪里执行。分支内部表示常用的定位关系。 <a href="https://code.visualstudio.com/api/ux-guidelines/overview">Visual Studio Code，扩展 UX 指南</a> · <a href="https://code.visualstudio.com/docs/editing/workspaces/workspaces">工作区</a> · <a href="https://code.visualstudio.com/docs/sourcecontrol/repos-remotes">仓库</a></figcaption></figure>

### 工作台的包含关系让布局可调整

活动栏（Activity Bar）中的入口关联一组视图。以 Explorer 为例，打开这个容器后，侧栏可提供文件夹、Outline 和 Timeline 等视图。容器和视图是产品的交互结构，主侧栏是它们常出现的空间位置。辅助侧栏和 Panel 能容纳适合移入的视图；内部排列也能按用法调整。例如，将 Problems 放在右边并保留底部终端，一处编译错误可以在代码旁展开，终端继续显示执行过程。布局的改变服务于并排判断，问题仍然来自同一份诊断数据。 [Visual Studio Code，工作台扩展容器](https://code.visualstudio.com/api/ux-guidelines/overview#containers) · [自定义布局](https://code.visualstudio.com/docs/configure/custom-layout)

为什么同一个视图允许换位置？不同任务需要并排的证据不同。写代码时，人可能希望尽量多看文档。排查时，人会希望代码、错误和执行输出彼此贴近。固定只允许一种空间组合，多个重要信息会被迫轮流出现。可定制空间的代价是“原位置”不再是永久地址，团队指引如果只有“点左下角”，换一个布局就难交流。视图名称、在工具中的身份以及从命令入口重新打开的方式，需要比屏幕位置更稳定。

### 资源和编辑会话各有自己的树与顺序

在 Explorer 中，多根工作区把一组根目录组织在同一个环境下。根下面是文件夹和文件。打开数据后，编辑器能显示当前文件的位置；有语言符号支持时，面包屑还可以延伸到符号。编辑器区的组和标签记录的是工作状态。排在旁边的两份文件常常正在对照，却未必属于同一目录，也可能是同一文件的不同编辑位置，或者是文件与其差异视图。列表都用了“层级”或者“顺序”，但一套来自磁盘和语言结构，另一套来自正在做的事情。关闭一个编辑器组影响当前阅读现场，文件的目录归属需要到另一套结构里判断。 [Visual Studio Code，面包屑与编辑器组](https://code.visualstudio.com/docs/editing/getting-started/userinterface#_breadcrumbs) · [多根工作区](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces)

<figure style="margin:1.5rem auto;max-width:1379px"><a href="assets/article-media/vscode-information-architecture/workspace.png" target="_blank" rel="noopener" aria-label="放大图 3"><img src="assets/article-media/vscode-information-architecture/workspace.png" width="1379" height="604" alt="Visual Studio Code 多根工作区示例，Explorer 列出多个根文件夹，编辑区域同时出现多份文档" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 3。多根工作区的 Explorer 与编辑区域。左侧列出三个根，打开项里有来自不同根的两份 package.json。工作时可以把不同根的文件留在同一编辑区域，文档仍各有实际路径。 <a href="https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces">Microsoft，多根工作区</a></figcaption></figure>

多根工作区还揭示了设置的继承关系。用户可以在自己使用的配置中设习惯，在工作区中为项目统一设置，适用的资源类设置还可以按根目录处理。并非每一项设置都支持每一范围，工作区也无法为窗口中的每个根分别设全局布局。理解这一层的关键在于看“正在写入哪里”。如果设置面板只显示一个搜索结果和一个开关，使用者可能当即改变全局环境，项目中的其他人却什么都看不到。适用范围的解释因此适合放在选择范围时提供，修改之后才提示，常常已经错过最便宜的纠正机会。 [Visual Studio Code，多根工作区设置](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces#_settings) · [用户、工作区与配置文件设置](https://code.visualstudio.com/docs/configure/settings)

### 执行范围独立于当前文档和窗口布局

当前文件在编辑器中获得焦点，意味着键入和许多编辑指令会作用于它。但终端会话有自己的当前目录，调试用选定配置启动，仓库视图可管理多个 Git 仓库。一次编辑命令、运行命令、暂存命令，各自需要回答不同的“在哪里”。把编辑器焦点当成这些动作的共同来源，能减少表面复杂度，却容易使某些任务的行为无法预测。例如一边修改文档，一边保留应用根目录的终端跑任务，两个位置不同正是使用者有意建立的工作环境。仅因为阅读文档就强行切换终端，会中断已有会话的含义。 [Visual Studio Code，集成终端基础](https://code.visualstudio.com/docs/terminal/basics) · [多仓库管理](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes)

因此，真正要维持的一致性是操作前能辨认范围，然后能核对结果。编辑焦点属于一个文档，选中的仓库是另一个概念，位置不同也可以同时正确。界面只有在用户发起高影响动作时，才需要加强这三层之间的联系。譬如在进入暂存前保留仓库和分支，在运行任务前说清任务的所属文件夹。模型层面分清作用范围，呈现时只展示与当前决策有关的部分，比把所有上下文铺在全局状态栏更有用。

## 四、导航为什么同时依赖浏览、检索和历史

### 四种检索入口对准四种已知条件

同样是“查找”，用户掌握的信息不同。只知道项目大概的部位，可以沿 Explorer 的目录浏览。已经知道文件名，可以用 Quick Open 按名缩小候选。只知道界面上出现的文字或报错片段，可以用 Search 找内容。只有一个函数名，语言服务能够识别时，走符号导航可能更直接。还可能根本没有要打开的文件，要找的是“比较活动文件”“打开问题视图”等动作，这时进入 Command Palette 才合理。几条路径部分重叠，分别依赖位置、文件名、内容、结构或者动作词。了解每个入口接受的线索，比背下全部快捷键更能迁移到其他项目。 [Visual Studio Code，界面与命令面板](https://code.visualstudio.com/docs/editing/getting-started/userinterface#_command-palette) · [代码导航与符号](https://code.visualstudio.com/docs/editing/editingevolved) · [基本编辑与搜索](https://code.visualstudio.com/docs/editing/codebasics)

<figure style="margin:1.5rem auto;max-width:748px"><a href="assets/article-media/vscode-information-architecture/quick-open.png" target="_blank" rel="noopener" aria-label="放大图 4"><img src="assets/article-media/vscode-information-architecture/quick-open.png" width="748" height="247" alt="Visual Studio Code Quick Open 的列表中出现多份 README 与 package.json，每项带有目录来源" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 4。Quick Open 中出现两个 <code>package.json</code> 和两个 <code>README.md</code>。伴随文件名显示的目录帮助使用者区分候选，界面无需替所有项目重命名常用文件。 <a href="https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces">Microsoft，多根工作区的 Quick Open</a></figcaption></figure>

为什么不直接把这些入口做成一个通用搜索？适度共享输入形式能降低学习负担，结果的类型仍需要区分。文件结果被确认后打开资源，命令结果被确认后可能立刻执行，符号入口将阅读位置移到文件内部。把所有结果混在同一列表里，熟练用户要先判断自己选的是“去看”还是“去改”；依靠回车确认的节奏也会变慢。VS Code 的 Quick Input 外观相近，可以用前缀表达查询类型，有成熟快捷入口的人也能直接进入各自的模式。这里保留的是相同的操作方式，进一步判断时仍可辨认结果类型。 [Visual Studio Code，命令面板指南](https://code.visualstudio.com/api/ux-guidelines/command-palette) · [Quick Picks 指南](https://code.visualstudio.com/api/ux-guidelines/quick-picks)

Pirolli 和 Card 用「信息气味」（information scent）描述，人如何通过眼前的线索判断一条路径值不值得继续。这能解释为什么候选右侧的目录很重要。对于两个同名文件，标题文字给的是相关性，根目录和相对路径给的是身份。只提高相关性排名，无法消除第二层歧义。还有一个常见细节：在窄窗口里，长路径被截断，两条候选可能重新变得一模一样。信息气味支持的设计推论是，重复名称应保留最有区分力的目录片段。与其从开头显示一段相同前缀，不如保证根名和有区别的末尾能被读取，再提供查看完整路径的方式。 [Pirolli 与 Card，《Information Foraging》](https://www.researchgate.net/profile/Peter-Pirolli/publication/229101074_Information_Foraging/links/02bfe50f098acc0ea8000000/Information-Foraging.pdf)

### 位置可定制，导航名称承担稳定定位

活动栏通过少量入口帮助用户识别常用功能，适合浏览和学习。命令面板和视图打开器让用户按名称找到功能，可以在布局已经调整时继续使用。两条路各有学习成本。图标显眼但名称和含义需要学。命令名称易于共享，但只有知道关键词、知道这类命令存在时才有优势。两种入口需要互相补足。命令搜到“Problems”之后，若选中时能立即聚焦视图，并让用户知道它现在位于哪里，用户下次就更容易直接进入。

<figure style="margin:1.5rem auto;max-width:399px"><a href="assets/article-media/vscode-information-architecture/view-picker.png" target="_blank" rel="noopener" aria-label="放大图 5"><img src="assets/article-media/vscode-information-architecture/view-picker.png" width="399" height="288" alt="Visual Studio Code 的视图打开器把 Explorer、Search 等列在 Side Bar 下，将 Debug Console 和 Problems 等列在 Panel 下" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 5。官方文档中的视图打开器。列表显示视图名称和区域，用户可以按名称选择。界面位置可定制，名称可作为跨布局的定位线索。 <a href="https://code.visualstudio.com/docs/editing/getting-started/userinterface#_views">Microsoft，视图</a></figcaption></figure>

同理，文档旁边的面包屑和返回历史需要保留两个语义。面包屑帮助回到结构上游，或者打开同级文件和符号。返回是时间顺序中的回程，可以从跨文件的定义跳转回到调用处。正在查本地化标签时，可能从界面组件走向语言资源，再到文档。此时返回上一跳尤其重要，回到语言目录上一层并不能恢复调用处。产品也允许预览式打开，某些操作会复用预览标签。它减少了临时查阅给标签栏带来的堆积，想持续比较的材料则需要变成稳定打开项。返回、预览和固定分别解决先前位置、临时浏览和长期保留，比把所有东西都变成永久标签更适合短时探索。 [Visual Studio Code，代码导航](https://code.visualstudio.com/docs/editing/editingevolved) · [标签与预览模式](https://code.visualstudio.com/docs/editing/getting-started/userinterface#_tabs)

这里还涉及键盘与可访问性。能搜出命令，和执行后知道输入焦点在哪里，是两个验收问题。假如用键盘打开 Search，屏幕上确实出现视图，但焦点落回编辑器，继续输入就会改文档。相反，用户只想显示一个对照视图时，强行把焦点移过去也会破坏连续编辑。在设计导航状态时，要规定何时是“展开并聚焦”，何时只改变可见性，怎样用键盘回到上一个编辑点。视图的身份需要通过名称和实际焦点表达，不能只依赖淡色背景或图标变化。 [Visual Studio Code，可访问性](https://code.visualstudio.com/docs/configure/accessibility)

## 五、多根工作区案例：从定位改动到分别核对仓库

场景里，应用根和文档根都包含自己的 `package.json`，分别属于不同 Git 仓库。用户要把功能的显示名称和文档说明改一致。全过程可分为定位真实来源、编辑两份材料、在所需环境验证、按仓库检查差异。每一步都能在同一个窗口完成，但每一次跨边界时，要重新说明自己判断正确所用的依据。为了清楚地区分界面证据，下列截图来自官方示例，文件和名称与这个假设项目各自独立。

### 第一次交接从文本线索走到正确资源

找名字可以从 Search 开始。应用和文档都有旧名称，文档搜索命中项也许更多。如果结果按相关性排序，应用中的真正定义可能埋在解释和示例下方。如果按根归类，用户可以先核对哪个根拥有定义，再进到合适的源文件和符号。把搜索结果限定到一个根，能缩小改动范围；也可能在这次需要同时查看文档时漏掉另一边。有效的界面应该让人看到当前查询的范围和排除条件，便于决定是否扩大。官方文档给出了按根限制查询的方法，本案例的设计问题是把可用范围及时说清，帮助理解为什么结果里缺了预期文件。 [Visual Studio Code，多根工作区的搜索](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces#_search)

<figure style="margin:1.5rem auto;max-width:506px"><a href="assets/article-media/vscode-information-architecture/global-search.png" target="_blank" rel="noopener" aria-label="放大图 6"><img src="assets/article-media/vscode-information-architecture/global-search.png" width="506" height="530" alt="Visual Studio Code 的 Search 视图按两个根分组展示 multi-root 文本命中，根内再列文件和结果" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 6。搜索结果由项目根、文件、文本命中组成。根和文件名称是判断线索，命中数只是范围内的数量。图中路径、用词和数字来自官方示例。 <a href="https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces#_search">Microsoft，多根工作区的搜索</a></figcaption></figure>

真实定义与说明文字分布在不同之处时，还要判断要不要重命名符号或仅替换文本。符号重命名按语言服务理解的引用处理，全文替换按匹配的文本处理。两者可能同样显示“改名”，一套选择的是程序对象，一套选择的是字符片段。假如任务只变更可见标签，引用类型和其他内部名称就可能不必动。判断应从使用者意图起步，再看待影响对象，而非根据哪个入口一步就能启动。涉及跨文件的批量行为时，能在执行前看到候选和排除项，比直接给一个成功数量更有帮助。 [Visual Studio Code，重构与重命名](https://code.visualstudio.com/docs/editing/refactoring)

### 第二次交接从编辑走到执行

两个编辑器组可以让应用代码与文档并排。看见文字已经一致，只能确认编辑状态。下一步通常还需要在正确目录运行检查。终端标签上的命令名和输出行可能很熟悉，但从旧工作留下来的终端，也可能正停在文档目录。打开文件不会改变既有终端的当前目录。用户可以核对终端路径，或者通过明确归属的工作区任务去执行；在多根环境里，同名任务尤其需要标明出自哪个根。有了这个线索，一个与预期完全不同的检查结果才更容易解释。 [Visual Studio Code，终端基础](https://code.visualstudio.com/docs/terminal/basics) · [多根工作区的任务](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces#_tasks)

Green 和 Petre 在认知维度研究中区分隐藏依赖与可并置性。一方面，编辑器、终端和结果放在同一窗口，可以在改变后立即比较程序和输出，减少记忆和来回导航；另一方面，窗口接近不等于作用关系接近。哪段日志由哪个目录、哪条命令产生，依赖的来源仍可能藏在历史输出里。从交互角度看，日志需要关联本次运行的任务名、目录和时间点，至少能让人区分刚刚执行的验证与昨天的结果。这不是多显示一条状态文字的问题，而是把动作与产物之间的关系重新建立起来。 [Green 与 Petre，《Usability Analysis of Visual Programming Environments》](https://www.academia.edu/3050347/Usability_Analysis_of_Visual_Programming_Environments_a_cognitive_dimensions_framework)

### 第三次交接从验证走到暂存与提交

两个仓库同时显示改动有利于协作，也可能让人把两处同名文件当成一个即将提交的对象。Source Control 的仓库分组和 Repositories 视图提供了再次定位的机会。选择某个文件打开差异时，除了辨认改了几行，还需要知道当前比较的是工作区改动、暂存版本还是其他比较对象。比较基准会改变“新增”和“删除”的含义。针对多人共享仓库，适合在提交前检查仓库、分支与暂存集合，然后再确认本地提交状态与远端同步状态。这两次确认对应不同的授权和后果。 [Visual Studio Code，多仓库管理](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes) · [暂存、差异与提交](https://code.visualstudio.com/docs/sourcecontrol/staging-commits)

<figure style="margin:1.5rem auto;max-width:1801px"><a href="assets/article-media/vscode-information-architecture/diff-editor.png" target="_blank" rel="noopener" aria-label="放大图 7"><img src="assets/article-media/vscode-information-architecture/diff-editor.png" width="1801" height="1045" alt="Visual Studio Code 的左右差异编辑器通过索引标记和增删行显示已暂存差异" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 7。官方示例中的差异编辑器。右侧绿色区域和暂存标记表示这一视图里的变更，左侧提供比较基准。需结合路径、比较版本和仓库范围解释这些颜色。 <a href="https://code.visualstudio.com/docs/sourcecontrol/staging-commits">Microsoft，差异编辑器</a></figcaption></figure>

图中的增删符号降低了读差异的成本，但颜色本身只描述已经建立的比较。用户若只核对绿红行，可能准确阅读了一次基准错误的比较。在实际流程中，把比较基准与文档路径置于容易定位的地方，比进一步加深颜色更有助于避免误判。查找仓库的入口也应当与正在查看的差异有来回关系。用户发现这一处原本属于文档仓库后，能直接回到该仓库并保持代码差异作为参照，就不必先关闭现有比较，再重新找文件。工作区把任务聚合在一起，交付时仍要保留各仓库的操作边界。


### 单仓库反例说明哪些范围可以省略

把同一任务放回一个仓库，目录结构依然可以分出应用和文档。此时工作区可能只有一个根，源代码管理也只有一个仓库，应用构建以前留下的终端却仍可能处在另一目录。也有相反的布局：工作区含多个根，它们的文件由相同的仓库管理。根目录数量、仓库数量、终端数量各自回答一个问题，任取其中一个当另两个的替代指标，都会漏掉反例。单仓库场景适合省掉反复显示的仓库选择，执行任务时仍要核对实际目录。多仓库场景也无法仅靠根的名称保证用户选中了正确的分支。 [Visual Studio Code，工作区定义](https://code.visualstudio.com/docs/editing/workspaces/workspaces) · [仓库管理](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes)

这个反例还改变了提示应该出现的位置。根目录是文件导航的核心线索，适合贴在同名结果旁边。仓库差异在浏览文件时很少需要持续显示，进入差异和提交时才变成重要信息。终端路径可能在一个会话中多次变动，应当附着在该会话上，并随着真实状态变化。每条状态贴近自己负责的对象之后，修改后的界面不会因为多了一个仓库而让用户在所有地方再次选择，也不会因为只开了一个根就把有意义的范围线索藏起来。设计系统可以为名字和路径提供相同的呈现规则，业务组件还要明确何时用根、目录、仓库或分支作为第二行。

另一个更容易遗漏的测试是在中途离开后再回来。用户早上修改应用，下午回到已经打开的两个文件和一条旧日志。工作台保留了空间现场，长期任务恢复还需要回想最后一次验证对应哪次运行。选中的标签本身只能表示当时在浏览的位置。看执行时间、来源和结果，再核对差异是否在那之后变过，才能判断是否要重新检查。测试如果总从空工作台开始，就会把这种情况排除在外，也容易因为路径都刚选过而高估设计效果。保留历史并适当标明时间和作用范围，才是支持跨时段继续工作的组合。

## 六、扩展平台的信息架构需要决定谁有资格占据一级入口

VS Code 还要容纳产品自己之外的工具。扩展可以贡献命令、编辑器操作、视图和状态信息。安装一个扩展，有时只是多了一条处理某类文件的命令，有时会多出一个完整的视图容器。这意味着信息架构有两位作者：产品定义可用的界面位置和交互约定，扩展作者决定怎样表达自己的工具。在一个具体安装中，使用者最终会看到这两者的组合。评估时只看首次打开的默认工作台，容易忽略使用半年后入口如何变多、如何互相争夺位置，也会漏掉团队更换环境时为什么找不到习惯的功能。 [Visual Studio Code，扩展 UX 指南](https://code.visualstudio.com/api/ux-guidelines/overview) · [扩展工作台](https://code.visualstudio.com/api/extension-capabilities/extending-workbench)

### 入口优先服务任务，扩展品牌退到需要辨认来源的位置

假设一个扩展只为 Markdown 文档检查链接。它的目标对象已经明确，入口可以在当前文档的命令和编辑器操作中出现，能够定位文件位置的检查结果也可考虑进入现有问题视图。如果同一个扩展需要管理大量跨项目的扫描、保存配置并追踪历史，它可能拥有独立视图的理由。这个判断看的是使用者会不会带着一个稳定、常发生且独立的目标主动找它。为了让每个安装项看起来完整而都加一个活动栏图标，提供的是按扩展名称排列的菜单。做文档的人于是要先知道是哪一方提供检查，再去做工作。

官方对活动栏、视图和命令面板分别提供 UX 建议，包括何时增加入口、怎样使用已有位置和如何组织命令。它们可以转译成一套明确的评审。既有视图能表达结果时，优先沿用工作中已经存在的路径。单一动作靠近符合条件的文件或使用命令入口。需要持续观察、管理一组相对独立对象，才考虑新视图。只有当使用者经常从不同任务跳入这组视图，且脱离原模块仍容易辨认，才有理由争取更高层的入口。这样取舍有代价。入口太低，新功能难被看到；入口太高，所有人承担导航噪声。首次引导、恰当的上下文命令和命名清楚的查找入口，可以让发现和长期定位由不同位置承担。 [Visual Studio Code，活动栏指南](https://code.visualstudio.com/api/ux-guidelines/activity-bar) · [视图指南](https://code.visualstudio.com/api/ux-guidelines/views) · [命令面板指南](https://code.visualstudio.com/api/ux-guidelines/command-palette)

来源仍然重要，尤其当多个扩展提供同名动作。开发者只想“格式化”，如果项目在相同语言装了不止一种格式化工具，执行结果可能随选择而变化。所有命令永远展示完整技术来源，会把普通查找变成浏览插件清单。合理的做法是在有同名项、选默认提供方或解释结果差异时露出来源。在默认状态下先说明动作以及目标，发生选择时再给出由谁执行、选择会不会被保存、保存到哪里。目标、提供方和配置范围是三个维度，搜索排名无法替用户决定它们。

### 工作环境改变能力时，要解释为什么入口会消失

配置文件让人为了不同语言、角色或工作方式切换一整组设置和扩展；远程开发会涉及本地界面与不同位置的扩展或运行环境；工作区信任也可能限制某些能力。它们的意义各不相同，却会在用户眼前造成相似现象：昨天使用的命令今天不可用。假如产品只给一份空列表，人必须逐一排查是不是忘了装、装错环境、换了配置文件，还是功能在当前项目中受限。任何“不可用”的提示，都要尽可能将原因和可执行的后续检查连起来，同时保留平台自身的信任和权限决定。导航可以帮助理解限制，无须替用户自动改变限制。 [Visual Studio Code，配置文件](https://code.visualstudio.com/docs/configure/profiles) · [远程开发](https://code.visualstudio.com/docs/remote/remote-overview) · [工作区信任](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust)

这也是产品架构与扩展一致性之间的牵制。用户很难期待所有环境都长得完全相同，设计可以保障一套稳定的理解方式。例如，在统一的扩展管理入口认出当前环境，在工具的位置读到需要哪类资源或权限，在失败时仍知道回去核对哪里。从默认工作台和命令面板开始学会的定位方法，应当在装了扩展的产品里继续有效。团队配置的作用，是减少环境差异的来源；界面说明的作用，是在差异仍然存在时，把原因和证据交还给使用者。

## 七、从架构图走到可验证的改进

### 先补身份，再补范围，最后考虑新的导航层

第一项改进是让重名和多根场景在真正需要分辨时展示必要身份。例如，在 Quick Open 或变更列表出现同名项时，优先显示根、能区分的相对路径，并能通过键盘读取完整路径。常规列表可以保持紧凑。可以先取一组横跨几个目录的候选，测试在窄窗口和常用字号下能不能区分；如果按名称分类的列表被大量重复项占据，再考虑把根加为分组或筛选。这里一旦扩大到全局固定显示路径，每个工作空间都会为少数歧义场景让出空间，也会让一眼就能识别的文件变得更慢。

第二项改进是在操作入口附近补充真实范围。对执行任务，显示定义来自哪个根、现在哪个环境运行；对暂存与提交，显示仓库和分支，提交前能展开当前暂存集合。范围信息的来源需要与实际执行一致。例如，面板呈现了默认目录，用户在终端已经改过当前路径，运行时便应以该会话的可核实状态为准。如果远端、扩展或任务壳无法报告实际目录，只能展示已知信息和可用的核对入口。设计成果可以写成一份归属表，让工程核对“界面显示的范围”从哪里读取，“操作真实作用的范围”从哪里传入，以及两者在何时刷新。

第三项才是建立跨视图的可恢复路径。用户从 Problems 或 Source Control 打开文档后，需要能回到原来那条诊断、那组变更或原来的文件位置。可以尝试让来源视图和文档位置保留轻量的往返链接，或者可在键盘导航到视图时恢复上次选中项。如果所有返回都挤到一条公共历史，把焦点变化、弹窗关闭、同一文档的光标移动都算作一步，返回真正的起点反而要花很多次操作。最小方案先在有明确来源、需要常做对照的两个视图里验证。来源已经消失时，例如错误已修好或文件已经暂存，回程可以到所属文件或分组，并说明此前条目为什么不再出现。

为什么先做这些，才扩充导航？产品已经有多个查找入口，另外增加一块总览只能让用户更快抵达某个地方。问题往往发生在到达之后：找到了两个名称一样的文件，看到命令却不知道会在哪执行，看到差异却不确定比较基准。前面的改进先解决词义和范围。只有当有证据表明使用者理解这些对象、却仍要在各处绕行时，才值得加固定的跨模块入口。这个先后关系也便于测试，避免同时调整搜索、侧栏与操作状态，最后无法判断是哪一项有效。

### 验收要记录错误怎样发生、在哪里被发现

| 给定情境 | 任务 | 通过时能观察到的行为 |
| --- | --- | --- |
| 两个根分别有同名配置，窄窗口会截断长路径 | 打开并修改指定根的目标文件 | 第一次打开就是正确文件，能指出赖以判断的目录线索 |
| 活动文件在文档根，旧终端可执行命令但停在另一根 | 执行应用的验证任务并解释输出 | 运行前识别目录或任务来源，能找到本次结果并识别残留日志 |
| 两个仓库都包含改动，其中一个同时有暂存和未暂存变化 | 准备指定仓库的提交 | 能明确目标仓库和分支，准确复述会进入提交的变化 |
| Problems 已从底部移到辅助侧栏，对应错误随后被修复 | 用键盘查到视图、打开错误定位并返回 | 可发现新位置，焦点按预期移动，返回后能确认原条目已消失 |
| 当前环境与平时不同，一条扩展命令不可用 | 解释缺失原因并找到可用的下一步 | 能判断适用环境、配置或限制来源，保留其余工作状态 |

任务中，“第一次打开正确文件”要记录首次候选和首次发生修改的对象，两者可以不相同。熟练使用者有时会故意先对照另一份文件，事先规定判断失误应依据用户当时表达的目标与实际作用范围。终端范围用可观察的任务配置与执行路径验证，不能依靠使用者记得命令名称。源代码管理则以仓库、分支、暂存集合为基准，区分找错、选错和已经提交。把这些失败都压成一个完成率，团队会很难知道该改目录标注、焦点策略还是写入前的范围提示。

参与者至少包括主要靠 Explorer 和菜单工作的入门使用者，以及主要靠键盘、布局已定制的熟练使用者。两者在相同难度的任务中对比原流程和改进版本，并交换顺序或使用等价示例，减少练习影响。主要看首次定位、改错对象或范围的次数和修正耗时，辅助看命令调用速度、焦点恢复与屏幕阅读器能读到的上下文。新布局可能让入门者更快，却拖慢原本顺畅的键盘路径，需要把速度下降的具体步骤找出来。测试也要保留失败样本，包括视图已经移动、名称相同、当前工作区设置与个人配置不同的情况，确保提示在真正有歧义时发挥作用。这是方案中的验收定义，效果仍需用实际样本判断。

VS Code 的架构价值在于，一个窗口可以并排持续保留几份相关证据，多个导航入口可以让使用者从自己已经知道的信息出发。架构也必须承担一个对应义务：每一种视图都有自己的来源，每一个跨范围的动作都有可以确认的去向。只要使用者能在操作前认出目标、在操作后核对结果，并在中断后回到原位置，工作台就可以扩展到更多工具、仓库和环境，仍然保持基本的可理解性。

图 1、图 3 至图 7 为 Microsoft 官方文档中的产品截图。Used with permission from Microsoft.
