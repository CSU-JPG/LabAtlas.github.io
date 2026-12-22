(() => {
  const tilesHtml =
    '<div class="viz-tile lead" title="由 GPT-6.3 Astra 完成"></div>'.repeat(26) +
    '<div class="viz-tile add" title="仅其他智能体完成（GPT-6.2 Astra / Opus 5.5 / Gemini 4 Carbon）"></div>'.repeat(3) +
    '<div class="viz-tile open" title="8 个智能体均未完成"></div>'.repeat(16);

  const tocItems = `
          <li><a href="#/report?lang=zh&section=report-motivation" data-report-target="report-motivation">研究动机</a></li>
          <li><a href="#/report?lang=zh&section=report-design" data-report-target="report-design">基准设计</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-apparatus" data-report-target="report-apparatus">实验装置与工作单元</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-protocol" data-report-target="report-protocol">评测协议与计分</a></li>
          <li><a href="#/report?lang=zh&section=report-results" data-report-target="report-results">核心结果</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-partial" data-report-target="report-partial">部分完成与完整成功</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-modalities" data-report-target="report-modalities">模态与科学目标</a></li>
          <li><a href="#/report?lang=zh&section=report-findings" data-report-target="report-findings">关键发现</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f1" data-report-target="report-f1">发现 1 &middot; 证据鸿沟</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f2" data-report-target="report-f2">发现 2 &middot; 同分异质</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f3" data-report-target="report-f3">发现 3 &middot; 阶段瓶颈</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f4" data-report-target="report-f4">发现 4 &middot; 能力重叠</a></li>
          <li><a class="is-sub" href="#/report?lang=zh&section=report-f5" data-report-target="report-f5">发现 5 &middot; 执行动态</a></li>
          <li><a href="#/report?lang=zh&section=report-discussion" data-report-target="report-discussion">讨论与局限</a></li>
          <li><a href="#/report?lang=zh&section=report-references" data-report-target="report-references">参考文献</a></li>
          <li><a href="#/report?lang=zh&section=report-cite" data-report-target="report-cite">引用</a></li>`;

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
        <span class="report-title-line">衡量自主科学实验中的</span>
        <span class="report-title-line">具身智能进展</span>
      </h1>
      <div class="report-meta">
        <span>2026 年 12 月</span>
        <span class="report-meta-dot" aria-hidden="true">&middot;</span>
        <span>45 项实验</span>
        <span class="report-meta-dot" aria-hidden="true">&middot;</span>
        <span>8 个学科</span>
        <span class="report-meta-dot" aria-hidden="true">&middot;</span>
        <span>360 次评测</span>
        <span class="report-meta-dot" aria-hidden="true">&middot;</span>
        <a class="report-paper-link" data-resource="paper" href="https://arxiv.org/abs/2612.35038" target="_blank" rel="noopener noreferrer">论文 (arXiv:2612.35038) ↗</a>
      </div>
    </header>

    <p class="report-lead-stat">45 项可复现实验 &middot; 8 个科学学科 &middot; 10 类机器人平台 &middot; 353 条独立验收标准</p>

    <div class="report-trio">
      <div class="report-trio-card">
        <h3>为何科学实验不同于常规操作？</h3>
        <p>科学结论依赖可独立核验的物理证据。即便机械臂准确完成了搬运或开关动作，只要缺乏受控条件与有效观测，仍无法回答对应的科学问题。</p>
      </div>
      <div class="report-trio-card">
        <h3>我们如何度量这一鸿沟？</h3>
        <p>全部试次运行于隔离的 Harbor 容器与 NVIDIA Isaac Sim 6.2 工作单元内。智能体仅接收书面协议与多视角 RGB-D 画面，无法访问私有评分标准。</p>
      </div>
      <div class="report-trio-card">
        <h3>前沿智能体的真实表现如何？</h3>
        <p>表现最优的系统亦仅完整通过 57.8% 的实验（26/45）；在满足全部适用操作与样品处理要求的试次中，仍有 20.0% 缺失至少一项必需观测。</p>
      </div>
    </div>

    <div class="report-showcase" aria-label="代表性专家示范">
      <div class="report-showcase-grid" id="reportShowcaseGrid"></div>
      <p class="report-fig-caption"><strong>图 1. LabAtlas 代表性实验。</strong>九段视频均在 NVIDIA Isaac Sim 6.2 中回放经完整校验的专家参考轨迹，涵盖力学、流体力学、光学、电磁学、分析化学与实验生物学。点击卡片可查看对应协议与运行记录。</p>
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

        <!-- ======================= 研究动机 ======================= -->
        <section class="report-section" data-report-section id="report-motivation">
          <div class="report-chapter-head">
            <h2>研究动机</h2>
          </div>
          <p>人工智能介入科学发现长期沿着两条分离的轨道推进：以大语言模型为代表的计算型 AI 科学家在文献检索、假设生成与代码分析上进展迅速，却始终脱离物理仪器<a class="report-cite-ref" href="#ref-1" data-ref-target="ref-1">[1–4]</a>；而自动化实验室（self-driving laboratories）将硬件执行与自适应规划耦合，却高度依赖面向特定流程定制的专用设备与软件<a class="report-cite-ref" href="#ref-5" data-ref-target="ref-5">[5–8]</a>。</p>
          <p>通用具身智能为弥合上述割裂提供了可能：使智能体感知标准实验环境、操控人类设计的通用仪器，并依据实时物理反馈闭环调整。由此引出一个核心实证问题：<strong>具身智能距离自主科学实验还有多远？</strong></p>

          <div class="viz-paradigm" aria-label="科学发现中的三类 AI 范式">
            <div class="viz-paradigm-card">
              <span class="viz-paradigm-tag">计算范式</span>
              <h4>计算型 AI 科学家</h4>
              <p>基于文献、代码与既有表格开展推理和撰写。擅长数字闭环，但与真实装置误差及物理测量脱节<a class="report-cite-ref" href="#ref-1" data-ref-target="ref-1">[1–4]</a>。</p>
            </div>
            <div class="viz-paradigm-card">
              <span class="viz-paradigm-tag">专用自动化</span>
              <h4>定制化自动实验室</h4>
              <p>依托固定移液平台与专用工作站实现高通量合成与表征，但在通用实验器具间迁移受限<a class="report-cite-ref" href="#ref-5" data-ref-target="ref-5">[5–8]</a>。</p>
            </div>
            <div class="viz-paradigm-card is-highlight">
              <span class="viz-paradigm-tag">LabAtlas</span>
              <h4>具身编码智能体</h4>
              <p>理解书面科学协议，借助 RGB-D 感知操控通用机器人执行实验，并接受独立的物理状态证据核验。</p>
            </div>
          </div>

          <p>科学实验并非单纯发生在实验室场景中的机器人抓取。除非操作流程严格维持实验有效性，否则动作本身不会产生科学知识。以检验<strong>蠕动泵</strong>转速对输液量影响为例<a class="report-cite-ref" href="#ref-9" data-ref-target="ref-9">[9]</a>：收集体积增大，既可能源自转速提升，也可能源自运行更久或泼洒减少。只有对齐量筒、固定管路几何与时长并对比实测液量，观测读数才构成可靠证据。</p>

          <div class="report-callout">
            <span class="report-callout-label">实验证据的界定</span>
            <p>在 LabAtlas 中，<strong>实验证据</strong>指实验方案明确要求、且可由底层物理状态直接核验的结果——例如持续稳定的显色反应，或在受控条件下获取的成对读数。至于智能体是否在文本输出中正确识别并阐释这些现象，属于另一独立层面。</p>
          </div>

          <p>现有评测体系多将认知与执行拆分：科学推理基准考察文献理解与数据分析，不涉及物理交互<a class="report-cite-ref" href="#ref-10" data-ref-target="ref-10">[10, 11]</a>；桌面与家居操作基准聚焦抓放与技能泛化，不要求受控实验验证<a class="report-cite-ref" href="#ref-12" data-ref-target="ref-12">[12–14]</a>。近期数字实验室仿真环境显著推进了仪器保真度<a class="report-cite-ref" href="#ref-15" data-ref-target="ref-15">[15–17]</a>，面向编码智能体的具身评测亦开始兴起<a class="report-cite-ref" href="#ref-18" data-ref-target="ref-18">[18]</a>，但通用编码智能体能否同时维系过程控制、定量精度与有效观测仍缺乏系统度量。</p>
        </section>

        <!-- ======================= 基准设计 ======================= -->
        <section class="report-section" data-report-section id="report-design">
          <div class="report-chapter-head">
            <h2>基准设计</h2>
          </div>
          <p>LabAtlas 收录 <strong>45 项可复现仿真实验</strong>，源自权威期刊文献（含 <em>Nature</em> 与 <em>Science</em> 经典原理）、高校实验课程、教科书、<em>Journal of Chemical Education</em>、公开示范录像与仪器手册。每项流程均被重构为结构化协议，明确初始状态、实验干预、受控变量及预期观测现象，规划与执行完全交由智能体独立完成。</p>

          <div class="viz-card" aria-label="LabAtlas 45 项实验的维度构成">
            <div class="viz-head">
              <div>
                <span class="viz-kicker">Figure 2 &middot; 基准构成</span>
                <h4 class="viz-title">45 项实验在四个正交维度上的分布</h4>
                <p class="viz-subtitle">每条分段条均按对应维度对全部 45 项实验完成一次划分（累计 353 条独立验收标准）。</p>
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
            <h3>实验装置与冻结工作单元</h3>
            <p>每台仪器均依厂商资料、工程图纸与操作手册重建，融合基于物理的材质、碰撞几何与铰接机构。机械臂可按压移液枪柱塞、旋动滴定管活塞、调节夹具、拨动开关并读取显示屏。耦合过程模型将操作直接映射至液体守恒、溶解动力学、气体定律及光学吸收与发射等可观测响应。</p>
            <p>经校验的仪器与机器人按任务的工作空间、精度与双手协同需求装配为独立工作单元，并基于 <strong>NVIDIA Isaac Sim 6.2</strong> 的 RTX Real-Time 2.0 管线渲染玻璃与液面界面的反射和折射<a class="report-cite-ref" href="#ref-19" data-ref-target="ref-19">[19]</a>。通过稳定性、可达性与碰撞校验后，每个单元均冻结为可复现的初始状态，并与解析物理关系比对以检验内部一致性（注：与真实物理仪器的定量偏差仍需独立实测）。</p>
            <p>每项实验由冻结初始状态、书面科学协议、统一机器人交互接口与独立验收标准集合组成。专家参考轨迹通过验证驱动的 Planner&ndash;Executor&ndash;Verifier 闭环在纯动力学约束下合成——禁止瞬移、人工吸附与放宽容差——并在全部 45 项实验上回放通过满分校验。</p>
          </div>

          <div class="report-sub" data-report-section id="report-protocol">
            <h3>评测协议、预算与计分</h3>
            <div class="report-steps">
              <div class="report-step-card">
                <span class="report-step-num">步骤 01</span>
                <h4>隔离的 Harbor 沙盒</h4>
                <p>借助 Harbor 容器框架<a class="report-cite-ref" href="#ref-20" data-ref-target="ref-20">[20]</a>隔离智能体（8 CPU / 4 GB 内存）与仿真器（16 CPU / 32 GB 内存），私有标准与底层真值始终保密。</p>
              </div>
              <div class="report-step-card">
                <span class="report-step-num">步骤 02</span>
                <h4>统一编程接口</h4>
                <p>智能体编写并修订 Python 程序，调用 RobotClient 获取运动学控制、本体状态反馈、固定视角 RGB-D 帧与自由视角快照。</p>
              </div>
              <div class="report-step-card">
                <span class="report-step-num">步骤 03</span>
                <h4>渲染感知预算</h4>
                <p>标准上限为 2 小时计费墙钟时间、1,600 张图像（1,500 固定 + 100 自由视角）、仿真步数上限及最多 2 次重置，思考期间仿真暂停。</p>
              </div>
              <div class="report-step-card">
                <span class="report-step-num">步骤 04</span>
                <h4>独立状态核验</h4>
                <p>事件、状态与持续时间谓词直接读取仿真器底层状态，核验几何容差、持续物理条件、物质转移量及仪器定量读数。</p>
              </div>
            </div>
            <p>为避免将活跃模型请求之外的仿真渲染耗时计入智能体预算，墙钟计费会自动扣除所有发生在模型请求之外的渲染时长。换言之，只有当渲染与活跃模型请求发生重叠时，才计入两小时时间预算。</p>
            <p>围绕全部 45 项实验与 353 条验收标准，我们报告三项互补指标：</p>
            <ul>
              <li><strong>CSR（完整成功率）：</strong>45 项实验中满足全部验收标准的比例。</li>
              <li><strong>GCR（全局完成率）：</strong>已满足标准总数除以全部 353 条标准，每条标准等权。</li>
              <li><strong>MCR（平均完成率）：</strong>各项实验各自达标比例在 45 项实验上的等权平均。</li>
            </ul>
          </div>
        </section>

        <!-- ======================= 核心结果 ======================= -->
        <section class="report-section" data-report-section id="report-results">
          <div class="report-chapter-head">
            <h2>前沿智能体评测结果</h2>
          </div>
          <p>我们在全部 45 项实验上评测了 <strong>8 个前沿编码智能体</strong>，每项实验运行 1 次，共计 <strong>360 次评测</strong>。各配置均采用 <strong>High</strong> 推理强度并搭配对应编码框架（Harness）。跨家族对比同时反映模型与框架组合；共用 Codex 的模型提供框架内受控对照。</p>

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
          <p><strong>GPT-6.3 Astra</strong> 显著领先，完整通过 26 项实验（57.8% CSR、73.7% GCR、76.8% MCR），是唯一完成过半任务的智能体。360 次试次中共 69 次（19.2%）完整通过，覆盖 29 项独立实验，仍有 <strong>16 项协议未被任何智能体完成</strong>。</p>

          <div class="report-sub" data-report-section id="report-partial">
            <h3>部分完成鲜能转化为完整成功</h3>
            <p>绝大多数未完成试次并非毫无进展：<strong>291 次未完成试次中有 186 次（63.9%）</strong>至少满足 1 条标准，<strong>54 次</strong>达到半数以上标准，<strong>19 次</strong>仅差最后 1 条标准。但相近的部分完成度在完整成功率上却显著分化。</p>
            <div class="report-callout">
              <span class="report-callout-label">同框架对照 &middot; Codex 0.177.1</span>
              <p><strong>GPT-6.2 Astra</strong> 与 <strong>GPT-6.2 Sol</strong> 全局完成率几乎相同（<strong>46.7% vs. 45.0% GCR</strong>，即 165 vs. 159/353），且均在 23 项实验上达标过半。但 GPT-6.2 Astra 完整通过 <strong>15 项</strong>（仅 2 次差一步完成），GPT-6.2 Sol 仅通过 <strong>7 项</strong>（另有 7 次差 1 条标准）；后者尽管满足标准总数远高于 Opus 5.5 与 Gemini 4 Neon，完整成功数却与二者持平。</p>
            </div>
            <p>随着协议长度增加，“最后一公里”落差急剧扩大：从中长协议（7&ndash;9 条标准）转向长协议（&ge;10 条标准）时，平均标准完成率下降逾半（<strong>37.7% &rarr; 15.1% MCR</strong>），完整成功率从 <strong>18.8% 骤降至 2.8% CSR</strong>（72 次中仅 2 次通过）。</p>
          </div>

          <div class="report-sub" data-report-section id="report-modalities">
            <h3>实验模态与科学目标分层表现</h3>
            <div class="viz-card" aria-label="按实验模态与科学目标统计的完整通过数">
              <div class="viz-head">
                <div>
                  <span class="viz-kicker">Figure 3 &middot; 分层热力图</span>
                  <h4 class="viz-title">不同模态与科学目标的完整通过实验数</h4>
                  <p class="viz-subtitle">数字为类别规模 <em>n</em> 中完整通过的实验数；色阶反映通过比例，珊瑚色列标示无人完成的任务数。</p>
                </div>
              </div>
              <div id="vizHeatmap"></div>
              <p class="viz-foot">全部 <strong>16 项未完成实验</strong>中，湿化学实验占 <strong>12 项</strong>。在长度匹配子集（5&ndash;10 条标准）内，物理装置实验等权 CSR 为 <strong>25.7%</strong>，湿化学实验仅为 <strong>9.0%</strong>。</p>
            </div>
            <p>湿化学成功案例中半数来自 GPT-6.3 Astra（8/21），其余智能体均不超过 3 项，另有 3 个智能体为零。仪器分析总体居中（22.9%，11/48），GPT-6.3 Astra 独揽全部 6 项，其余均不超过 2 项。按科学目标看，受控对照贡献了前两名 11 项差距中的 8 项（15 vs. 7），而 GPT-6.2 Astra 在定律验证上略占优势（5/6 vs. 4/6）。</p>
          </div>
        </section>

        <!-- ======================= 关键发现 ======================= -->
        <section class="report-section" data-report-section id="report-findings">
          <div class="report-chapter-head">
            <h2>关键发现</h2>
          </div>
          <p>超越单一排行榜总分，我们将实证分析凝练为五项发现，每项均配以原生可视化图表及适用范围说明。</p>

          <!-- Finding 1 -->
          <div class="report-sub no-rule" data-report-section id="report-f1">
            <span class="report-finding-kicker">发现 1</span>
            <h3>在满足全部操作、控制与样品处理条件的试次中，仍有五分之一缺失必需观测。</h3>
            <p>我们考察同时包含物理操作与实验观测的 <strong>34 项协议（共 272 次试次）</strong>：操控与控制全部达标的试次获得全部必需观测的比例为 <strong>57/81（70.4%）</strong>，显著高于存在操作缺失时的 <strong>6/191（3.1%）</strong>。</p>
            <div class="viz-card" aria-label="物理执行结果与观测获取率对比">
              <div class="viz-head">
                <div>
                  <span class="viz-kicker">Figure 4 &middot; 执行—证据分离</span>
                  <h4 class="viz-title">操作达标后的必需观测捕获率</h4>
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
              <div class="viz-legend" style="margin-top:12px">
                <span class="viz-legend-item"><i class="viz-swatch" style="background:#12766e"></i>捕获全部必需观测</span>
                <span class="viz-legend-item"><i class="viz-swatch" style="background:#c2553f"></i>缺失至少一项必需观测</span>
              </div>
            </div>
            <p>但在满足全部操控与控制标准的 81 次试次中，仍有 <strong>24 次（29.6%）</strong>缺失至少一项必需观测。为排除样品处理未完成的影响，进一步限定至同时满足全部适用样品处理标准的 <strong>70 次试次</strong>，其中仍有 <strong>14 次（20.0%）</strong>缺失观测；在多智能体均达标的 17 项协议中，<strong>8 项</strong>出现观测捕获分化。</p>
            <p>智能体汇总统计同样印证了这一分离：<strong>GPT-6.2 Sol</strong> 满足的操控与控制标准多于 <strong>GPT-6.2 Astra</strong>（106 vs. 96/191），捕获的定量读数却明显更少（18 vs. 28/54）。</p>
            <details class="report-scope">
              <summary>适用范围与说明</summary>
              <div class="report-scope-body">
                <p>81 次与 70 次两个子集均取自同一组 34 项协议（至少含一条操控/控制标准与一条必需观测）。由于同一试次内各标准共享同一物理轨迹，上述对比属描述性统计而非因果干预结论。</p>
              </div>
            </details>
          </div>

          <!-- Finding 2 -->
          <div class="report-sub" data-report-section id="report-f2">
            <span class="report-finding-kicker">发现 2</span>
            <h3>完全相同的部分得分可能掩盖截然不同的科学有效性。</h3>
            <p>在全部 45 项协议中，共有 <strong>19 次试次仅差最后 1 条标准</strong>即可完整通过：其中 <strong>11 次（57.9%）</strong>缺失观测项（7 条过程响应、4 条定量读数），其余 8 次缺失操作或处理（5 次操控、2 次样品处理、1 次仪器控制）。</p>
            <p>我们以 <strong>GPT-6.2 Sol</strong> 为例：它在简谐单摆与紫外-可见分光光度法两项实验中均得到 <strong>8/9</strong>，却唯有后者完整测得全部两项必需读数：</p>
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
                    <line x1="20" y1="42" x2="300" y2="42" stroke="currentColor" stroke-opacity="0.2" stroke-width="1.8" stroke-linecap="round"/>
                    <text x="20" y="18" fill="currentColor" font-size="9.5" font-weight="700" opacity="0.72">同向通过平衡位置（摆长 500 mm）</text>
                    <g fill="#12766e">
                      <circle cx="24" cy="42" r="4.5"/><circle cx="51" cy="42" r="4.5"/><circle cx="78" cy="42" r="4.5"/><circle cx="105" cy="42" r="4.5"/><circle cx="132" cy="42" r="4.5"/>
                      <circle cx="159" cy="42" r="4.5"/><circle cx="186" cy="42" r="4.5"/><circle cx="213" cy="42" r="4.5"/><circle cx="240" cy="42" r="4.5"/><circle cx="267" cy="42" r="4.5"/>
                    </g>
                    <circle cx="294" cy="42" r="5" fill="none" stroke="#c2553f" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <line x1="24" y1="58" x2="267" y2="58" stroke="#12766e" stroke-width="2"/>
                    <line x1="267" y1="58" x2="294" y2="58" stroke="#c2553f" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="145" y="76" text-anchor="middle" fill="#12766e" font-size="10" font-weight="700">10 次过零点 = 仅记录 9 个周期</text>
                    <text x="294" y="76" text-anchor="middle" fill="#c2553f" font-size="9.5" font-weight="700">缺 #11</text>
                  </svg>
                </div>
                <p>由于首次过零点用于启动计时，<strong>10 次同向通过</strong>仅跨过长摆长下所要求 10 个周期中的 <strong>9 个</strong>，导致长摆长周期未按规定计时规则验证。</p>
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
                    <rect x="20" y="34" width="218" height="14" rx="3" fill="#12766e" fill-opacity="0.22"/>
                    <rect x="238" y="34" width="62" height="14" rx="3" fill="#c2553f" fill-opacity="0.24"/>
                    <line x1="238" y1="26" x2="238" y2="56" stroke="#12766e" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <circle cx="256" cy="41" r="5.5" fill="#c2553f"/>
                    <text x="238" y="74" text-anchor="middle" fill="#12766e" font-size="9.5" font-weight="700">上限 0.650</text>
                    <text x="280" y="29" text-anchor="middle" fill="#c2553f" font-size="9.5" font-weight="700">0.692</text>
                    <text x="115" y="74" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.72">S2: 0.280 A &middot; U: 0.210 A &rarr; 15.0 mg/L</text>
                  </svg>
                </div>
                <p>末步比色皿归位偏差略超容差（<strong>0.692 mm vs. 0.650 mm</strong>，仅超 +0.042 mm），且发生于两次吸光度测量之后，两项读数与 <strong>15.0 mg/L</strong> 估值均完好保留。</p>
              </div>
            </div>
            <details class="report-scope">
              <summary>更多成对测量与焰色反应实例</summary>
              <div class="report-scope-body">
                <ul>
                  <li><strong>成对测量：</strong>在太阳能电池对比中，GPT-6.2 Sol 测得 60&deg; 下的 2.35 V，却缺失 0&deg; 参照电压；在粘度测量与体视显微镜实验中，GPT-6.2 Astra 与 Sol 均遗漏一项成对读数；唯有 GPT-6.3 Astra 在全部三项对比中完整取得成对观测。</li>
                  <li><strong>焰色反应（029）：</strong>Opus 5.5 与 GPT-6.2 Sol 均得 5/6 分且呈黄色火焰，但成因相反：前者完成清洗循环却未满足 1.25 s 连续钠焰发射窗口，后者满足发射窗口却缺乏经核验的清洗记录。</li>
                </ul>
              </div>
            </details>
          </div>

          <!-- Finding 3 -->
          <div class="report-sub" data-report-section id="report-f3">
            <span class="report-finding-kicker">发现 3</span>
            <h3>在 16 项无人完成的协议中，有 14 项的最佳单次试次已涵盖所有智能体满足过的全部标准。</h3>
            <p>我们考察智能体在 <strong>16 项均未完成的实验（共 149 条标准）</strong>上是否集中受阻于相同步骤。这些协议上，单个最佳试次可覆盖 <strong>76 条标准（51.0%）</strong>；合并全部 8 个智能体后仅新增 3 条（79/149），仍有 <strong>70 条（47.0%）</strong>无人满足。合并仅在缓冲液配制（8 &rarr; 9/9）与淀粉碘检验（7 &rarr; 9/10）两项实验中产生增量。</p>
            <div class="viz-card" aria-label="45 项实验按执行阶段统计的未达标率">
              <div class="viz-head">
                <div>
                  <span class="viz-kicker">Figure 5 &middot; 阶段瓶颈</span>
                  <h4 class="viz-title">各执行阶段的标准未达标率</h4>
                  <p class="viz-subtitle">汇总全部 45 项实验；后续阶段未达标可能反映步骤难度，亦可能源于前序失败阻断流程。</p>
                </div>
              </div>
              <div class="viz-stage-list">
                <div class="viz-stage-row"><strong>复位归位</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:73.0%"></div></div><span class="viz-stage-val">73.0% (298/408)</span></div>
                <div class="viz-stage-row"><strong>精细操作</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:70.1%"></div></div><span class="viz-stage-val">70.1% (880/1,255)</span></div>
                <div class="viz-stage-row"><strong>状态观测</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:69.4%"></div></div><span class="viz-stage-val">69.4%</span></div>
                <div class="viz-stage-row"><strong>前期准备</strong><div class="viz-stage-track"><div class="viz-stage-fill" style="width:49.2%"></div></div><span class="viz-stage-val">49.2%</span></div>
                <div class="viz-axis-row is-stage" aria-hidden="true"><span></span><div class="viz-axis-ticks"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div><span></span></div>
              </div>
              <p class="viz-foot">按数量计，<strong>精细操作</strong>占据全部未满足标准的最大份额（<strong>880/1,881，46.8%</strong>）。在十类细分操作中，各智能体失分率最高的均集中于<strong>定量加样与移液转移</strong>（28.6&ndash;100%）或<strong>混合与搅拌</strong>（33.3&ndash;100%）——即前文结果部分所述湿化学实验的核心环节。</p>
            </div>
            <details class="report-scope">
              <summary>查看全部 16 项未完成协议（最佳单次 vs. 8 智能体合并）</summary>
              <div class="report-scope-body">
                <div class="report-table-wrap" style="margin:12px 0 4px">
                  <table class="report-table" style="min-width:460px;font-size:0.82rem">
                    <thead><tr><th>实验名称</th><th class="num">标准数</th><th class="num">单次最佳</th><th class="num">合并覆盖</th></tr></thead>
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
            <p>在至少被一个智能体完整通过的 29 项实验中，10 项仅被单个智能体攻克，10 项被两个智能体攻克，9 项被三至六个智能体攻克，没有任何实验被七或八个智能体同时通过。独占成功高度集中：<strong>GPT-6.3 Astra</strong> 占据 10 项中的 8 项，另两项分别由 <strong>GPT-6.2 Astra</strong>（玻意耳定律）与 <strong>Opus 5.5</strong>（单摆）独自完成。</p>
            <div class="viz-card" aria-label="跨智能体能力重叠与 45 项实验最小覆盖集">
              <div class="viz-head">
                <div>
                  <span class="viz-kicker">Figure 6 &middot; 覆盖重叠</span>
                  <h4 class="viz-title">最小覆盖集与 45 项实验状态分布</h4>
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
                    <div class="viz-ladder-meta"><strong>+ GPT-6.2 Astra（玻意耳定律）</strong><span>28 / 45 (62.2%)</span></div>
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
                  <div class="viz-axis-ticks" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>
                </div>
                <div class="viz-tile-wrap">
                  <div class="viz-tile-grid" aria-label="45 项实验方块图">${tilesHtml}</div>
                  <div class="viz-legend">
                    <span class="viz-legend-item"><i class="viz-swatch" style="background:#1b3a5c"></i>GPT-6.3 Astra 完成（26）</span>
                    <span class="viz-legend-item"><i class="viz-swatch" style="background:#12766e"></i>仅其他智能体完成（3）</span>
                    <span class="viz-legend-item"><i class="viz-swatch" style="background:transparent;border:1px dashed var(--strong-line)"></i>均未完成（16）</span>
                  </div>
                </div>
              </div>
              <p class="viz-foot">在全部 353 条标准中，72 条仅被单一智能体独自满足——其中 <strong>GPT-6.3 Astra 独占 63 条（87.5%）</strong>，含 16 项未完成协议上 38 条独占标准中的 30 条。</p>
            </div>
          </div>

          <!-- Finding 5 -->
          <div class="report-sub" data-report-section id="report-f5">
            <span class="report-finding-kicker">发现 5</span>
            <h3>多数未完成试次在超时前即已终止，且全部 8 个智能体在双臂灵巧手协议上均得分更低。</h3>
            <p>总体来看，超时并非大多数失败的主因：291 次未完成试次中，<strong>236 次（81.1%）</strong>在 2 小时限时或仿真步数上限前已结束（54 次超时，仅 1 次耗尽步数）；186 次未完成试次用尽了 2 次重置机会仍未恢复。</p>
            <p>超时高度集中在两个配置：<strong>Gemini 4 Carbon</strong> 与 <strong>Gemini 4 Neon</strong> 合计占 <strong>54 次超时中的 39 次</strong>（23 次与 16 次），单次输出 token 显著高于领先智能体（中位数 248.8k 与 205.1k vs. GPT-6.3 Astra 的 19.0k），而请求的视觉图像帧数更少（158 与 151 vs. GPT 系列的 300&ndash;458 帧）。</p>

            <div class="viz-card" aria-label="8 个智能体资源消耗交互对比图">
              <div class="viz-head">
                <div>
                  <span class="viz-kicker">Figure 7 &middot; 资源消耗</span>
                  <h4 class="viz-title">八个智能体的中位资源消耗</h4>
                  <p class="viz-subtitle">各配置在 45 次评分试次上的记录中位数，支持按耗时、输出与视觉帧数切换。</p>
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
                  <span class="viz-kicker">Figure 8 &middot; 机器人构型</span>
                  <h4 class="viz-title">单臂与双臂机器人构型性能对比</h4>
                  <p class="viz-subtitle">切换查看平均完成率（MCR）与完整成功率（CSR）；角标为“双臂 &minus; 单臂”百分点差值。</p>
                </div>
                <div class="viz-toggle" role="group" aria-label="机器人指标切换">
                  <button type="button" class="is-active" data-robot-metric="mcr" aria-pressed="true">MCR (%)</button>
                  <button type="button" data-robot-metric="csr" aria-pressed="false">CSR (%)</button>
                </div>
              </div>
              <div class="viz-robots-grid" id="vizRobotsGrid"></div>
              <div class="viz-legend" style="margin-top:14px">
                <span class="viz-legend-item"><i class="viz-swatch" style="background:#2c6aa0"></i>单臂</span>
                <span class="viz-legend-item"><i class="viz-swatch" style="background:#12766e"></i>双臂（含 2 项移动双臂夹爪任务）</span>
              </div>
            </div>

            <details class="report-scope">
              <summary>适用范围与混杂因素说明</summary>
              <div class="report-scope-body">
                <ul>
                  <li><strong>模型与框架耦合：</strong>资源消耗对比跨越不同基础模型及其对应编码框架，无法单独剥离“思考时长”对“视觉巡检”的因果效应。</li>
                  <li><strong>构型与任务组成混杂：</strong>机器人构型依据工作空间、精度与协同需求匹配而非随机分配。湿化学任务在单臂夹爪协议中占 6/9，在双臂夹爪中占 10/19，跨组差异无法完全将本体复杂度与任务构成剥离。</li>
                </ul>
              </div>
            </details>
          </div>
        </section>

        <!-- ======================= 讨论与局限 ======================= -->
        <section class="report-section" data-report-section id="report-discussion">
          <div class="report-chapter-head">
            <h2>讨论与局限</h2>
          </div>
          <p>上述实证结果为自主科学智能体的研究指明了三项优先方向：</p>
          <ol>
            <li><strong>将认识论核验嵌入控制闭环。</strong>智能体应主动检验稳态窗口、成对基线与无遮挡读数是否真正成立，而非假设驱动动作完成即代表实验成立。</li>
            <li><strong>厘清推理与视觉巡检的时间配比。</strong>超时最多的两个配置兼具更高文本输出与更少图像请求，提示有必要在固定预算下开展受控的时间分配实验。</li>
            <li><strong>超越刚体抓取与放置。</strong>连接计算型 AI 科学家与物理实验室，核心在于流体、颗粒物、玻璃器皿及双臂协同操作的闭环稳定性。</li>
          </ol>
          <p><strong>研究局限。</strong>尽管覆盖 8 个学科的 45 项实验，部分细分统计组样本规模仍偏小。基准直接给定科学问题与书面协议，且每个智能体每项实验仅运行 1 次，反映单次执行能力而非开放式实验设计或跨次随机方差。跨家族对比耦合了模型与框架，构型按任务匹配而非随机指派，仿真工作单元亦无法完全再现真实实验室中的标定漂移、接触不确定性与噪声。</p>
          <p><strong>未来展望。</strong>我们将持续扩展对新一代前沿基础模型与智能体框架的系统评测（包括 RUA 系列等先进模型），同时拓展更多学科场景、引入重复试次与开放式实验设计任务，并在真实物理仪器上开展受控对照验证，以检验具身科学智能体在真实实验噪声下的 Sim-to-Real 泛化能力。</p>
        </section>

        <!-- ======================= 参考文献 ======================= -->
        <section class="report-section" data-report-section id="report-references">
          <div class="report-chapter-head">
            <h2>参考文献</h2>
          </div>
          <ol class="report-ref-list">
            <li id="ref-1"><span class="ref-num">[1]</span><span class="ref-body">C. Lu, C. Lu, R. T. Lange, J. Foerster, J. Clune, and D. Ha. <em>The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery.</em> <span class="ref-venue">arXiv:2408.06292, 2024.</span></span></li>
            <li id="ref-2"><span class="ref-num">[2]</span><span class="ref-body">Y. Yamada, R. T. Lange, C. Lu, S. Hu, C. Lu, J. Foerster, J. Clune, and D. Ha. <em>The AI Scientist-v2: Workshop-Level Automated Scientific Discovery via Agentic Tree Search.</em> <span class="ref-venue">arXiv:2504.08066, 2025.</span></span></li>
            <li id="ref-3"><span class="ref-num">[3]</span><span class="ref-body">D. A. Boiko, R. MacKnight, B. Kline, and G. Gomes. <em>Autonomous Chemical Research with Large Language Models.</em> <span class="ref-venue">Nature, 2023.</span></span></li>
            <li id="ref-4"><span class="ref-num">[4]</span><span class="ref-body">A. M. Bran, S. Cox, O. Schilter, C. Baldassari, A. D. White, and P. Schwaller. <em>Augmenting Large Language Models with Chemistry Tools.</em> <span class="ref-venue">Nature Machine Intelligence, 2024.</span></span></li>
            <li id="ref-5"><span class="ref-num">[5]</span><span class="ref-body">B. Burger, P. M. Maffettone, V. V. Gusev, C. M. Aitchison, Y. Bai, et al. <em>A Mobile Robotic Chemist.</em> <span class="ref-venue">Nature, 2020.</span></span></li>
            <li id="ref-6"><span class="ref-num">[6]</span><span class="ref-body">B. P. MacLeod, F. G. L. Parlane, T. D. Morrissey, F. H&auml;se, L. M. Roch, K. E. Dettelbach, et al. <em>Self-Driving Laboratory for Accelerated Discovery of Thin-Film Materials.</em> <span class="ref-venue">Science Advances, 2020.</span></span></li>
            <li id="ref-7"><span class="ref-num">[7]</span><span class="ref-body">N. J. Szymanski, B. Rendy, Y. Fei, R. E. Kumar, T. He, et al. <em>An Autonomous Laboratory for the Accelerated Synthesis of Inorganic Materials.</em> <span class="ref-venue">Nature, 2023.</span></span></li>
            <li id="ref-8"><span class="ref-num">[8]</span><span class="ref-body">G. Tom, S. P. Schmid, S. G. Baird, Y. Cao, K. Darvish, et al. <em>Self-Driving Laboratories for Chemistry and Materials Science.</em> <span class="ref-venue">Chemical Reviews, 2024.</span></span></li>
            <li id="ref-9"><span class="ref-num">[9]</span><span class="ref-body">M. R. Behrens, H. C. Fuller, E. R. Swist, J. Wu, M. M. Islam, Z. Long, W. C. Ruder, and R. Steward Jr. <em>Open-source, 3D-printed peristaltic pumps for small volume point-of-care liquid handling.</em> <span class="ref-venue">Scientific Reports, 2020.</span></span></li>
            <li id="ref-10"><span class="ref-num">[10]</span><span class="ref-body">J. M. Laurent, J. D. Janizek, M. Ruzo, M. M. Hinks, M. J. Hammerling, et al. <em>LAB-Bench: Measuring Capabilities of Language Models for Biology Research.</em> <span class="ref-venue">arXiv:2407.10362, 2024.</span></span></li>
            <li id="ref-11"><span class="ref-num">[11]</span><span class="ref-body">Z. Chen, S. Chen, Y. Ning, et al. <em>ScienceAgentBench: Toward Rigorous Assessment of Language Agents for Data-Driven Scientific Discovery.</em> <span class="ref-venue">ICLR, 2025.</span></span></li>
            <li id="ref-12"><span class="ref-num">[12]</span><span class="ref-body">S. James, Z. Ma, D. R. Arrojo, and A. J. Davison. <em>RLBench: The Robot Learning Benchmark and Learning Environment.</em> <span class="ref-venue">IEEE RA-L, 2020.</span></span></li>
            <li id="ref-13"><span class="ref-num">[13]</span><span class="ref-body">B. Liu, Y. Zhu, C. Gao, Y. Feng, Q. Liu, Y. Zhu, and P. Stone. <em>LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning.</em> <span class="ref-venue">NeurIPS, 2023.</span></span></li>
            <li id="ref-14"><span class="ref-num">[14]</span><span class="ref-body">C. Li, R. Zhang, J. Wong, C. Gokmen, S. Srivastava, et al. <em>BEHAVIOR-1K: A Human-Centered, Embodied AI Benchmark with 1,000 Everyday Activities and Realistic Simulation.</em> <span class="ref-venue">CoRL, 2023.</span></span></li>
            <li id="ref-15"><span class="ref-num">[15]</span><span class="ref-body">R. Li, Z. Hu, W. Qu, J. Zhang, Z. Yin, S. Zhang, et al. <em>LabUtopia: High-Fidelity Simulation and Hierarchical Benchmark for Scientific Embodied Agents.</em> <span class="ref-venue">NeurIPS, 2025.</span></span></li>
            <li id="ref-16"><span class="ref-num">[16]</span><span class="ref-body">Z. Lan, Y. Jiang, R. Wang, X. Xie, R. Zhang, Y. Zhu, et al. <em>AutoBio: A Simulation and Benchmark for Robotic Automation in Digital Biology Laboratory.</em> <span class="ref-venue">ICLR, 2026.</span></span></li>
            <li id="ref-17"><span class="ref-num">[17]</span><span class="ref-body">X. Wu, Y. Shi, Y. Yang, Y. Wang, Z. Wan, et al. <em>DexBioLab: Benchmarking Dexterous Manipulation with Dynamic Experimental Phenomena in Realistic Laboratories.</em> <span class="ref-venue">arXiv:2610.13643, 2026.</span></span></li>
            <li id="ref-18"><span class="ref-num">[18]</span><span class="ref-body">K. Wang, Q. Wang, C. Chen, P. Zhang, C. Gui, F. Wang, et al. <em>Embodied First Exam.</em> <span class="ref-venue">arXiv:2611.12177, 2026.</span></span></li>
            <li id="ref-19"><span class="ref-num">[19]</span><span class="ref-body">NVIDIA. <em>Isaac Sim 6.2.</em> <span class="ref-venue">Robotics simulation software, 2026.</span></span></li>
            <li id="ref-20"><span class="ref-num">[20]</span><span class="ref-body">Harbor Framework Team. <em>Harbor: A Framework for Evaluating and Optimizing Agents and Models in Container Environments.</em> <span class="ref-venue">Zenodo (doi:10.5281/zenodo.20953922), 2026.</span></span></li>
          </ol>
        </section>

        <!-- ======================= 引用 ======================= -->
        <section class="report-section" data-report-section id="report-cite">
          <div class="report-chapter-head">
            <h2>引用</h2>
          </div>
          <div class="report-code-block">
            <div class="report-code-head">
              <span>BibTeX</span>
              <button class="report-copy-btn" data-copy-target="reportBibtex" type="button">复制</button>
            </div>
            <pre><code id="reportBibtex">@misc&#123;fu2026measuringprogressembodiedai,
  title         = &#123;Measuring progress in embodied &#123;AI&#125; for autonomous scientific experimentation&#125;,
  author        = &#123;Yuming Fu and Yiming Luo and Lirong Zeng and Feifei Chen and Jiahao Tang and Yixuan Ye and Linjie Li and Yang Bai and Haochen Han and Wenci Xin and Xuehao Tian and Weijia Wu and Alex Jinpeng Wang&#125;,
  year          = &#123;2026&#125;,
  eprint        = &#123;2612.35038&#125;,
  archivePrefix = &#123;arXiv&#125;,
  primaryClass  = &#123;cs.RO&#125;,
  url           = &#123;https://arxiv.org/abs/2612.35038&#125;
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
      scaleLow: '0%',
      scaleMid: '完成率',
      scaleHigh: '100%',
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
      time: {
        unit: ' 分钟',
        ticks: ['0', '30', '60', '90', '120 分'],
        note: '单次试次计费耗时中位数（上限 2 小时 = 120 分钟；不含活跃模型请求之外的渲染耗时）。',
      },
      tokens: {
        unit: 'k',
        ticks: ['0', '65', '130', '195', '260k'],
        note: '单次试次输出 token 中位数（千）。Gemini 4 Neon 仅统计已完成的模型响应。',
      },
      frames: {
        unit: ' 帧',
        ticks: ['0', '120', '240', '360', '480 帧'],
        note: '单次试次请求的视觉图像帧数中位数（涵盖固定视角与自由视角）。',
      },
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
