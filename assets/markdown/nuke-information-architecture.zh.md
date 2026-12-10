# Nuke 的信息架构：从合成节点到可交付画面

作者：李鹏飞  
发布于：2026-12-04  
AI 辅助：Codex  
关键词：Nuke · 信息架构 · UI/UX · 节点式合成 · Viewer · Write  
原文链接：https://lipengfei.top/nuke-information-architecture.html

Nuke 是 Foundry 开发的节点式合成软件，主要用于影视、动画和视觉特效的后期制作。合成师可以把实拍、三维渲染和其他图像素材组合成一个镜头，用节点记录抠像、调色、合并等处理，再将结果输出为图像序列或视频。本文聚焦 Nuke 的合成工作区。 [Foundry，Nuke 产品介绍](https://www.foundry.com/products/nuke-family/nuke)

一个绿幕镜头已经合好，审片后要求换背景，人物的动作和处理尽量保留。合成师要找到背景从哪里进来，判断人物边缘的灰线来自前景遮罩、残留绿光，还是新背景衬出来的反差，最后确认送审文件确实来自改好的分支。这个任务的难处在于，**正在修改的节点、正在看的画面和最终写出的文件，可能分别指向三个地方。** Nuke 让它们各自独立，便于在修改上游时盯住下游效果。工作区也因此需要让用户随时认出，这三处什么时候对齐，什么时候各自代表不同的状态。 [Foundry，Viewer 节点](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/viewer.html) · [Write 输出节点](https://learn.foundry.com/nuke/content/comp_environment/rendering/output_write_nodes.html)

## 一、研究问题与分析思路

《UI/UX 工程设计规范》用模块划分、页面层级和导航结构描述信息架构。把这三个问题移到 Nuke，可以分别提问。合成工作按什么组织？工作区的窗格和脚本里的对象各自如何分层？用户凭什么在节点、画面和产物之间切换与返回？这三个问题需要在实际任务里一起看。单看顶部菜单容易把 Nuke 理解为分类齐全的工具集，单看节点图又会忽略查看和输出分别有自己的条件。文章用一个换背景的假设情境，结合 Foundry 的官方工作区、抠像和输出示例，检验跨越这些范围时，使用者到底能看到什么。 [《UI/UX 工程设计规范》](https://lipengfei.top/uiux-engineering-design-spec.html) · [Foundry，合成环境](https://learn.foundry.com/nuke/content/getting_started/using_interface/using_compositing_env.html)

Garrett 的《用户体验要素》提供了两种观察尺度。在结构层，要看节点、分支和输出如何建立关系。两个素材输入在 Merge 汇合，属于脚本结构。在框架层，要看用户能否认出画面显示的分支、区分端口，以及通过参数界面返回相应节点。前一种结构决定可做什么，后一种呈现决定用户能否准确理解。这也解释了为什么整理画布和修改连线不能用同一套验收。重新安排节点可以让脚本更好读。改变连线可能直接改变最终画面。 [Garrett，《The Elements of User Experience》](https://www.pearson.com/en-us/subject-catalog/p/Garrett-Elements-of-User-Experience-The-User-Centered-Design-for-the-Web-and-Beyond-2nd-Edition/P200000000272?view=educator) · [Foundry，Merge 节点](https://learn.foundry.com/nuke/content/reference_guide/merge_nodes/merge.html)

本文依据公开文档与截图做界面分析。案例里的审片意见、错误与工作条件用于推理，截图里的项目来自官方文档。文末的设计和测试要求是待验证方案。

## 二、合成模块以中间结果相接

Nuke 左侧工具栏按功能为节点分类，适合回答「哪里有一类工具」。合成师接手一个已经在制作的镜头时，更常问「这部分画面来自哪里」「下一步改动会影响谁」。所以产品的信息架构还需要一张按工作目标和产物排列的表。它把一组节点转译成可核对的职责，也解释为什么调色、重定时或通道处理可能在一份脚本里出现多次。 [Foundry，工具栏和菜单](https://learn.foundry.com/nuke/content/getting_started/using_interface/using_compositing_env.html) · [Foundry，节点操作](https://learn.foundry.com/nuke/content/getting_started/using_interface/working_nodes.html)

| 工作目标 | 主要对象 | 看哪里确认 | 交给下一步的内容 |
| --- | --- | --- | --- |
| 接入并辨认镜头素材 | Read 节点、源路径、帧范围、输入色彩空间 | 节点属性、Viewer 当前输入、项目设置 | 有明确来源和时间范围的图像或通道 |
| 分离主体并处理运动 | 抠像、遮罩、跟踪、变换、重定时 | 遮罩显示、关键帧、前后帧和对应的处理分支 | 可合并的前景、遮罩、运动数据 |
| 组合镜头并调整观感 | Merge、色彩调整、图像空间与部分三维元素 | Merge 端口、输入输出对照、Viewer | 已组合的镜头或可继续复用的中间分支 |
| 检查局部与连续画面 | Viewer 输入、通道、帧、播放范围、显示变换 | Viewer 控件和已连接的节点 | 可复核的判断，例如哪一段边缘仍有问题 |
| 形成送审或交付文件 | Write 节点、输出路径、范围、格式和色彩配置 | 指定 Write、渲染设置、写出的文件 | 一份能被下游找到并重读的产物 |

为什么用产物划分比按节点名单划分更接近真实工作？合成师想换背景时，需要知道哪个分支有独立的背景输入、它在哪里与人物汇合，以及是否也被反射或阴影使用。文件名里出现「背景」只是线索。若一道 Grade 只影响背景，可以留下人物处理；如果它在 Merge 之后，调节可能同时改变两者。相同节点有相同的工具能力，所在分支才决定它在镜头里承担什么职责。产品的设计任务，是让使用者尽快把「调色工具在哪里」翻译成「在哪个位置调色」。 [Foundry，Merge 节点](https://learn.foundry.com/nuke/content/reference_guide/merge_nodes/merge.html)

遮罩也是一种独立的中间产物。用抠像提取透明度以后，合成师可以先看保留区、透明区和边缘过渡，再去看前景叠上背景的观感。如果把所有反馈都压缩为一张最终彩色画面，人物边缘一圈灰可能被归因到多个环节。分开查看时，可以先发现哪里信息不足，再回到合适分支比较。这里的模块边界来自需要检查的信息类型。一个节点的参数可能负责多个处理阶段，画布也无需规定每位合成师只能按表中的顺序工作。 [Foundry，ChromaKeyer 抠像示例](https://learn.foundry.com/nuke/content/comp_environment/keying_with_chromakeyer/keying_chromakeyer.html)

查看与输出也值得单列。Viewer 支持反复挂到不同处理位置，Write 指定将哪个位置的图像以怎样的设置写到哪里。用户保持最终合成在 Viewer 中，能边改上游边判断影响。另一条 Write 也可以插在中途，例如为某段耗时处理写出中间结果。在这里，“最后一步”只是工作意图，不能从画布最低处推断。面向交接的架构图应说明输出是什么、给谁使用，以及如何定位到真正的 Write。 [Foundry，Viewer 节点](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/viewer.html) · [Foundry，Write 输出节点](https://learn.foundry.com/nuke/content/comp_environment/rendering/output_write_nodes.html)

## 三、一个工作区里有三种需要分别读取的结构

<figure style="margin:1.5rem auto;max-width:1200px"><a href="assets/article-media/nuke-information-architecture/nuke-ia-tree.png" target="_blank" rel="noopener" aria-label="放大图 1"><img src="assets/article-media/nuke-information-architecture/nuke-ia-tree.png" width="1200" height="1170" alt="信息架构图分为工作区、脚本及依赖、检查及交付。分别列出窗格、组内节点与连线，以及 Viewer 和 Write 提供的定位线索" loading="eager" style="display:block;width:100%;height:auto"></a><figcaption>图 1。Nuke 信息架构分析图。窗格安排视图，节点及连线描述脚本结构，Viewer 与 Write 对应两条可分别确认的结果路径。作者据官方文档绘制。 <a href="https://learn.foundry.com/nuke/content/getting_started/using_interface/using_compositing_env.html">Foundry，合成环境</a> · <a href="https://learn.foundry.com/nuke/content/reference_guide/image_nodes/viewer.html">Viewer</a> · <a href="https://learn.foundry.com/nuke/content/reference_guide/image_nodes/write.html">Write</a></figcaption></figure>

### 工作区容纳多种观察窗口

右侧的 Properties 用于调整打开的节点参数，Node Graph 用于构建与检查处理结构，Viewer 用于查看接入它的数据。布局示例把画面放在左上、图放在左下，并将属性放在右边。对合成任务，这种并置有实际价值。想判断是不是某个节点造成了边缘变化，可以在看下游画面的同时微调上游参数，用不着在「编辑页面」和「结果页面」之间反复切换。面板也可根据任务重排，长时间做关键帧的人与需要并排检查节点和画面的人，可以保留不同布局。 [Foundry，Nuke Studio 的合成环境与工作区](https://learn.foundry.com/nuke/content/getting_started/using_interface/nuke_studio_environments.html)

<figure style="margin:1.5rem auto;max-width:768px"><a href="assets/article-media/nuke-information-architecture/nuke-workspace.png" target="_blank" rel="noopener" aria-label="放大图 2"><img src="assets/article-media/nuke-information-architecture/nuke-workspace.png" width="768" height="512" alt="Foundry 的 Nuke Studio 合成环境示例，标出了 Viewer、Node Graph 和 Properties 等区域" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 2。Foundry 文档中的 Nuke Studio 合成环境。本文使用这张图说明合成工作区的三种核心视图。图中其余工作区入口由产品版本决定。 <a href="https://learn.foundry.com/nuke/content/getting_started/using_interface/nuke_studio_environments.html">Foundry，Nuke Studio Environments</a></figcaption></figure>

Nuke Studio 还包含以时间线组织镜头的工作环境。时间线上的组织单位通常是片段和序列。合成环境里常见的是 Read、节点依赖和交付分支。切换时即使都能看到一个画面和类似的面板名称，接下来要找的对象仍取决于工作环境。做全产品 IA 时可以画出这两个入口，本文的细读以单镜头合成为主。把一个默认布局当作所有版本的固定页面层级，会把 Studio 的项目组织与 Nuke 的脚本结构混在一起。 [Foundry，Nuke Studio 的合成与时间线环境](https://learn.foundry.com/nuke/content/getting_started/using_interface/nuke_studio_environments.html) · [Foundry，Nuke Studio](https://www.foundry.com/products/nuke-studio)

### 节点位置、包含关系与数据流有不同语义

从脚本进入一个 Group，是进入一个有明确边界的内部节点图。Group 外部可集中处理想公开的参数，并通过相应的输入和输出与其他分支连接。用户可打开内部图查看处理，文档所示的 Group View 也能在主图展开这组节点。节点容器回答的是「这一步归在哪里」。真正决定数据传到哪里的，则是连接和参数引用。比如一支前景可以供最终合成使用，也可以单独连到检查分支。依赖能够分叉、会合，也可以跨过视觉上看起来紧邻的节点。只有把包含关系和依赖分开，信息架构图才不会把所有节点画成一棵从入口走到底的树。 [Foundry，Group 节点](https://learn.foundry.com/nuke/content/reference_guide/other_nodes/group.html) · [Foundry，节点操作与连接](https://learn.foundry.com/nuke/content/getting_started/using_interface/working_nodes.html)

Backdrop 解决的是另一种问题。它可以把节点在画布中视觉归类，并用名称、颜色和区域提醒使用者该处负责什么。它保留各节点及连线的可见性。Group 则把细节收进内部，可控制入口与对外接口。如果一个团队用框标出「人物边缘」，交接时可以从标题找到相关区域，然后沿线核对依赖。这个框的边缘不会隔断输入输出关系。如果团队使用 Group，外面就要有足够信息让接手人判断何时值得进入，例如输入的角色与公开参数的使用意图。团队可以选择前者便于一起读图，或选择后者维持稳定的工具接口。 [Foundry，Grouping Nodes in the Node Graph](https://learn.foundry.com/nuke/17.0v2/content/comp_environment/organizing_scripts/grouping_nodes.html)

Green 和 Petre 在认知维度框架中区分了「可见性」和「隐藏依赖」，也讨论通过视觉标记辅助表达程序结构的做法。Backdrop 的小标题、分区和颜色帮助人读懂制作者的意图，属于辅助线索。遇到跨框连线、引用或多出口，用户还需要检查真实的连接。Group 用封装减少画布复杂度，代价是部分因果关系要进入内部才看得见。这个取舍没有统一答案。日常只改两个参数时，封装可以减少操作负担。接手图看出异常时，能快速找到输入、输出和进入内部的路更重要。 [Green 与 Petre，《Usability Analysis of Visual Programming Environments》](https://www.academia.edu/3050347/Usability_Analysis_of_Visual_Programming_Environments_a_cognitive_dimensions_framework)

### Viewer 的观看条件决定眼前画面的含义

「我现在看的是哪个画面」至少需要知道 Viewer 接的是哪一处、正在看哪一帧，以及当前选择了什么通道或显示方式。选中节点让用户有机会查看或操作这个节点。打开 Properties 是把相关参数置于编辑范围。将某处接入 Viewer 才会改变要检查的来源。Viewer 可以同时连接多个处理位置，多个 Viewer 也能分别留在不同位置。这使用户可以维护一个稳定的对照，而无须因为修改某个上游就放弃最终画面。 [Foundry，属性面板](https://learn.foundry.com/nuke/content/getting_started/using_interface/properties_panels.html) · [Foundry，Viewer 节点](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/viewer.html)

同一个输入在 Viewer 中可以用多种方式显示。例如看 RGB 判断画面颜色，看 alpha 检查透明度，或临时调整显示曝光以观察暗处。它们回答的是不同的问题。观看设置和合成数据分开，用户便可以大胆检查暗部或边缘。相应地，界面必须让人知道正在读的是显示观察、节点输出还是送审文件。在评审里，若只记下「这张看起来没问题」，隔一段时间再打开同一脚本，可能无法知道审过哪一路、哪一帧以及所用的显示条件。 [Foundry，Viewer 控件](https://learn.foundry.com/nuke/content/getting_started/using_interface/using_viewer_controls.html) · [Foundry，OCIO 色彩管理](https://learn.foundry.com/nuke/current/content/comp_environment/configuring_nuke/using_ocio_config_files.html)

## 四、图的规模越大，定位与回程越需要分工

### 节点的类型和实例需要不同的查找路径

Nuke 左侧工具栏按功能组织节点，适合知道任务却还没记住工具名的人。Tab 菜单可以按名称创建节点，适合反复使用、已经知道名称的人。当一个用户说「找一下 Grade」，他可能要新建一个调色节点，也可能在接手别人的脚本时找已有的那个。两种意图需要区分。第一种按工具类型找，选中后引入新对象或建立关系。第二种按当前脚本里的节点查找，使用者需要的是位置、名称、范围和相邻输入。能搜索到内容，只解决了定位的一部分。产品还要让人预判确认以后是「走到一处」还是「做出一处改动」。 [Foundry，Working with Nodes](https://learn.foundry.com/nuke/content/getting_started/using_interface/working_nodes.html) · [Foundry，Searching for Nodes](https://learn.foundry.com/nuke/content/getting_started/using_interface/navigating_node_graph.html)

新建节点的落点又值得单独分析。图里选中了一个节点，用户想把处理插入现有链路，或者另建一支用于对照。两项任务会使用相同的工具名称，但建立的是不同关系。官方文档为插入、另开分支、替换等操作给出了不同方式，选择位置和调用方式会影响是否自动连接。省去手工连线能加快高频操作，前提是使用者在操作后能清楚看到形成了什么连接，尤其是能发现原有路径是否被重接。一张自动滚到新节点却隐藏上游或下游的图，虽显示新工具成功创建，却没有提供足够证据确认脚本结构符合预期。 [Foundry，Adding Nodes](https://learn.foundry.com/nuke/content/getting_started/using_interface/working_nodes.html)

为什么在界面上同时保留可浏览分类与名称检索？信息觅食理论所说的「信息气味」，是使用者通过可见线索估计一条查找路径是否值得继续。应用到 Nuke，已知 ChromaKeyer 时输入名称很直接。只知道要分离人物时，按抠像和遮罩理解产品分类，会比猜厂商的工具名更好起步。返回搜索结果仍需继续说明线索，例如节点类型、脚本中的名称和所属 Group。画布上出现多个「边缘修复」时，名称相似可以反映共同用途，下一步应当显示能分辨实例的上下文，避免让人逐个打开试错。 [Pirolli 与 Card，《Information Foraging》](https://www.researchgate.net/profile/Peter-Pirolli/publication/229101074_Information_Foraging/links/02bfe50f098acc0ea8000000/Information-Foraging.pdf)

### 空间概览、书签和沿线追查各自回答一种失位

画布比屏幕大时，迷失可能只是找不到当前视窗在整个脚本中的位置。导航小地图用一个矩形示意当前可见区域，适合找回大致方向。已有选区时，可以把相应的节点适配到屏幕，回到合适的阅读尺度。已知要去哪个阶段，则更适合使用有意义的节点名、Backdrop 标注或节点书签。在接手脚本时，发现某个混合结果异常，通常还需要沿连接追溯。知道节点在左下角，不能推出它从哪条前景取样。缩放、搜索和追依赖分别回答空间位置、对象身份和因果关系。 [Foundry，Navigating Inside the Node Graph](https://learn.foundry.com/nuke/content/getting_started/using_interface/navigating_node_graph.html)

<figure style="margin:1.5rem auto;max-width:270px"><a href="assets/article-media/nuke-information-architecture/nuke-graph-navigator.png" target="_blank" rel="noopener" aria-label="放大图 3"><img src="assets/article-media/nuke-information-architecture/nuke-graph-navigator.png" width="270" height="133" alt="Nuke 节点图的一段分支，右下角的小地图标出当前可见范围" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 3。节点图小地图。小地图显示眼前是大图的哪部分。要理解当前分支如何把数据送到下一处，仍需要查节点和连线。 <a href="https://learn.foundry.com/nuke/content/getting_started/using_interface/navigating_node_graph.html">Foundry，Panning with the Map</a></figcaption></figure>

Foundry 文档区分临时保存的画布平移与缩放位置，以及配置给节点的书签。临时位置很适合快速对比两块工作区域，文档注明这类位置不随脚本保存，也不能跨不同的节点图恢复。节点书签按名称或标签呈现，适合再次找到某个对象。对团队交接而言，项目中的重要阶段需要能被别人认出，不能依赖上一位操作者留在哪个缩放层级。良好的命名应该表达目的，例如「人物遮罩检查」比只有「检查 1」更能解释入口。「输入参考」「合并后」「送审输出」各回答不同的问题，也应使用不同名称。 [Foundry，Bookmarking the Pan and Zoom Level 与 Bookmarking Nodes](https://learn.foundry.com/nuke/content/getting_started/using_interface/navigating_node_graph.html)

为什么不能把全图永久展开，彻底消除导航？图越大，细小节点会越来越难读，线条相关性也常被交叉打断。只强调全局会牺牲当前动作的准确性。反过来只显示局部，修改一个节点时就难意识到它还被其他分支使用。现有小地图、适配和节点书签代表几种尺度。可以在明确需要诊断时提供少量跨分支入口，例如从当前参数跳回所属节点，或从当前查看的来源找到下一段处理。这样在大图里也能维持局部阅读的舒适度，同时让关键依赖有机会被发现。 [Foundry，Properties Panel Controls](https://learn.foundry.com/nuke/content/getting_started/using_interface/properties_panels.html)

## 五、同一个镜头的三次确认

换背景的任务可以先把三个时点分开。第一，找到真正替换的输入。第二，确认图上的修改改善了想解决的问题。第三，核对送审交付来自预期的分支，具有可复核的路径与范围。如果把工作汇报压缩成「已经改完」，三个时点很容易被混为一谈。下面用官方示例中可核对的界面说明这些差别，案例中的审片要求用来推演设计问题。

### 从最终画面追到真正的背景输入

使用者首先看到有问题的合成画面。最短的定位起点通常是正在显示画面的那条分支，再沿节点图找到人物和背景汇合的位置。Merge 节点的 A、B 各自承担输入角色。以常见 over 操作为例，A 是叠加在 B 上的图像。画布手工安排的上下左右位置能帮助阅读，但对端口角色没有替代作用。团队从左到右布图或者从上到下布图都可以，接手者在执行具体修改前仍要查端口。也要核对是否选到了别处出过的背景中间件。它的上游可能有专门的调整，换成新的源文件后，额外的处理有可能仍应保留。 [Foundry，Merge](https://learn.foundry.com/nuke/content/reference_guide/merge_nodes/merge.html) · [Foundry，Merge Operations](https://learn.foundry.com/nuke/content/comp_environment/merging/merge_operations.html)

此处的设计问题是，画面和脚本的定位依据是否接得起来。用户说「右侧景物」，图上可能有多个 Read，而且名称沿用自动命名。画面上的语义和脚本上的符号需要靠「它和哪些节点汇合」「在哪个阶段被查看」建立对应。脚本制作者能用标签、Backdrop 或镜头命名补充线索，平台则能帮助使用者从当前 Viewer 找到确切来源，并给出从这里回到查看状态的路。仅根据整个画面点选某物，通常无法推出哪个节点拥有唯一责任，因为颜色、遮罩和变换都可能由多处贡献。 [Foundry，Viewer 节点](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/viewer.html) · [Foundry，节点图分组](https://learn.foundry.com/nuke/17.0v2/content/comp_environment/organizing_scripts/grouping_nodes.html)

### 在同一检查位置比较不同证据

换成亮一点的新背景以后，原来在暗底不显眼的人物边缘可能暴露出来。检查前先让界面说明正在看的是什么。如果同一 Viewer 接入处理前、处理后或者最终合并的位置，可以通过 A、B 输入缓冲与显示模式做对照。Viewer 的 A、B 表示当前比较的两路画面。Merge 的 A、B 则是合成运算的输入。字母可以相同，颜色或位置也可能相似，意义由对象与位置决定。读屏时如果只显示「A」或「B」，不标明它是比较对象还是合成端口，用户很难在两处来回核对。 [Foundry，Viewer 复合显示模式](https://learn.foundry.com/nuke/content/getting_started/using_interface/guides_masks_modes.html) · [Foundry，Merge](https://learn.foundry.com/nuke/content/reference_guide/merge_nodes/merge.html)

<figure style="margin:1.5rem auto;max-width:2872px"><a href="assets/article-media/nuke-information-architecture/nuke-viewer-controls.jpg" target="_blank" rel="noopener" aria-label="放大图 4"><img src="assets/article-media/nuke-information-architecture/nuke-viewer-controls.jpg" width="2872" height="801" alt="Foundry 标注的 Nuke Viewer 工具栏，左部为通道选择与 Viewer Process，中部为 A、B 输入比较位置" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 4。Viewer 工具栏主要检查位。先看左侧的通道与显示设置，再看中部 A、B 比较输入。对照之前要把帧和其他观看条件也检查一遍。 <a href="https://learn.foundry.com/nuke/content/getting_started/using_interface/using_viewer_controls.html">Foundry，Using the Viewer Controls</a></figcaption></figure>

为了定位灰边，可以先看 alpha 通道，观察边界和过渡是否按预期保留。再回到 RGB 看前景边缘的颜色，然后叠到新背景核对。透明度看起来正常，仍可能存在颜色污染、前景处理方式不匹配，或者与新背景之间的对比问题。若只在一个画面上调一个滑块直到「看上去舒服」，可以修掉眼前这个症状，也可能在不同帧里让本不应消失的细节丢失。Viewer 让检查者对一个位置做多种观察。设计的关键，是在切走通道之后还能找到回到原比较的方式，避免把检查状态误当成需要修改的源数据。 [Foundry，Viewer 控件](https://learn.foundry.com/nuke/content/getting_started/using_interface/using_viewer_controls.html) · [Foundry，ChromaKeyer](https://learn.foundry.com/nuke/content/comp_environment/keying_with_chromakeyer/keying_chromakeyer.html)

<figure style="margin:1.5rem auto;max-width:828px"><a href="assets/article-media/nuke-information-architecture/nuke-chroma-sampling.png" target="_blank" rel="noopener" aria-label="放大图 5"><img src="assets/article-media/nuke-information-architecture/nuke-chroma-sampling.png" width="828" height="565" alt="Nuke Viewer 中的绿幕取样，红色矩形在人物右上方标出选择的取样区域" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 5。Foundry 抠像示例中的 Viewer 取样。圈定的是用来选取背景色的区域，取样范围属于操作线索。 <a href="https://learn.foundry.com/nuke/content/comp_environment/keying_with_chromakeyer/keying_chromakeyer.html">Foundry，Keying with ChromaKeyer</a></figcaption></figure>

<figure style="margin:1.5rem auto;max-width:828px"><a href="assets/article-media/nuke-information-architecture/nuke-chroma-keyed.png" target="_blank" rel="noopener" aria-label="放大图 6"><img src="assets/article-media/nuke-information-architecture/nuke-chroma-keyed.png" width="828" height="565" alt="同一抠像示例中绿底区域在展示画面里变黑，人物仍留在画面中" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 6。官方示例的处理后视图。可对照图 5 的取样位置、人物轮廓和原绿底位置。图中是可见画面，透明度与边缘保留情况仍应另看 alpha，叠入新背景后也需要复核。 <a href="https://learn.foundry.com/nuke/content/comp_environment/keying_with_chromakeyer/keying_chromakeyer.html">Foundry，Keying with ChromaKeyer</a></figcaption></figure>

Hutchins、Hollan 和 Norman 在直接操作研究中，把用户从系统给出的表现判断「结果是否满足目标」所需跨越的距离称作评估鸿沟。这里的「直接」取决于画面能否带上解释条件。观众用肉眼察觉边缘是第一步。如果能同时认出这是第几帧、哪个节点输出、哪种通道，以及是否启用 Viewer 的显示处理，就能知道这张图支持什么结论。只有画面看起来清楚，不代表反馈已经能直接用来评估任务。将比较条件贴近看到的画面，减少的是解释成本。 [Hutchins、Hollan 与 Norman，《Direct Manipulation Interfaces》](https://hci.ucsd.edu/hollan/direct-manip.pdf)

### 时间范围和当前帧是两种证据

静帧对照特别适合判断轮廓和颜色，镜头中的问题也可能只在动作幅度最大或者画面转亮的几帧出现。Viewer 时间轴提供全局、随当前输入与自定义等范围来源，还能设置实际预览的播放区间。Read 有自己的源范围和范围外处理方式。比如背景只到某一帧，范围外设置为保持末帧时，播放仍会看见背景，连续出现相同画面也可能符合设置。渲染对话框又可以指定本次写出哪一段。设计分析要把「源素材实际覆盖」「正在播放」「准备输出」分开。只看底部的一组数字，无法知道这个数字在三个范围里扮演哪一种角色。 [Foundry，Viewer 时间线与范围来源](https://learn.foundry.com/nuke/content/getting_started/using_interface/using_viewer_controls.html) · [Foundry，Read 节点](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/read.html)

为什么不统一三个帧范围，省掉这个判断？为了检查边缘闪烁，用户希望只循环三秒，对新背景素材仍要保留原来的可用范围，送审则可能包含镜头前后额外几帧。三种范围各自独立，用户才能局部诊断又不改变交付。重要的是可以看出当前数字由谁提供，何时继承项目默认值，何时已经变成这次手动检查或输出的设置。用户如果只想把播放区间收窄，不应因此担心源被裁或下一次交付范围已经确认。更好的反馈是就地说清当前正在改的是哪段范围，在真正开始写出时再次提供相应的核对。

判断片段到了结尾是否需要重新处理时，读一个帧号也不够。还要问这帧由哪个源序列、哪项重定时或范围外规则产生，以及两组对照是否保持了同一时间意图。把同一帧号下不同时间条件的画面摆在一起，可能让合成师以为色彩或遮罩发生变化。比较工具除了让两种画面并排存在，也要让与本次比较有关的来源和时间条件能被看见。这与颜色一致性的逻辑相同。判断差异之前，先知道有哪些条件已经对齐，哪些条件本来就要分别检查。 [Foundry，Read 节点的 Frame 控件](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/read.html)

### 从 Viewer 预览转到 Write 和文件回读

在 Viewer 中确认合成画面满足要求，只完成了一个检查。若脚本同时有中间输出和送审输出，应确认选的是哪个 Write，它从哪里接入，文件写到什么位置。再核对帧范围、格式和输出色彩设置。Viewer 可能正停在全分辨率或某种代理设置，也可能处于为诊断临时改变的观看条件。Write 属性和渲染界面提供了独立的参数。官方文档还说明，某些渲染对话框的默认值可取自活动的 Viewer，这使预览与输出有关联，同时需要在真正执行时再确认。 [Foundry，Output (Write) Nodes](https://learn.foundry.com/nuke/content/comp_environment/rendering/output_write_nodes.html) · [Foundry，OCIO 色彩管理](https://learn.foundry.com/nuke/current/content/comp_environment/configuring_nuke/using_ocio_config_files.html)

<figure style="margin:1.5rem auto;max-width:587px"><a href="assets/article-media/nuke-information-architecture/nuke-write-controls.png" target="_blank" rel="noopener" aria-label="放大图 7"><img src="assets/article-media/nuke-information-architecture/nuke-write-controls.png" width="587" height="412" alt="Nuke 的 Write 节点属性显示通道、正式文件路径、代理路径、色彩空间、文件类型及渲染范围设置" loading="lazy" style="display:block;width:100%;height:auto"></a><figcaption>图 7。Write 节点的输出设置。图中可以核对正式输出与代理输出的路径字段，也能看到通道、色彩空间、文件类型和范围设置。 <a href="https://learn.foundry.com/nuke/content/comp_environment/rendering/output_write_nodes.html">Foundry，Output (Write) Nodes</a></figcaption></figure>

为什么输出完成之后还要区分「看脚本」和「看写出的文件」？脚本里的画面随修改继续变化，磁盘上已有的文件只记录实际写出的内容。有时看到色偏，源于阅读文件的软件采用了不同观看条件，也有时来自写出时选错了目标或色彩设置。要区分这些情况，至少要明确本次文件从哪个 Write 生成，并选择合适的方式实际读回。输出可以从磁盘重新读取。读到某一帧代表该帧可验证，连续序列还需要核对范围。团队完全可以保留多个版本，同时让评审知道眼前对应哪一份。这比仅以最近一次画面或磁盘修改时间来判断更有据可查。 [Foundry，Write 输出节点](https://learn.foundry.com/nuke/content/comp_environment/rendering/output_write_nodes.html)

Nuke 已经提供了部分核对手段。官方文档说明，打开 Write 的读回模式后，默认由磁盘文件提供该节点的输出。在兼容条件下，例如由 Nuke 写出的 EXR、关闭代理与降采样时，可以比较记录在文件里的输入哈希与节点树，发现产物已经落后。缺帧策略里还有回退到输入树的方式。启用这种回退后，一次顺利播放也可能混合了盘上的帧和临时计算的帧。由此可以提出更准确的设计问题：怎样让当前是查过、未查过、发现不一致，还是因缺帧回退，出现在使用者需要判断交付的场合？这样既可以保留读回提高效率的好处，也能表达这次查看的证据覆盖到哪里。 [Foundry，Using a Write Node to Read in the Rendered Image](https://learn.foundry.com/nuke/content/comp_environment/rendering/reading_files_using_write.html)

## 六、编辑、查看与交付都需要清楚的作用范围

### 在编辑目标与观看来源分开时，给出两个清楚的位置

最先值得改进的是同时辨认属性面板和 Viewer。设想用户打开人物遮罩的属性，Viewer 仍然保持最终合成。可以在属性标题行中用节点类型、名称和 Group 路径标明编辑目标，继续把当前 Viewer 所接的来源放在画面附近。两处状态不同时，也不用立刻警告。正是这种不一致，允许人一边改一边看。更合适的帮助是在需要时提供「定位当前来源」「定位当前编辑节点」这两个不同的动作，让使用者从各自的证据出发。只提供一个「定位当前节点」，会把歧义移到按钮上。

这个设计的取舍在于状态呈现和维护成本。节点名称长、窗口又窄时，若一直显示完整路径，将压缩画面和参数的空间。截断过度也会让同名节点难以区分。可以保留有区别的节点显示名及组名，展开或键盘聚焦时再展示完整位置。名称发生更改后，提示还需跟随真实对象更新，避免读取到上一次保存的名字。临时切换 A、B 只应该改变当前查看来源，定位动作也应尽量保留画布其他一侧的比较状态。把「定位」安排成无副作用的检查动作，使用者才愿意在不确定时尝试。 [Foundry，属性面板管理与定位控件](https://learn.foundry.com/nuke/content/getting_started/using_interface/properties_panels.html) · [Foundry，Viewer 显示与输入](https://learn.foundry.com/nuke/content/getting_started/using_interface/guides_masks_modes.html)

多个属性面板同时打开时，问题也会变化。使用者可能一边观察前景的 Grade，一边编辑已经对焦的 Merge，两个面板都提供可写控件。全局显示一个「选中节点」，无法代替每个面板标明自己对应谁。比较稳妥的方案是在可写区域保留节点身份，不用桌面级选中状态代替。改变焦点时，进一步检查键盘输入是进入当前字段，还是由画布解释成快捷命令。要兼顾快手操作，可以维持原有快捷键入口，并把上下文提示贴在焦点和结果产生的地方。实际验证应覆盖同时打开两个同名或相似面板的情况。 [Foundry，Properties Panels](https://learn.foundry.com/nuke/content/getting_started/using_interface/properties_panels.html) · [Foundry，Panel Focus and Keyboard Shortcuts](https://learn.foundry.com/nuke/content/getting_started/using_interface/nuke_studio_environments.html)

### 给图上的分区与组边界不同的导航承诺

团队维护脚本时，合成师常用 Backdrop 作为地图标识，组内节点则承担可重用处理。产品在显示两者时可以强化区别。对于 Backdrop，从结构导航定位一个区域，维持外围连线仍可见。对于 Group，从外部先看到它的职责、输入角色和所公开的参数，需要追查时再展开或进入。为什么值得做这点？图上「同一颜色」可以表达同一道工序，也可以只是把临时调试节点放在一起。如果设计用同一种分类控件展示两者，很容易让人误以为，它们都提供同样的隔离和复用保证。一个分区表达工作意图，一个容器表达结构边界，界面上的反馈应该对应各自实际行为。 [Foundry，Grouping Nodes in the Node Graph](https://learn.foundry.com/nuke/17.0v2/content/comp_environment/organizing_scripts/grouping_nodes.html)

如果希望新加入的合成师快速理解大型脚本，默认展示所有跨区依赖看似直接，却可能让人更难专注。一个较轻的做法是在选定的节点或边界旁，按需列出上游来源和直接消费它的位置。对真实连线、表达式引用和外部文件使用不同的标签，确认对象身份后再让人跳转。表达式可能随帧条件变化，外部读入还可能受项目路径、变量或资源可用性影响。只知道「这里有引用」时可以说明已知关系，在同一处保留手动核对路径。界面无需在一个小导航面板里假设它已经计算完全部影响范围。 [Foundry，Working with Nodes](https://learn.foundry.com/nuke/content/getting_started/using_interface/working_nodes.html) · [Green 与 Petre，隐藏依赖与可见性](https://www.academia.edu/3050347/Usability_Analysis_of_Visual_Programming_Environments_a_cognitive_dimensions_framework)

还可以让用户按任务选用结构。这类脚本可能先需要和导演讨论观感，过后又要交给另一名合成师改动。对第一位读者，直接把镜头、预览版本和差异放在一起，就够完成判断；对第二位，想要继续修改还需要定位输入、工作区域和可复核的几个关键分支。把所有层级、脚本和外部路径都复制给审片人，会打乱评审语境。每个角色都应能从自己看得懂的入口开始，再按需进入后一层。两个入口可以共享版本标识，使评审者和接手者能指向同一份结果。

### 在交付时让状态区分配置、执行与实际产物

从 Write 发起交付时，可以把当前输出节点、图像来源、解析后的目标位置、写出范围、文件格式、代理状态和适用的色彩条件放在一起。已有参数可继续在节点属性里维护。在执行前汇总同一目标的有效值，有助于避免用户把看到的第一个 Write 当成唯一出口。同一个脚本可以为送审和下游提供不同格式，界面适合用清楚名称展示目标及状态，再提供展开查看参数的方式。相同目标下改变存盘位置或范围，也应让使用者在决定执行前看得出变化。 [Foundry，Write 节点](https://learn.foundry.com/nuke/content/reference_guide/image_nodes/write.html)

执行后更需要区分证据。第一种是配置存在，说明这个 Write 具备一组保存的参数。第二种是本次任务完成，可以从渲染结果或任务报告确认。第三种是产物经过回读与范围核验，能对实际结果作检查。将三个状态都显示为「就绪」会让系统信息失去精度。比如路径里已有上一轮的文件时，它在磁盘上可访问。可以通过任务回执再核对是不是本次产生。批量写出只有少数帧完成时，也不宜仅报告「目录已有输出」。如果产品没有可靠任务标识或版本信息，可以报告查到了哪些帧、哪些时间与本次操作匹配，以及还缺哪类证据。范围提示应当来自真正的输出系统，不从一处预览图猜出。

为什么不对所有操作都要求同样的确认？修改单个局部参数后的即刻反馈，依赖很低的操作摩擦。审片前写出一整段图像，会占用时间，也会产生下游可能取用的文件。后一种操作值得集中检查，前一种宜用随时可见的状态和容易恢复的导航。若团队有很强的自动化能力，可以在执行前固定一份输出意图，再从任务回执拿回实际范围和产物信息。手动任务也可以实现相同的判断，只是核对动作由人完成。设计团队应先定义「当前配置」「本次执行」「核验产物」三类证据各从何处读取，再确定用什么控件表达状态。这样交接文档才能回答后台还在跑、发现上一版文件或无法读取某帧时，应该显示什么。 [Foundry，渲染与读取输出](https://learn.foundry.com/nuke/content/comp_environment/rendering/output_write_nodes.html)

## 七、验收以正确定位和可复核的结果为准

如果要将上述分析变成一份工程设计规范，第一份产物可以是一张图，标明窗格、脚本包含关系与结果路径。第二份应是对关键状态的约定，说明哪个界面显示编辑目标和观察来源，改变哪个控件会改变什么，输出确认从哪里获得证据。最后要设计能还原误判的任务。同一个用户从空白脚本逐步做完一个已知练习，往往已经记住所有路径。接到别人留下、已经工作到一半的镜头，才会暴露工具能否帮助人层层找回正确现场。用自己创作与接手他人各一套任务，有助于区分习惯与界面线索的作用。

| 给定情境 | 用户任务 | 可观察的通过标准 |
| --- | --- | --- |
| 两个已打开的属性面板对应相似节点，Viewer 同时停在下游合成 | 修改指定的边缘处理并保留原来的比较位置 | 能标明编辑目标和查看来源，修改落在预定节点，查看来源仍可返回 |
| Group 内外出现相同显示名，重要地点另有 Backdrop | 从画面追到人物分支，再找到背景进入的位置 | 能区分视觉分区、组内路径及真实连接，第一处被修改的输入正确 |
| Viewer 停在 alpha 或启用了临时显示处理，节点输出另有色彩配置 | 解释此刻画面与最终画面的差异 | 能指出当前通道、显示条件和具体来源，复核后恢复到相同的比较现场 |
| 同一脚本有中间和送审两个 Write，目标目录已有上次产物 | 确认本次送审分支与产物 | 能指出 Write、目标路径和本次覆盖的范围，并实际回读指定画面与范围 |

记录指标时可以分辨两种错误。在第一次找背景时先走进前景分支，发现后及时返回，这是定位成本。已把参数写到另一个镜头或把临时分支当成正式输出，则是作用范围错误。把两者都算成「没有一次完成」，会掩盖严重程度的差异。建议保留从看到异常到定位正确节点的时间、写入错误的次数、追回原观察状态的时间，以及最后对产物来源和范围的解释是否准确。对熟练合成师还应观测移动焦点、切输入、定位眼前节点是否变慢，检查提示是否挡住关键区域或破坏键盘操作。

为了测试观看条件是否真的看得懂，应准备每种问题的可区分版本。一份只调整 Viewer 的观看条件，另一份产生真实节点输出差异，再准备一个 Write 指向旧分支的例子。三份截图乍看都可能「和预期不一样」，背后的修复入口完全不同。参与者如果能快速找对一个节点，却常将当前一帧的显示正确等同于完整交付，说明结构定位改进了，产物状态仍需解释。可用性测试可以记录他们实际阅读了哪条线索，遇到路径无法查看时怎样继续，最后还要检查设计是否导致熟手点击多一步却没有任何额外价值。验收结果要能说明，使用者在真实任务中能否区分这几种问题。

团队规模和项目规模也会改变判断。小脚本单一出口明确，常驻的输出关系说明可能重复已经可见的线索。大型脚本有复用组和多条 Write，频繁交接时，名字冲突和旧状态残留更常需要核对。在设计测试里可把脚本规模与使用经验分开设置，选同类任务比较，不把大项目的问题全部归因于新手。小项目如果已经能快速找对目标，说明提示更适合按需展开。大项目仍在误改，则应去查提示展示的路径是否真的来自运行状态，以及缺失的关系能不能从界面追到。这里给出的都是验收定义，实际效果需由使用证据决定。

Nuke 能把一次合成处理保留为可追查的节点关系，又能让人暂时切换观察方式、保留对照，必要时将特定分支写成独立产物。它的信息架构价值，就体现在用户能否把这些自由用来作判断。接手镜头时，可以从画面查到来源。修改局部时，可以在合适的条件下看见影响。交付时，可以确认下游拿到的是哪份文件。评估这类专业工具，一条能往返、能复核的路线，比知道每个按钮在哪更接近真实工作。

[阅读四档速读《Nuke 的信息架构速读：编辑、查看与交付》](nuke-information-architecture-quick-read.html)
