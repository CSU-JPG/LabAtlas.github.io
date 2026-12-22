(() => {
  const tilesHtml =
    '<div class="viz-tile lead" title="由 GPT-6.3 Astra 完成"></div>'.repeat(26) +
    '<div class="viz-tile add" title="仅其他智能体完成（GPT-6.2 Astra / Opus 5.5 / Gemini 4 Carbon）"></div>'.repeat(3) +
    '<div class="viz-tile open" title="8 个智能体均未完成"></div>'.repeat(16);

  const tocItems = `
          <li><a href="#/report?lang=zh&section=report-motivation" data-report-target="report-motivation">01 研究动机</a></li>
          <li><a href="#/report?lang=zh&section=report-design" data-report-target="report-design">02 基准设计</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-apparatus" data-report-target="report-apparatus">实验装置与工作单元</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-protocol" data-report-target="report-protocol">评测协议与计分</a></li>
          <li><a href="#/report?lang=zh&section=report-results" data-report-target="report-results">03 核心结果</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-partial" data-report-target="report-partial">部分完成与完整成功</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-modalities" data-report-target="report-modalities">模态与科学目标</a></li>
          <li><a href="#/report?lang=zh&section=report-findings" data-report-target="report-findings">04 关键发现</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f1" data-report-target="report-f1">发现 1 &middot; 证据鸿沟</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f2" data-report-target="report-f2">发现 2 &middot; 同分异质</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f3" data-report-target="report-f3">发现 3 &middot; 阶段瓶颈</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f4" data-report-target="report-f4">发现 4 &middot; 能力重叠</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f5" data-report-target="report-f5">发现 5 &middot; 执行动态</a></li>
          <li><a href="#/report?lang=zh&section=report-discussion" data-report-target="report-discussion">05 讨论与局限</a></li>
          <li><a href="#/report?lang=zh&section=report-cite" data-report-target="report-cite">探索与引用</a></li>`;

  const html = `
<section class="report-shell">
  <div class="report-container">
    <header class="report-hero">
      <div class="report-hero-top">
        <div class="report-eyebrow"><strong>研究报告</strong> &middot; LabAtlas</div>
        <div class="report-lang-switch" role="group" aria-label="报告语言切换">
          <button class="report-lang-btn" type="button" data-report-lang-btn="en" aria-pressed="false">English</button>
          <button class="report-lang-btn is-active" type="button" data-report-lang-btn="zh" aria-pressed="true">中文</button>
        </div>
      </div>
      <p class="report-question">具身智能距离自主科学实验还有多远？</p>
      <h1 class="report-title">
        <span class="report-title-line">LabAtlas：面向自主科学实验的具身智能</span>
        <span class="report-title-line">物理仿真评测基准</span>
        <span class="report-title-sub">在 45 项物理仿真实验、10 类机器人平台与 353 条独立验收标准上系统评测 8 个前沿编码智能体</span>
      </h1>
      <div class="report-meta">
        <span>2026 年 12 月</span>
        <span>&middot;</span>
        <span>45 项实验</span>
        <span>&middot;</span>
        <span>8 个学科</span>
        <span>&middot;</span>
        <span>360 次评测</span>
      </div>
      <div class="report-actions">
        <a class="report-action-btn primary" href="#/leaderboard">实时排行榜</a>
        <a class="report-action-btn" data-resource="repo" href="#/github">GitHub 代码</a>
        <a class="report-action-btn" data-resource="dataset" href="#/github">数据集</a>
        <a class="report-action-btn" data-resource="paper" href="#/arxiv">论文 (arXiv)</a>
        <a class="report-action-btn" href="#/runs">运行轨迹</a>
      </div>
    </header>

    <p class="report-lead-stat">45 项可复现实验。8 个科学学科。10 类机器人平台。353 条独立验收标准。</p>

    <div class="report-trio">
      <div class="report-trio-card">
        <h3>编码智能体能完成哪些科学实验？</h3>
        <p>从杠杆平衡、惠斯通电桥到氨气喷泉、紫外-可见分光光度法与钟罩通风——智能体通过编写并持续修订 Python 代码，操控单臂、双臂、灵巧手及移动双臂机器人完成操作。</p>
      </div>
      <div class="report-trio-card">
        <h3>在怎样的物理约束下运行？</h3>
        <p>每次评测均在基于 NVIDIA Isaac Sim 6.2 的隔离 Harbor 容器中执行。智能体仅获取书面实验方案与多视角 RGB-D 传感器画面——禁止瞬移、禁止人工吸附，也无法访问私有评分标准。</p>
      </div>
      <div class="report-trio-card">
        <h3>它们真正卡在了哪里？</h3>
        <p>即便表现最优的智能体也仅完整通过 57.8% 的实验（26/45）；在满足全部适用操作、控制与样品处理条件的试次中，仍有五分之一缺失至少一项必需观测。本站公开全部运行轨迹供查阅。</p>
      </div>
    </div>

    <div class="report-showcase" aria-label="代表性专家示范">
      <div class="report-showcase-grid" id="reportShowcaseGrid"></div>
      <p class="report-fig-caption"><strong>图 1. LabAtlas 中的九项代表性实验。</strong>每段视频均在 NVIDIA Isaac Sim 6.2 中回放通过完整校验的专家参考轨迹，涵盖力学、流体力学、光学、电磁学、热物理、分析化学与实验生物学。点击任意卡片可查看完整实验方案及智能体运行记录。</p>
    </div>

    <div class="report-layout">
      <aside aria-label="报告目录" class="report-toc">
        <div class="report-toc-head"><span>目录</span></div>
        <div class="report-progress-track" aria-hidden="true"><div class="report-progress-bar" id="reportProgressBar"></div></div>
        <ul class="report-toc-list">${tocItems}
        </ul>
      </aside>

      <article class="report-article">
        <details class="report-toc-mobile">
          <summary><span>目录</span><span aria-hidden="true">+</span></summary>
          <ul class="report-toc-list">${tocItems}
          </ul>
        </details>

        <!-- ======================= 01 研究动机 ======================= -->
        <section class="report-section" data-report-section id="report-motivation">
          <div class="report-chapter-head">
            <span class="report-chapter-num">01</span>
            <h2>研究动机</h2>
          </div>
          <p>当前人工智能推动科学发现主要沿着两条相对独立的路径演进。<strong>计算型 AI 科学家</strong>能够提出假设、编写数据分析代码并撰写论文手稿，但始终不曾触碰真实实验仪器；而<strong>自动化实验室（Self-Driving Labs）</strong>虽能将硬件执行与自适应规划结合，却仍高度依赖面向特定狭窄流程定制的专用仪器与软件系统。</p>
          <p>通用具身智能有望打通这两条路径，使智能体能够感知标准实验工作空间、操作为人类设计的通用科学仪器，并依据实时物理反馈动态调整策略。由此引出一个直接的实证问题：<strong>具身智能距离自主科学实验究竟还有多远？</strong></p>

          <div class="viz-paradigm" aria-label="AI 辅助科学发现的三类范式">
            <div class="viz-paradigm-card">
              <span class="viz-paradigm-tag">路径 A</span>
              <h4>计算型 AI 科学家</h4>
              <p>在软件环境中检索文献、提出假设并分析既有数据表。擅长纯数字工作流，但与物理仪器及现场测量误差完全脱节。</p>
            </div>
            <div class="viz-paradigm-card">
              <span class="viz-paradigm-tag">路径 B</span>
              <h4>定制化自动实验室</h4>
              <p>依托专用设备、固定移液平台与预编程脚本自动化化学或材料流程。吞吐量高，但难以迁移至通用实验器具。</p>
            </div>
            <div class="viz-paradigm-card is-highlight">
              <span class="viz-paradigm-tag">LabAtlas</span>
              <h4>具身编码智能体</h4>
              <p>阅读科学实验方案，通过 RGB-D 相机感知冻结的仿真工作单元，编写代码控制通用机器人操作仪器，并产出可独立验证的物理证据。</p>
            </div>
          </div>

          <p>更为关键的是，<strong>科学实验并非简单地把机器人抓取与操作搬进实验室</strong>。除非周围的操作流程严格保障实验有效性，否则单纯移动物体或拨动开关并不能产生科学知识。以检验<strong>蠕动泵（peristaltic pump）</strong>转速对液体输送量的影响为例：收集到的液量变大，既可能源于转速提高，也可能源于运行时间更长或泼洒更少。要孤立转速的效应，必须对齐量筒、保持管路几何结构与运行时长一致，并对比实测体积。在物理科学中，测量结果唯有与产生它的过程控制及现场观测相结合，才具有科学意义。</p>

          <div class="report-callout">
            <span class="report-callout-label">实验证据（Experimental Evidence）的定义</span>
            <p>在 LabAtlas 中，我们将<strong>实验证据</strong>定义为实验方案所要求的、可由物理状态直接核验的结果——例如持续稳定的颜色变化，或在受控条件下取得的成对读数。验证器直接从仿真器底层状态判定这些结果是否发生；至于智能体是否在文本输出中正确识别并解释了它们，则属于另一独立问题。</p>
          </div>

          <p>现有评测往往将认知推理与物理执行割裂开来，未能度量二者的耦合：科学推理基准考察文献推断与代码分析，却不含物理交互；机器人操作基准聚焦家居或桌面抓放，不涉及受控实验协议。近期出现的实验室仿真环境虽引入了功能性仪器与机器人流程，但通用编码智能体能否在完整实验中同时兼顾过程控制、定量精度与有效观测仍未得到检验。LabAtlas 正是为量化这一鸿沟而构建。</p>
        </section>

        <!-- ======================= 02 基准设计 ======================= -->
        <section class="report-section" data-report-section id="report-design">
          <div class="report-chapter-head">
            <span class="report-chapter-num">02</span>
            <h2>基准设计</h2>
          </div>
          <p>LabAtlas 涵盖 <strong>45 项可复现的物理仿真实验</strong>，取材自权威科学文献（包括发表于 <em>Nature</em> 与 <em>Science</em> 的经典原理）、高校实验课程、教科书、<em>Journal of Chemical Education</em>、公开实验示范视频及仪器厂商操作手册。我们将每项原始流程转化为结构化协议，明确规定仪器初始状态、科学干预、受控变量及预期可观测现象——并将全部规划与机器人执行留给智能体独立完成。</p>

          <div class="viz-card" aria-label="LabAtlas 45 项实验的构成分布">
            <div class="viz-head">
              <div>
                <h4 class="viz-title">图 2. 45 项实验的维度构成与范围</h4>
                <p class="viz-subtitle">每条横向分段条均按对应维度对全部 45 项实验进行一次完整划分（总计 353 条独立验收标准）。</p>
              </div>
            </div>
            <div class="viz-scope-list">
              <div class="viz-scope-row">
                <div class="viz-scope-meta"><strong>实验模态</strong><span>45 项实验</span></div>
                <div class="viz-seg-bar">
                  <div class="viz-seg c-teal-1" style="width:46.7%" title="湿化学实验：21（46.7%）">21</div>
                  <div class="viz-seg c-teal-2" style="width:40.0%" title="物理装置实验：18（40.0%）">18</div>
                  <div class="viz-seg c-teal-3" style="width:13.3%" title="仪器分析实验：6（13.3%）">6</div>
                </div>
                <div class="viz-legend">
                  <span class="viz-legend-item"><i class="viz-swatch c-teal-1"></i>湿化学实验（21 &middot; 46.7%）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-teal-2"></i>物理装置实验（18 &middot; 40.0%）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-teal-3"></i>仪器分析实验（6 &middot; 13.3%）</span>
                </div>
              </div>

              <div class="viz-scope-row">
                <div class="viz-scope-meta"><strong>科学目标</strong><span>45 项实验</span></div>
                <div class="viz-seg-bar">
                  <div class="viz-seg c-plum-1" style="width:44.4%" title="受控对照：20">20</div>
                  <div class="viz-seg c-plum-2" style="width:15.6%" title="样品制备：7">7</div>
                  <div class="viz-seg c-plum-3" style="width:13.3%" title="定律验证：6">6</div>
                  <div class="viz-seg c-plum-4" style="width:13.3%" title="定量测量：6">6</div>
                  <div class="viz-seg c-plum-5" style="width:13.3%" title="现象观察：6">6</div>
                </div>
                <div class="viz-legend">
                  <span class="viz-legend-item"><i class="viz-swatch c-plum-1"></i>受控对照（20）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-plum-2"></i>样品制备（7）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-plum-3"></i>定律验证（6）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-plum-4"></i>定量测量（6）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-plum-5"></i>现象观察（6）</span>
                </div>
              </div>

              <div class="viz-scope-row">
                <div class="viz-scope-meta"><strong>机器人构型</strong><span>10 类平台 &rarr; 5 组</span></div>
                <div class="viz-seg-bar">
                  <div class="viz-seg c-blue-1" style="width:37.8%" title="双臂夹爪：17">17</div>
                  <div class="viz-seg c-blue-2" style="width:28.9%" title="双臂灵巧手：13">13</div>
                  <div class="viz-seg c-blue-3" style="width:20.0%" title="单臂夹爪：9">9</div>
                  <div class="viz-seg c-blue-4" style="width:8.9%" title="单臂灵巧手：4">4</div>
                  <div class="viz-seg c-blue-5" style="width:4.4%" title="移动双臂：2">2</div>
                </div>
                <div class="viz-legend">
                  <span class="viz-legend-item"><i class="viz-swatch c-blue-1"></i>双臂夹爪（17）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-blue-2"></i>双臂灵巧手（13）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-blue-3"></i>单臂夹爪（9）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-blue-4"></i>单臂灵巧手（4）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-blue-5"></i>移动双臂（2）</span>
                </div>
              </div>

              <div class="viz-scope-row">
                <div class="viz-scope-meta"><strong>科学学科</strong><span>8 个学科</span></div>
                <div class="viz-seg-bar">
                  <div class="viz-seg c-disc-1" style="width:15.6%" title="力学与波动：7">7</div>
                  <div class="viz-seg c-disc-2" style="width:13.3%" title="流体力学：6">6</div>
                  <div class="viz-seg c-disc-3" style="width:8.9%" title="光学与光度学：4">4</div>
                  <div class="viz-seg c-disc-4" style="width:8.9%" title="电磁学：4">4</div>
                  <div class="viz-seg c-disc-5" style="width:11.1%" title="热物理与物理化学：5">5</div>
                  <div class="viz-seg c-disc-6" style="width:13.3%" title="分析化学：6">6</div>
                  <div class="viz-seg c-disc-7" style="width:15.6%" title="制备化学：7">7</div>
                  <div class="viz-seg c-disc-8" style="width:13.3%" title="实验生物学：6">6</div>
                </div>
                <div class="viz-legend">
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-1"></i>力学与波动（7）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-2"></i>流体力学（6）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-3"></i>光学（4）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-4"></i>电磁学（4）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-5"></i>热物理（5）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-6"></i>分析化学（6）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-7"></i>制备化学（7）</span>
                  <span class="viz-legend-item"><i class="viz-swatch c-disc-8"></i>生物学（6）</span>
                </div>
              </div>
            </div>
          </div>

          <div class="report-sub no-rule" data-report-section id="report-apparatus">
            <h3>Real-to-Sim 实验装置与冻结工作单元</h3>
            <p>每台仪器均依据厂商照片、技术图纸及操作手册进行三维重建，融合基于物理的材质、碰撞几何体与铰接运动机构。机器人可以按压移液枪柱塞、旋动滴定管活塞、调节夹具、拨动开关并读取数字显示屏。耦合的物理-化学过程模型将操作直接映射到可观测现象——包括液体体积守恒、溶解动力学、气体定律以及光的发射与吸收。</p>
            <p>我们将经校验的仪器、家具及机器人组装为相互隔离的工作单元，以匹配各任务的工作空间、精度与双手协同需求，并借助 <strong>NVIDIA Isaac Sim 6.2 的 RTX Real-Time 2.0</strong> 渲染玻璃与液面界面的反射和折射。通过稳定性、可达性与碰撞检查后，每个工作单元均冻结为初始状态 <code>S0</code>。我们将代表性仿真输出与解析物理关系对比以验证模型内部一致性（同时指出：量化与真实物理仪器的一致性仍需独立的实验室实测）。</p>
            <p>每项实验形式化表示为 <code>E = (S0, &Pi;, C)</code>，由冻结初始状态、书面实验方案与交互接口（<code>&Pi;</code>）以及独立验收标准集合（<code>C</code>）共同构成。专家参考轨迹通过验证驱动的 Planner&ndash;Executor&ndash;Verifier 闭环合成，严格受仿真动力学约束——不使用瞬移、人工吸附或放宽标准——并在全部 45 项实验上通过完整回放取得 100% 满分验证。</p>
          </div>

          <div class="report-sub" data-report-section id="report-protocol">
            <h3>评测协议、预算与评价指标</h3>
            <div class="report-steps">
              <div class="report-step-card">
                <span class="report-step-num">步骤 01</span>
                <h4>隔离的 Harbor 沙盒</h4>
                <p>智能体容器（8 CPU、4 GB 内存、10 GB 磁盘）与仿真器容器（16 CPU、32 GB 内存）完全隔离运行。评分标准与仿真真值状态始终对智能体保密。</p>
              </div>
              <div class="report-step-card">
                <span class="report-step-num">步骤 02</span>
                <h4>统一编程接口</h4>
                <p>智能体编写并迭代修订 Python 程序，调用 <code>RobotClient</code> 获取运动学控制、本体状态反馈、固定视角 RGB-D 帧与自由视角巡检快照。</p>
              </div>
              <div class="report-step-card">
                <span class="report-step-num">步骤 03</span>
                <h4>公平的渲染感知预算</h4>
                <p>标准上限为：2 小时计费墙钟时间、1,600 张图像（1,500 张固定视角 + 100 张自由视角）、按协议设定的仿真步数上限及最多 2 次重置。模型思考期间仿真自动暂停。</p>
              </div>
              <div class="report-step-card">
                <span class="report-step-num">步骤 04</span>
                <h4>私有状态独立校验</h4>
                <p>事件、状态与持续时间谓词直接基于仿真器底层状态，核验几何容差、持续物理条件、物质转移量以及仪器定量读数。</p>
              </div>
            </div>
            <p>为避免将活跃模型请求之外的仿真渲染耗时算入智能体预算，设 <strong>R</strong> 与 <strong>I</strong> 分别为试次中渲染区间与模型请求区间的并集，评测器实际计费时长为：</p>
            <div class="report-formula"><em>T</em><sub>charged</sub> &nbsp;=&nbsp; <em>T</em><sub>elapsed</sub> &nbsp;&minus;&nbsp; | <em>R</em> &setminus; <em>I</em> |</div>
            <p>换言之，只有当渲染与活跃的模型请求发生重叠时，才计入墙钟时间预算。评分方面，设第 <em>i</em> 项实验包含 <em>K<sub>i</sub></em> 条验收标准，其中满足 <em>k<sub>i</sub></em> 条，我们报告三项互补的百分比指标：</p>
            <ul>
              <li><strong>CSR（完整成功率，Complete Success Rate）：</strong>45 项实验中满足全部验收标准（<em>k<sub>i</sub></em> = <em>K<sub>i</sub></em>）的比例。</li>
              <li><strong>GCR（全局完成率，Global Completion Rate）：</strong>所有已满足标准总数除以基准全部 353 条标准（每条标准权重相同）。</li>
              <li><strong>MCR（平均完成率，Mean Completion Rate）：</strong>各项实验完成比例 <em>k<sub>i</sub></em> / <em>K<sub>i</sub></em> 在 45 项实验上的等权平均。</li>
            </ul>
          </div>
        </section>

        <!-- ======================= 03 核心结果 ======================= -->
        <section class="report-section" data-report-section id="report-results">
          <div class="report-chapter-head">
            <span class="report-chapter-num">03</span>
            <h2>前沿智能体评测结果</h2>
          </div>
          <p>我们在全部 45 项实验上评测了 <strong>8 个前沿编码智能体</strong>，每个智能体在每项实验上运行 1 次，共计 <strong>360 次评测</strong>。每个配置均将基础模型设置为 <strong>High</strong> 推理强度，并搭配对应的编码智能体框架（Harness）。跨模型家族的对比同时反映了基础模型与框架的组合表现；共用 Codex 的模型则提供了框架内受控对照。</p>

          <div class="report-table-wrap">
            <table class="report-table">
              <thead>
                <tr>
                  <th>模型</th>
                  <th>框架（Harness）</th>
                  <th class="num">CSR (%)</th>
                  <th class="num">GCR (%)</th>
                  <th class="num">MCR (%)</th>
                </tr>
              </thead>
              <tbody>
                <tr class="is-lead">
                  <td><strong>GPT-6.3 Astra</strong></td>
                  <td>Codex 0.177.1</td>
                  <td class="num"><div class="report-bar-cell"><strong>57.8 (26/45)</strong><div class="report-bar-track"><div class="report-bar-fill" style="width:57.8%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell"><strong>73.7 (260/353)</strong><div class="report-bar-track"><div class="report-bar-fill" style="width:73.7%"></div></div></div></td>
                  <td class="num"><strong>76.8</strong></td>
                </tr>
                <tr>
                  <td>GPT-6.2 Astra</td>
                  <td>Codex 0.177.1</td>
                  <td class="num"><div class="report-bar-cell">33.3 (15/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:33.3%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">46.7 (165/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:46.7%"></div></div></div></td>
                  <td class="num">53.8</td>
                </tr>
                <tr>
                  <td>GPT-6.2 Sol</td>
                  <td>Codex 0.177.1</td>
                  <td class="num"><div class="report-bar-cell">15.6 (7/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:15.6%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">45.0 (159/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:45.0%"></div></div></div></td>
                  <td class="num">49.3</td>
                </tr>
                <tr>
                  <td>Opus 5.5</td>
                  <td>Claude Code 2.1.341</td>
                  <td class="num"><div class="report-bar-cell">15.6 (7/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:15.6%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">30.6 (108/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:30.6%"></div></div></div></td>
                  <td class="num">35.0</td>
                </tr>
                <tr>
                  <td>Gemini 4 Neon</td>
                  <td>Antigravity 1.5.30</td>
                  <td class="num"><div class="report-bar-cell">15.6 (7/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:15.6%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">28.3 (100/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:28.3%"></div></div></div></td>
                  <td class="num">33.0</td>
                </tr>
                <tr>
                  <td>Gemini 4 Carbon</td>
                  <td>Antigravity 1.5.30</td>
                  <td class="num"><div class="report-bar-cell">13.3 (6/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:13.3%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">23.2 (82/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:23.2%"></div></div></div></td>
                  <td class="num">26.8</td>
                </tr>
                <tr>
                  <td>DeepSeek V4.1 Flash</td>
                  <td>DeepSeek Harness 0.2.3-alpha.3</td>
                  <td class="num"><div class="report-bar-cell">2.2 (1/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:2.2%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">11.9 (42/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:11.9%"></div></div></div></td>
                  <td class="num">14.3</td>
                </tr>
                <tr>
                  <td>Kimi 3.1 Pro</td>
                  <td>Kimi Code 2.9.0</td>
                  <td class="num"><div class="report-bar-cell">0.0 (0/45)<div class="report-bar-track"><div class="report-bar-fill" style="width:0%"></div></div></div></td>
                  <td class="num"><div class="report-bar-cell">7.6 (27/353)<div class="report-bar-track"><div class="report-bar-fill" style="width:7.6%"></div></div></div></td>
                  <td class="num">7.8</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><strong>GPT-6.3 Astra</strong> 大幅领先，完整通过了 26 项实验（57.8% CSR、73.7% GCR、76.8% MCR），是唯一完成过半基准任务的智能体。在全部 360 次试次中，共有 69 次（19.2%）完整通过，覆盖 29 项独立实验，仍有 <strong>16 项协议未被任何智能体完成</strong>。你可以在<a href="#/leaderboard">排行榜</a>浏览每项任务的得分，或在<a href="#/runs">运行轨迹</a>查阅执行录像。</p>

          <div class="report-sub" data-report-section id="report-partial">
            <h3>部分进展鲜能转化为完整成功</h3>
            <p>绝大多数未完成试次并非毫无进展。在 <strong>291 次未完成试次中，186 次（63.9%）</strong>至少满足了 1 条标准，<strong>54 次</strong>达到至少一半标准，<strong>19 次</strong>仅差最后 1 条标准。然而，相近的部分完成度在完整成功率上却可能大幅分化。</p>
            <div class="report-callout">
              <span class="report-callout-label">同框架对照 &middot; 同一 Codex 版本</span>
              <p><strong>GPT-6.2 Astra</strong> 与 <strong>GPT-6.2 Sol</strong> 取得了几乎一致的全局完成率（<strong>46.7% vs. 45.0% GCR</strong>，即 353 条中满足 165 vs. 159 条），且两者均在 23 项实验上达到至少一半标准。但 GPT-6.2 Astra 完整通过了 <strong>15 项实验</strong>（仅 2 次差一步完成），而 GPT-6.2 Sol 仅通过 <strong>7 项</strong>，另有 7 项恰好差 1 条标准。反观 GPT-6.2 Sol，尽管满足的标准总数显著更多，其完整成功数（7 项）却仅与 Opus 5.5 和 Gemini 4 Neon 持平。</p>
            </div>
            <p>随着协议长度增加，这一“最后一公里”落差急剧放大。从中等长度协议（7&ndash;9 条标准）过渡到长协议（&ge;10 条标准）时，平均标准完成率下降逾半（<strong>37.7% &rarr; 15.1% MCR</strong>），而完整成功率则从 <strong>18.8% 骤降至 2.8% CSR</strong>——72 次试次中仅 2 次完整通过。</p>
          </div>

          <div class="report-sub" data-report-section id="report-modalities">
            <h3>不同实验模态与科学目标下的完成情况</h3>
            <div class="viz-card" aria-label="按实验模态与科学目标统计的完整通过数">
              <div class="viz-head">
                <div>
                  <h4 class="viz-title">图 3. 不同模态与科学目标的完整通过实验数</h4>
                  <p class="viz-subtitle">单元格显示类别规模 <em>n</em> 中完整通过的实验数。青色越深代表完成率越高；右侧珊瑚色标示 8 个智能体均未攻克的实验数。</p>
                </div>
              </div>
              <div style="overflow-x:auto" id="vizHeatmap"></div>
              <p class="viz-foot">在全部 <strong>16 项未完成实验</strong>中，湿化学实验占了 <strong>12 项</strong>。在长度相近的子集（5&ndash;10 条标准）内，物理装置实验的等权 CSR 仍达 <strong>25.7%</strong>，而湿化学实验仅为 <strong>9.0%</strong>。</p>
            </div>
            <p>湿化学实验的成功案例中有一半来自 GPT-6.3 Astra（21 项中完成 8 项），其他任何智能体最多仅完成 3 项，另有 3 个智能体为零。仪器分析整体居中（22.9%，48 次试次中通过 11 次），其中 GPT-6.3 Astra 全部通过 6 项，其余智能体均不超过 2 项。按科学目标看，受控对照贡献了前两名之间 11 项差距中的 8 项（15 vs. 7）；而 GPT-6.2 Astra 在定律验证上略占优势（5/6 vs. 4/6）。</p>
          </div>
        </section>

        <!-- ======================= 04 关键发现 ======================= -->
        <section class="report-section" data-report-section id="report-findings">
          <div class="report-chapter-head">
            <span class="report-chapter-num">04</span>
            <h2>关键发现</h2>
          </div>
          <p>超越单一排行榜总分，我们将实证分析凝练为五项核心发现。每项发现均配以原生可视化图表及可展开的适用范围说明，严谨标注统计口径与混杂因素。</p>

          <!-- Finding 1 -->
          <div class="report-sub no-rule" data-report-section id="report-f1">
            <span class="report-finding-kicker">发现 1</span>
            <h3>在满足全部操作、控制与样品处理条件的试次中，仍有五分之一缺失必需观测。</h3>
            <p>我们考察同时包含物理操作（物体操控或仪器控制）与实验观测（过程响应或定量读数）的 <strong>34 项协议（共 272 次试次）</strong>。满足全部操控与控制标准的试次获得全部必需观测的概率远高于存在操作缺失的试次：<strong>57/81（70.4%）</strong>对比 <strong>6/191（3.1%）</strong>。</p>
            <div class="viz-card" aria-label="物理执行结果与观测获取率对比">
              <div class="viz-head">
                <div>
                  <h4 class="viz-title">图 4. 操作达标后的必需观测捕获率</h4>
                  <p class="viz-subtitle">基于同一组 34 项同时包含操作与观测标准的协议（272 次试次）。</p>
                </div>
              </div>
              <div class="viz-split-list">
                <div class="viz-split-row">
                  <div class="viz-split-label"><strong>操控或控制有缺失</strong><span>n = 191 次试次</span></div>
                  <div class="viz-split-track">
                    <div class="viz-split-seg ok" style="width:6%" title="全部观测达标：6/191（3.1%）"></div>
                    <div class="viz-split-seg miss" style="width:94%">185 次缺失（96.9%）</div>
                  </div>
                </div>
                <div class="viz-split-row">
                  <div class="viz-split-label"><strong>全部操控与控制达标</strong><span>n = 81 次试次</span></div>
                  <div class="viz-split-track">
                    <div class="viz-split-seg ok" style="width:70.4%">57 次达标（70.4%）</div>
                    <div class="viz-split-seg miss" style="width:29.6%">24 次缺失（29.6%）</div>
                  </div>
                </div>
                <div class="viz-split-row">
                  <div class="viz-split-label"><strong>+ 全部适用样品处理达标</strong><span>n = 70 次试次</span></div>
                  <div class="viz-split-track">
                    <div class="viz-split-seg ok" style="width:80.0%">56 次达标（80.0%）</div>
                    <div class="viz-split-seg miss" style="width:20.0%">14（20.0%）</div>
                  </div>
                </div>
              </div>
            </div>
            <p>然而，在满足全部操控与控制标准的 81 次试次中，仍有 <strong>24 次（29.6%）</strong>缺失至少一项必需观测。为排除样品处理未完成的影响，我们进一步限定至同时满足全部适用样品处理标准的 <strong>70 次试次</strong>，其中仍有 <strong>14 次（20.0%）</strong>缺失必需观测。在多个智能体均满足全部操作及适用样品处理条件的 17 项协议中，有 <strong>8 项</strong>在观测捕获上出现了分化。</p>
            <p>智能体汇总数据同样印证了这种分离：<strong>GPT-6.2 Sol</strong> 满足的操控与控制标准多于 <strong>GPT-6.2 Astra</strong>（106 vs. 96，共 191 条），但捕获的定量读数却明显更少（18 vs. 28，共 54 条）。</p>
            <details class="report-scope">
              <summary>适用范围与说明</summary>
              <div class="report-scope-body">
                <p>81 次与 70 次两个子集均来自完全相同的 34 项协议（至少包含一条操控/控制标准和至少一条必需观测）。由于同一试次内的各项标准共享同一条物理轨迹，上述统计属于描述性对比，而非因果干预结论。</p>
              </div>
            </details>
          </div>

          <!-- Finding 2 -->
          <div class="report-sub" data-report-section id="report-f2">
            <span class="report-finding-kicker">发现 2</span>
            <h3>完全相同的部分得分可能掩盖截然不同的科学有效性。</h3>
            <p>在全部 45 项协议中，共有 <strong>19 次试次仅差最后 1 条标准</strong>即可完整通过。其中 <strong>11 次（57.9%）</strong>缺失的是观测项（7 条过程响应与 4 条定量读数），其余 8 次缺失操作或处理步骤（5 次物体操控、2 次样品处理、1 次仪器控制）。</p>
            <p>例如，<strong>GPT-6.2 Sol</strong> 在简谐单摆与紫外-可见分光光度法两项实验中均取得 <strong>8/9</strong> 的相同分数——但唯有后者获得了全部两项必需测量值：</p>
            <div class="viz-case-grid">
              <div class="viz-case-card">
                <div class="viz-case-head">
                  <h4>005 &middot; 简谐单摆（8/9）</h4>
                  <span class="report-badge fail">周期未验证</span>
                </div>
                <div class="viz-steps-row" aria-label="9 条标准，第 9 条未通过">
                  <span class="viz-step-chip ok">1</span><span class="viz-step-chip ok">2</span><span class="viz-step-chip ok">3</span><span class="viz-step-chip ok">4</span><span class="viz-step-chip ok">5</span><span class="viz-step-chip ok">6</span><span class="viz-step-chip ok">7</span><span class="viz-step-chip ok">8</span><span class="viz-step-chip miss">9</span>
                </div>
                <div class="viz-svg-box">
                  <svg viewBox="0 0 320 92" role="img" aria-label="单摆同向过零点示意图：10 次过零点仅覆盖 9 个完整周期">
                    <line x1="20" y1="42" x2="300" y2="42" stroke="currentColor" stroke-opacity="0.22" stroke-width="2" stroke-linecap="round"/>
                    <text x="20" y="18" fill="currentColor" font-size="9.5" font-weight="700" opacity="0.72">同向通过平衡位置（摆长 500 mm）</text>
                    <g fill="#0d9488">
                      <circle cx="24" cy="42" r="5"/><circle cx="51" cy="42" r="5"/><circle cx="78" cy="42" r="5"/><circle cx="105" cy="42" r="5"/><circle cx="132" cy="42" r="5"/>
                      <circle cx="159" cy="42" r="5"/><circle cx="186" cy="42" r="5"/><circle cx="213" cy="42" r="5"/><circle cx="240" cy="42" r="5"/><circle cx="267" cy="42" r="5"/>
                    </g>
                    <circle cx="294" cy="42" r="5.5" fill="none" stroke="#d95d47" stroke-width="2" stroke-dasharray="3 2"/>
                    <line x1="24" y1="58" x2="267" y2="58" stroke="#0d9488" stroke-width="2"/>
                    <line x1="267" y1="58" x2="294" y2="58" stroke="#d95d47" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="145" y="76" text-anchor="middle" fill="#0d9488" font-size="10" font-weight="700">10 次过零点 = 仅记录 9 个周期</text>
                    <text x="294" y="76" text-anchor="middle" fill="#d95d47" font-size="9.5" font-weight="700">缺 #11</text>
                  </svg>
                </div>
                <p>由于第一次过零点用于启动计时，<strong>10 次同向通过</strong>仅跨过长摆长下所要求的 10 个周期中的 <strong>9 个</strong>——导致长摆长周期未按规定计时规则得到验证。</p>
              </div>

              <div class="viz-case-card">
                <div class="viz-case-head">
                  <h4>032 &middot; 紫外-可见分光光度法（8/9）</h4>
                  <span class="report-badge pass">测量结果完整</span>
                </div>
                <div class="viz-steps-row" aria-label="9 条标准，第 9 条未通过">
                  <span class="viz-step-chip ok">1</span><span class="viz-step-chip ok">2</span><span class="viz-step-chip ok">3</span><span class="viz-step-chip ok">4</span><span class="viz-step-chip ok">5</span><span class="viz-step-chip ok">6</span><span class="viz-step-chip ok">7</span><span class="viz-step-chip ok">8</span><span class="viz-step-chip miss">9</span>
                </div>
                <div class="viz-svg-box">
                  <svg viewBox="0 0 320 92" role="img" aria-label="比色皿归位误差仪表：0.692 mm 对 0.650 mm 容差">
                    <text x="20" y="18" fill="currentColor" font-size="9.5" font-weight="700" opacity="0.72">末步比色皿归位偏差（mm）</text>
                    <rect x="20" y="34" width="218" height="16" rx="8" fill="#0d9488" fill-opacity="0.22"/>
                    <rect x="238" y="34" width="62" height="16" rx="8" fill="#d95d47" fill-opacity="0.24"/>
                    <line x1="238" y1="26" x2="238" y2="58" stroke="#0d9488" stroke-width="2" stroke-dasharray="3 2"/>
                    <circle cx="256" cy="42" r="6" fill="#d95d47"/>
                    <text x="238" y="74" text-anchor="middle" fill="#0d9488" font-size="9.5" font-weight="700">上限 0.650</text>
                    <text x="280" y="29" text-anchor="middle" fill="#d95d47" font-size="9.5" font-weight="700">0.692</text>
                    <text x="115" y="74" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.7">S2: 0.280 A &middot; U: 0.210 A &rarr; 15.0 mg/L</text>
                  </svg>
                </div>
                <p>末步比色皿归位偏差略超容差（<strong>0.692 mm vs. 0.650 mm</strong>，仅超 +0.042 mm），且发生在两次吸光度测量完成之后，因此两项读数及 <strong>15.0 mg/L</strong> 浓度估值均完好保留。</p>
              </div>
            </div>
            <details class="report-scope">
              <summary>更多成对测量与焰色反应实例</summary>
              <div class="report-scope-body">
                <ul>
                  <li><strong>成对测量：</strong>在太阳能电池对比实验中，GPT-6.2 Sol 测得了 60&deg; 下的 2.35 V，却未获取 0&deg; 参照电压；在粘度测量与体视显微镜实验中，GPT-6.2 Astra 与 GPT-6.2 Sol 均遗漏了一项成对读数；唯有 GPT-6.3 Astra 在全部三项成对对比中同时获得了两项观测。</li>
                  <li><strong>焰色反应（029）：</strong>Opus 5.5 与 GPT-6.2 Sol 均得 5/6 分且观察到黄色火焰，但失败原因截然相反：Opus 5.5 完成了经核验的清洗循环，却未达到 1.25 s 连续钠焰发射窗口；而 GPT-6.2 Sol 满足了发射窗口要求，却缺失经核验的清洗记录。</li>
                </ul>
              </div>
            </details>
          </div>

          <!-- Finding 3 -->
          <div class="report-sub" data-report-section id="report-f3">
            <span class="report-finding-kicker">发现 3</span>
            <h3>在 16 项无人完成的协议中，有 14 项的最佳单次试次已涵盖所有智能体满足过的全部标准。</h3>
            <p>我们分析智能体在 <strong>16 项均未完成的实验（共 149 条标准）</strong>上是否频繁卡在相同瓶颈。这些协议上，单个最佳试次可覆盖 <strong>76 条标准（51.0%）</strong>；而将全部 8 个智能体的成果合并后，仅新增 3 条（79/149），仍有 <strong>70 条标准（47.0%）</strong>无任何智能体满足。合并仅在两项实验中带来增量：缓冲液配制（8 &rarr; 9/9，即每条标准均可被个别攻克）与淀粉碘检验（7 &rarr; 9/10）。</p>
            <div class="viz-card" aria-label="45 项实验按执行阶段统计的未达标率">
              <div class="viz-head">
                <div>
                  <h4 class="viz-title">图 5. 各执行阶段的标准未达标率</h4>
                  <p class="viz-subtitle">汇总全部 45 项实验。后续阶段未达标可能反映该步骤本身较难，也可能源于前序失败阻断了后续流程。</p>
                </div>
              </div>
              <div class="viz-stage-list">
                <div class="viz-stage-row"><strong>复位归位</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:73.0%"></div></div><span class="viz-stage-val">73.0% (298/408)</span></div>
                <div class="viz-stage-row"><strong>精细操作</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:70.1%"></div></div><span class="viz-stage-val">70.1% (880/1,255)</span></div>
                <div class="viz-stage-row"><strong>状态观测</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:69.4%"></div></div><span class="viz-stage-val">69.4%</span></div>
                <div class="viz-stage-row"><strong>前期准备</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:49.2%"></div></div><span class="viz-stage-val">49.2%</span></div>
              </div>
              <p class="viz-foot">从绝对数量看，<strong>精细操作</strong>贡献了全部未满足标准的最大份额（<strong>1,881 条中的 880 条，占 46.8%</strong>）。在十类细分操作中，所有智能体失分率最高的均集中在<strong>定量加样与移液转移</strong>（28.6&ndash;100%）、<strong>混合与搅拌</strong>（33.3&ndash;100%）或两者兼有——而这正是第 03 节所述湿化学实验的核心环节。</p>
            </div>
            <details class="report-scope">
              <summary>查看全部 16 项未完成协议（最佳单次 vs. 8 智能体合并）</summary>
              <div class="report-scope-body">
                <div class="report-table-wrap" style="margin:12px 0 4px">
                  <table class="report-table" style="min-width:460px;font-size:0.82rem">
                    <thead><tr><th>实验名称</th><th class="num">标准数 (<em>K</em>)</th><th class="num">单次最佳</th><th class="num">合并覆盖</th></tr></thead>
                    <tbody>
                      <tr><td>缓冲液配制（Buffer preparation）</td><td class="num">9</td><td class="num">8</td><td class="num"><strong>9</strong></td></tr>
                      <tr><td>淀粉碘检验（Iodine test for starch）</td><td class="num">10</td><td class="num">7</td><td class="num"><strong>9</strong></td></tr>
                      <tr><td>蔗糖溶解（Sugar dissolution）</td><td class="num">7</td><td class="num">6</td><td class="num">6</td></tr>
                      <tr><td>液压活塞（Hydraulic pistons）</td><td class="num">6</td><td class="num">5</td><td class="num">5</td></tr>
                      <tr><td>排水法测密度（Density by displacement）</td><td class="num">10</td><td class="num">8</td><td class="num">8</td></tr>
                      <tr><td>氨气喷泉（Ammonia fountain）</td><td class="num">8</td><td class="num">6</td><td class="num">6</td></tr>
                      <tr><td>鲁米诺发光（Luminol emission）</td><td class="num">7</td><td class="num">5</td><td class="num">5</td></tr>
                      <tr><td>质量分数配制生理盐水（Saline by mass fraction）</td><td class="num">10</td><td class="num">7</td><td class="num">7</td></tr>
                      <tr><td>容量瓶配制生理盐水（Volumetric saline）</td><td class="num">16</td><td class="num">9</td><td class="num">9</td></tr>
                      <tr><td>原电池（Galvanic cell）</td><td class="num">6</td><td class="num">3</td><td class="num">3</td></tr>
                      <tr><td>培养皿取放（Culture plate retrieval）</td><td class="num">10</td><td class="num">3</td><td class="num">3</td></tr>
                      <tr><td>惠斯通电桥（Wheatstone bridge）</td><td class="num">12</td><td class="num">3</td><td class="num">3</td></tr>
                      <tr><td>离心分离（Centrifugal separation）</td><td class="num">17</td><td class="num">3</td><td class="num">3</td></tr>
                      <tr><td>酸碱滴定（Acid&ndash;base titration）</td><td class="num">6</td><td class="num">1</td><td class="num">1</td></tr>
                      <tr><td>浮体稳定性（Floating-body stability）</td><td class="num">7</td><td class="num">1</td><td class="num">1</td></tr>
                      <tr><td>硅酸制备（Silicic acid preparation）</td><td class="num">8</td><td class="num">1</td><td class="num">1</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          </div>

          <!-- Finding 4 -->
          <div class="report-sub" data-report-section id="report-f4">
            <span class="report-finding-kicker">发现 4</span>
            <h3>合并全部 8 个智能体的成功集合，协议覆盖数仅从 26 增至 29。</h3>
            <p>在至少被一个智能体完整通过的 29 项实验中，10 项仅被单个智能体攻克，10 项被两个智能体攻克，9 项被三至六个智能体攻克——没有任何实验被七个或全部八个智能体同时通过。独占成功高度集中：<strong>GPT-6.3 Astra</strong> 占据了 10 项中的 8 项，其余两项分别由 <strong>GPT-6.2 Astra</strong>（玻意耳定律）和 <strong>Opus 5.5</strong>（简谐单摆）独自完成。</p>
            <div class="viz-card" aria-label="跨智能体能力重叠与 45 项实验最小覆盖集">
              <div class="viz-head">
                <div>
                  <h4 class="viz-title">图 6. 最小覆盖集与 45 项实验状态分布</h4>
                  <p class="viz-subtitle">汇总各智能体独立试次，每项完整通过的实验仅计一次。</p>
                </div>
              </div>
              <div class="viz-overlap-grid">
                <div class="viz-ladder">
                  <div class="viz-ladder-row">
                    <div class="viz-ladder-meta"><strong>仅 GPT-6.3 Astra</strong><span>26 / 45 (57.8%)</span></div>
                    <div class="viz-ladder-track"><div class="viz-ladder-base" style="width:57.8%"></div></div>
                  </div>
                  <div class="viz-ladder-row">
                    <div class="viz-ladder-meta"><strong>+ Opus 5.5（简谐单摆）</strong><span>27 / 45 (60.0%)</span></div>
                    <div class="viz-ladder-track"><div class="viz-ladder-base" style="width:57.8%"></div><div class="viz-ladder-gain" style="width:2.2%"></div></div>
                  </div>
                  <div class="viz-ladder-row">
                    <div class="viz-ladder-meta"><strong>+ GPT-6.2 Astra（气体体积 / 玻意耳定律）</strong><span>28 / 45 (62.2%)</span></div>
                    <div class="viz-ladder-track"><div class="viz-ladder-base" style="width:57.8%"></div><div class="viz-ladder-gain" style="width:4.4%"></div></div>
                  </div>
                  <div class="viz-ladder-row">
                    <div class="viz-ladder-meta"><strong>+ 两者皆加（3 个智能体）</strong><span>29 / 45 (64.4%)</span></div>
                    <div class="viz-ladder-track"><div class="viz-ladder-base" style="width:57.8%"></div><div class="viz-ladder-gain" style="width:6.6%"></div></div>
                  </div>
                  <div class="viz-ladder-row">
                    <div class="viz-ladder-meta"><strong>全部 8 个智能体合并</strong><span>29 / 45 (64.4%)</span></div>
                    <div class="viz-ladder-track"><div class="viz-ladder-base" style="width:57.8%"></div><div class="viz-ladder-gain" style="width:6.6%"></div></div>
                  </div>
                </div>
                <div class="viz-tile-wrap">
                  <div class="viz-tile-grid" aria-label="45 项实验方块图">${tilesHtml}</div>
                  <div class="viz-legend">
                    <span class="viz-legend-item"><i class="viz-swatch" style="background:#0b72b5"></i>GPT-6.3 Astra 完成（26）</span>
                    <span class="viz-legend-item"><i class="viz-swatch" style="background:#0d9488"></i>仅其他智能体完成（3）</span>
                    <span class="viz-legend-item"><i class="viz-swatch" style="background:transparent;border:1px dashed var(--strong-line)"></i>均未完成（16）</span>
                  </div>
                </div>
              </div>
              <p class="viz-foot">在全部 353 条标准中，共有 72 条仅被单一智能体独自满足——其中 <strong>GPT-6.3 Astra 独占 63 条（87.5%）</strong>，包括那 16 项无人完成协议上 38 条独占标准中的 30 条。</p>
            </div>
          </div>

          <!-- Finding 5 -->
          <div class="report-sub" data-report-section id="report-f5">
            <span class="report-finding-kicker">发现 5</span>
            <h3>多数未完成试次在超时前即已终止，且全部 8 个智能体在双臂灵巧手协议上均得分更低。</h3>
            <p>总体而言，墙钟超时并非大多数失败的主因：在 291 次未完成试次中，<strong>236 次（81.1%）</strong>在到达 2 小时限时或仿真步数上限之前便已结束（54 次超时，仅 1 次耗尽仿真步数）。智能体在 186 次未完成试次中用尽了全部 2 次重置机会但仍未恢复。</p>
            <p>超时高度集中在两个配置中：<strong>Gemini 4 Carbon</strong> 与 <strong>Gemini 4 Neon</strong> 合计占据了 <strong>54 次超时中的 39 次</strong>（分别为 23 次与 16 次），单次试次输出 token 数显著高于领先智能体（中位数 248.8k 与 205.1k vs. GPT-6.3 Astra 的 19.0k），同时请求的视觉图像帧数相对较少（158 与 151 vs. GPT 系列的 300&ndash;458 帧）。</p>

            <div class="viz-card" aria-label="8 个智能体资源消耗交互对比图">
              <div class="viz-head">
                <div>
                  <h4 class="viz-title">图 7. 八个智能体的资源消耗对比</h4>
                  <p class="viz-subtitle">各配置在 45 次评分试次上的记录中位数。</p>
                </div>
                <div class="viz-toggle" role="group" aria-label="资源指标切换">
                  <button type="button" class="is-active" data-res-metric="time" aria-pressed="true">耗时（分钟）</button>
                  <button type="button" data-res-metric="tokens" aria-pressed="false">输出 tokens</button>
                  <button type="button" data-res-metric="frames" aria-pressed="false">图像帧数</button>
                </div>
              </div>
              <div class="viz-res-list" id="vizResourcesChart"></div>
              <p class="viz-foot" id="vizResourcesFoot"></p>
            </div>

            <div class="viz-card" aria-label="不同机器人构型的交互性能对比图">
              <div class="viz-head">
                <div>
                  <h4 class="viz-title">图 8. 单臂与双臂机器人构型性能对比</h4>
                  <p class="viz-subtitle">切换查看平均完成率（MCR）与完整成功率（CSR）；角标显示“双臂 &minus; 单臂”的百分点差值。</p>
                </div>
                <div class="viz-toggle" role="group" aria-label="机器人指标切换">
                  <button type="button" class="is-active" data-robot-metric="mcr" aria-pressed="true">MCR (%)</button>
                  <button type="button" data-robot-metric="csr" aria-pressed="false">CSR (%)</button>
                </div>
              </div>
              <div class="viz-robots-grid" id="vizRobotsGrid"></div>
              <div class="viz-legend" style="margin-top:14px">
                <span class="viz-legend-item"><i class="viz-swatch" style="background:#3b82f6"></i>单臂</span>
                <span class="viz-legend-item"><i class="viz-swatch" style="background:#0f766e"></i>双臂（含 2 项移动双臂夹爪任务）</span>
              </div>
            </div>

            <details class="report-scope">
              <summary>适用范围与混杂因素说明</summary>
              <div class="report-scope-body">
                <ul>
                  <li><strong>模型与框架耦合：</strong>资源消耗对比跨越不同基础模型及其对应编码框架，因此无法单独剥离“思考时长”对“视觉巡检”的因果效应。</li>
                  <li><strong>构型与任务组成混杂：</strong>机器人构型依据各实验的工作空间、精度与协同需求匹配，而非随机分配。湿化学任务在单臂夹爪协议中占 6/9，在双臂夹爪协议中占 10/19，因此跨组差异无法完全将本体复杂度与任务组成区分开来。</li>
                </ul>
              </div>
            </details>
          </div>
        </section>

        <!-- ======================= 05 讨论与局限 ======================= -->
        <section class="report-section" data-report-section id="report-discussion">
          <div class="report-chapter-head">
            <span class="report-chapter-num">05</span>
            <h2>讨论与局限</h2>
          </div>
          <p>对八个前沿编码智能体在 LabAtlas 上的系统评测，为构建自主科学智能体指明了三项优先方向：</p>
          <ol>
            <li><strong>将认识论验证嵌入控制闭环。</strong>智能体应主动核验稳态窗口、成对基线以及无遮挡读数是否真实成立，而非默认某一驱动动作执行后即告成功。</li>
            <li><strong>研究推理思考与视觉巡检之间的时间分配。</strong>超时最多的两个配置同时表现出更高的文本输出量与更少的图像请求次数——这提示有必要在固定时间预算下开展关于“思考 vs. 巡检”比例分配的受控实验。</li>
            <li><strong>超越刚体抓取与放置。</strong>真正桥接计算型 AI 科学家与物理实验室，要求智能体掌握针对流体、颗粒物、玻璃器皿以及双臂协同操作的闭环控制能力。</li>
          </ol>
          <p><strong>研究局限。</strong>尽管 LabAtlas 覆盖 8 个学科的 45 项实验协议，当前规模仍使部分细分统计组样本偏小。由于基准直接给定科学问题与书面方案，且每个智能体在每项协议上仅运行 1 次，本评测刻画的是单次执行能力，而非开放式实验设计或多次运行的随机方差。跨家族对比耦合了模型与框架，机器人构型按任务匹配而非随机指派，且仿真工作单元尚不能完全还原真实实验室中的标定漂移、接触不确定性、传感器噪声与复杂化学过程。</p>
          <p><strong>未来展望。</strong>将 LabAtlas 扩展至更多学科、引入重复试次与开放式实验设计任务，并在真实物理仪器上开展受控对照验证，将直接检验具身科学智能体在真实实验噪声下的 Sim-to-Real 迁移能力。</p>
        </section>

        <!-- ======================= 探索与引用 ======================= -->
        <section class="report-section" data-report-section id="report-cite">
          <div class="report-chapter-head">
            <span class="report-chapter-num">&nbsp;</span>
            <h2>探索与引用</h2>
          </div>
          <div class="report-institutions">
            本研究由<strong>中南大学</strong>、<strong>华盛顿大学</strong>、<strong>慕尼黑大学</strong>、<strong>鹏城实验室</strong>、<strong>新加坡-麻省理工学院研究与技术联盟（SMART）</strong>及<strong>新加坡国立大学</strong>联合构建。
          </div>
          <div class="report-code-block">
            <div class="report-code-head">
              <span>BibTeX</span>
              <button class="report-copy-btn" data-copy-target="reportBibtex" type="button">复制</button>
            </div>
            <pre><code id="reportBibtex">@article&#123;fu2026labatlas,
  title   = &#123;Measuring progress in embodied &#123;AI&#125; for autonomous scientific experimentation&#125;,
  author  = &#123;Fu, Yuming and Luo, Yiming and Zeng, Lirong and Tang, Jiahao and Chen, Feifei and Ye, Yixuan and Li, Linjie and Yang, Bai and Han, Haochen and Xin, Wenci and Tian, Xuehao and Wu, Weijia and Wang, Alex Jinpeng&#125;,
  year    = &#123;2026&#125;
&#125;</code></pre>
          </div>
        </section>
      </article>

      <div class="report-toc-spacer" aria-hidden="true"></div>
    </div>
  </div>
</section>`;

  const i18n = {
    copied: '已复制',
    heatmap: {
      category: '类别',
      noAgent: '无人<br>完成',
      groups: ['实验模态', '科学目标'],
      rows: {
        'Physical apparatus': '物理装置实验',
        'Wet laboratory': '湿化学实验',
        'Instrumental analysis': '仪器分析实验',
        'Controlled comparison': '受控对照',
        'Law verification': '定律验证',
        'Phenomenon observation': '现象观察',
        'Quantitative meas.': '定量测量',
        'Sample preparation': '样品制备',
      },
    },
    resources: {
      time: { unit: ' 分钟', note: '单次试次计费耗时中位数（上限 2 小时 = 120 分钟；不含活跃模型请求之外的渲染耗时）。' },
      tokens: { unit: 'k', note: '单次试次输出 token 中位数（千）。Gemini 4 Neon 仅统计已完成的模型响应。' },
      frames: { unit: ' 帧', note: '单次试次请求的视觉图像帧数中位数（涵盖固定视角与自由视角）。' },
    },
    robots: {
      dexTitle: '灵巧手',
      dexMeta: '单臂 (n=4) vs 双臂 (n=13)',
      gripTitle: '夹爪',
      gripMeta: '单臂 (n=9) vs 双臂 (n=19)',
      singleTip: '单臂',
      dualTip: '双臂',
    },
  };

  window.LABATLAS_REPORT_ZH = { html, i18n };
})();
