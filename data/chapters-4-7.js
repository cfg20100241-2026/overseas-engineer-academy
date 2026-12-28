// =========================================================================
// Overseas Engineer Academy — Chapters 4, 5, 6 & 7 Course Data
// Extracted from finalized FLTRP revised manuscripts (GHSP 2.6 GW EPC)
// =========================================================================

window.EXTRA_CHARACTERS = {
  wang_feng: {
    id: "wang_feng",
    name: "Wang Feng",
    cnName: "王峰",
    role: "Deputy Technical Lead (Bidding)",
    cnRole: "投标副技术负责人",
    org: "SinoPower",
    avatar: "assets/images/char-mr-liu.jpg",
    accentColor: "#38bdf8",
    bio: "精通 1P 单轴跟踪支架抗风设计与智能电站控制系统，负责在利雅得评标答辩中提供硬核数据支撑。"
  },
  sheikh_alfaisal: {
    id: "sheikh_alfaisal",
    name: "Sheikh Al-Faisal",
    cnName: "费萨尔主席",
    role: "GHEDC Evaluation Committee Chairman",
    cnRole: "GHEDC 评标委员会主席（沙特）",
    org: "GHEDC (Riyadh)",
    avatar: "assets/images/char-al-rashid.jpg",
    accentColor: "#fbbf24",
    bio: "主持 2.6 GW 投标答辩会，重点评估投标方的战略可信度与 24 个月 COD 履约承诺。"
  },
  dr_alharbi: {
    id: "dr_alharbi",
    name: "Dr. Al-Harbi",
    cnName: "哈尔比博士",
    role: "GHEDC Technical Evaluator",
    cnRole: "GHEDC 技术评审专家（沙特）",
    org: "GHEDC (Riyadh)",
    avatar: "assets/images/char-al-rashid.jpg",
    accentColor: "#f59e0b",
    bio: "以严谨犀利著称，重点质询 83.2% PR、积灰损耗假设、双面增益与 35 m/s 沙尘暴抗风能力。"
  },
  eng_almutairi: {
    id: "eng_almutairi",
    name: "Eng. Al-Mutairi",
    cnName: "穆泰里工程师",
    role: "GHEDC Grid Engineer",
    cnRole: "沙特电网并网专家",
    org: "GHEDC / SEC",
    avatar: "assets/images/char-al-rashid.jpg",
    accentColor: "#fcd34d",
    bio: "把关沙特电网规范 (SEC Grid Code) 合规性、低电压穿越 (LVRT) 与云层波动爬坡率控制。"
  },
  al_otaibi: {
    id: "al_otaibi",
    name: "Mr. Al-Otaibi",
    cnName: "奥泰比法务代表",
    role: "GHEDC Legal / Project Engineer",
    cnRole: "GHEDC 法务与项目代表（沙特）",
    org: "GHEDC (Riyadh)",
    avatar: "assets/images/char-al-rashid.jpg",
    accentColor: "#f59e0b",
    bio: "在 FIDIC 银皮书合同谈判与月度进度例会中严守业主方风控红线，善于推动一揽子折中方案。"
  },
  ms_zhang_legal: {
    id: "ms_zhang_legal",
    name: "Ms. Zhang",
    cnName: "张美琳法务",
    role: "SinoPower Legal Counsel",
    cnRole: "SinoPower 合同法务顾问",
    org: "SinoPower",
    avatar: "assets/images/char-ms-chen.jpg",
    accentColor: "#f472b6",
    bio: "精通 FIDIC 银皮书与不可抗力条款起草，以专业外交辞令“With respect...”巧妙化解僵局。"
  },
  john_smith: {
    id: "john_smith",
    name: "John Smith",
    cnName: "约翰·史密斯",
    role: "Chief Supervision Engineer",
    cnRole: "第三方监理总监（Northstar）",
    org: "Northstar Supervision Services",
    avatar: "assets/images/char-dr-zhang.jpg",
    accentColor: "#34d399",
    bio: "独立第三方监理代表，客观核验现场 48°C 酷热工况、两班倒质量风险与关键里程碑节点。"
  },
  sun_qiang: {
    id: "sun_qiang",
    name: "Sun Qiang",
    cnName: "孙强",
    role: "Site HSE Officer",
    cnRole: "现场 HSE 安全官",
    org: "SinoPower Site Team",
    avatar: "assets/images/char-director-wang.jpg",
    accentColor: "#f59e0b",
    bio: "主持 46°C 沙漠班前安全晨会 (Toolbox Talk)，铁腕执行 PPE 佩戴、100% 安全带系挂与停工权。"
  },
  ahmed_site: {
    id: "ahmed_site",
    name: "Ahmed Al-Farsi",
    cnName: "艾哈迈德",
    role: "Experienced Saudi Site Worker",
    cnRole: "沙特资深现场安装技师",
    org: "Local Subcontractor",
    avatar: "assets/images/char-al-rashid.jpg",
    accentColor: "#fbbf24",
    bio: "经验丰富的沙特本地施工骨干，在晨会上主动提醒上午 10 点后光伏板表面高温烫伤风险。"
  },
  fatima_hse: {
    id: "fatima_hse",
    name: "Fatima Al-Zahrani",
    cnName: "法蒂玛",
    role: "Trilingual Safety Interpreter",
    cnRole: "中英阿三语现场安全翻译",
    org: "SinoPower Site Team",
    avatar: "assets/images/char-ms-chen.jpg",
    accentColor: "#a78bfa",
    bio: "确保 40 名中外施工人员 100% 准确理解高处作业、WBGT 歇工规则与无责停工权。"
  }
};

window.EXTRA_DIALOGUES = {
  ch4_s1: {
    id: "ch4_s1",
    chapter: 4,
    title: "Scene: Bid Defense Presentation in Riyadh",
    cnTitle: "场景：利雅得 2.6 GW 投标技术答辩会",
    location: "GHEDC Evaluation Room, Riyadh · 45 min Pitch + 30 min Q&A",
    banner: "assets/images/scene-ch4-bid-defense.jpg",
    summary: "短名单投标答辩现场！张伟与王峰直面沙特评委团（含适度国际口音）对 83.2% PR、红海积灰、35 m/s 沙尘暴抗风、LVRT 并网穿越及 24 个月 COD 承诺的连环质询。",
    participants: ["sheikh_alfaisal", "dr_alharbi", "eng_almutairi", "zhang_wei", "wang_feng"],
    keyTakeaways: [
      "Answer Formula: 先礼貌致谢 → 亮出实测/同类电站数据 → 给出保守冗余承诺。",
      "Key Terms: performance ratio (PR), soiling loss, ground albedo, LVRT, ramp rate, liquidated damages (LD).",
      "Pro Tip: 评标答辩中分工明确——总负责人把控全局与承诺，副手提供细分硬件与测试参数。"
    ],
    lines: [
      { id: "ch4_s1_01", speaker: "sheikh_alfaisal", step: "答辩开场", text: "Good morning, gentlemen. Thank you for your presentation. We will now proceed to questions. Dr. Al-Harbi, please begin.", cn: "各位早上好，感谢展示。现在进入评委质询环节，请哈尔比博士先提问。" },
      { id: "ch4_s1_02", speaker: "dr_alharbi", step: "PR 与积灰质疑", text: "Mr. Zhang, you claim a performance ratio of 83.2 percent — significantly above our 82 percent minimum. However, your 4.5 percent soiling loss seems low for a desert site 80 kilometers from the Red Sea coast. Can you justify this?", cn: "张先生，你们宣称 83.2% 的 PR 高于最低要求，但距离红海 80 公里的沙漠仅算 4.5% 积灰损耗似乎偏低，有何依据？" },
      { id: "ch4_s1_03", speaker: "zhang_wei", step: "数据回击", text: "Thank you, Dr. Al-Harbi. The 4.5 percent soiling loss is based on operating data from our coastal desert plants in Qatar and the UAE. With robotic dry-cleaning every 14 days, annual soiling stabilizes at 4.2 to 4.8 percent, and our brush design effectively reduces salt aerosol accumulation.", cn: "谢谢博士。4.5% 源自我们在卡塔尔和阿联酋沿海沙漠电站的实测数据：每 14 天干式机器人清扫一次，积灰稳定在 4.2–4.8%，且毛刷干洗有效抑制盐雾结垢。" },
      { id: "ch4_s1_04", speaker: "dr_alharbi", step: "抗风沙质询", text: "What is your assessment of single-axis tracker survivability in sandstorms with wind speed exceeding 35 meters per second?", cn: "在风速超过 35 m/s 的沙尘暴中，你们的 1P 单轴跟踪支架抗风可靠性如何？" },
      { id: "ch4_s1_05", speaker: "wang_feng", step: "三级抗风", text: "Our 1P tracker adopts a three-stage wind protection strategy. It stows horizontally at 18 meters per second, activates mechanical locks at 25 meters per second, and is third-party certified to withstand 45 meters per second gusts — exceeding the site's 50-year wind speed.", cn: "我们的 1P 支架采用三级防风策略：18 m/s 水平避风、25 m/s 机械锁定，经第三方认证可抗 45 m/s 阵风，超过场址 50 年一遇风速。" },
      { id: "ch4_s1_06", speaker: "eng_almutairi", step: "并网穿越", text: "Can your inverters meet strict low-voltage ride-through requirements without tripping during three-phase grid faults?", cn: "你们的逆变器在三相电网故障时能否满足严格的低电压穿越 (LVRT) 不脱网要求？" },
      { id: "ch4_s1_07", speaker: "zhang_wei", step: "并网认证", text: "Yes. The inverters have passed TUV SUD type testing, fully complying with the Saudi Grid Code. Our dynamic reactive current injection ensures stable grid connection during voltage sags, proven across multiple GCC solar plants.", cn: "完全可以。逆变器已通过莱茵/南德型式试验并完全符合沙特电网规范，动态无功注入技术已在多个海合会光伏电站验证。" },
      { id: "ch4_s1_08", speaker: "sheikh_alfaisal", step: "工期终极承诺", text: "Can you guarantee a 24-month commercial operation date for this 2.6 gigawatt project?", cn: "你们能保证这座 2.6 GW 电站 24 个月按期商运 (COD) 吗？" },
      { id: "ch4_s1_09", speaker: "zhang_wei", step: "违约金背书", text: "Your Excellency, this schedule is fully achievable. Drawing on our 22-month delivery on the Al Dhafra project, we will use modular parallel construction and strictly commit to 24-month COD, backed by SAR 2 million weekly liquidated damages.", cn: "主席阁下，完全可以实现。依托我们 22 个月交付阿联酋项目的经验，采用模块化并行施工，郑重承诺 24 个月商运，并以每周 200 万沙特里亚尔延期违约金背书。" },
      { id: "ch4_s1_10", speaker: "sheikh_alfaisal", step: "礼貌收尾", text: "Thank you, gentlemen. We will communicate the evaluation results through official channels.", cn: "谢谢各位，我们将通过正式渠道通知评标结果。" }
    ]
  },

  ch5_s1: {
    id: "ch5_s1",
    chapter: 5,
    title: "Scene: Third-Round Commercial Negotiation in Riyadh",
    cnTitle: "场景：利雅得第三轮 EPC 商务合同谈判",
    location: "GHEDC Headquarters, Riyadh · FIDIC Silver Book Negotiation",
    banner: "assets/images/scene-ch5-negotiation.jpg",
    summary: "中标函 (LoA) 后的硬核条款博弈！围绕 15% vs 8% 违约金上限 (LD Cap) 与 52°C 极端高温/8 级沙尘暴不可抗力，中方以尽调数据为杠杆，巧用“一揽子打包方案”破局。",
    participants: ["mr_al_rashid", "al_otaibi", "mr_liu", "ms_zhang_legal"],
    keyTakeaways: [
      "Diplomatic Softener: 用 'With respect...' 礼貌引出不同意见，绝不在前几轮生硬拒绝。",
      "Package Deal: 把违约金上限 (10%) 与不可抗力范围 (>52°C / 8 级沙尘暴) 捆绑成条件互换方案。",
      "Evidence Wins: 用具体金额（SAR 1.2 billion）与 10 年实测尽调数据（53°C vs 51°C）推动让步。"
    ],
    lines: [
      { id: "ch5_s1_01", speaker: "mr_al_rashid", step: "开场亮底牌", text: "Good morning. Let us proceed with the liquidated damages cap and force majeure. GHEDC's position is an aggregate LD cap of 15 percent of the contract price, reflecting our lenders' requirement.", cn: "早上好，我们来谈违约金上限和不可抗力。基于融资银行要求，业主立场是合同总价 15% 的总上限。" },
      { id: "ch5_s1_02", speaker: "mr_liu", step: "市场先例反击", text: "Yes. SinoPower proposes an 8 percent LD cap, consistent with precedent Middle East solar EPC contracts, where comparable projects range from 5 to 10 percent.", cn: "SinoPower 提议 8% 上限，与中东同类光伏 EPC 合同普遍 5%–10% 的市场先例一致。" },
      { id: "ch5_s1_03", speaker: "ms_zhang_legal", step: "礼貌异议", text: "With respect, the FIDIC Silver Book does not prescribe a fixed LD cap. At 15 percent, our financial exposure reaches SAR 1.2 billion, which is unacceptable on a lump-sum contract.", cn: "恕我直言，FIDIC 银皮书并未强制规定违约金比例。15% 意味着 12 亿里亚尔的风险敞口，在总价合同下董事会无法接受。" },
      { id: "ch5_s1_04", speaker: "al_otaibi", step: "探寻打包空间", text: "I will note your concern for our financial advisors. What is your position on force majeure? There may be room for a package approach.", cn: "我会向财务顾问转达。你们对不可抗力是什么立场？也许我们可以探讨一揽子打包方案。" },
      { id: "ch5_s1_05", speaker: "ms_zhang_legal", step: "极端天气定义", text: "We propose that temperatures exceeding 52 degrees Celsius for two consecutive days, and severe sandstorms of Beaufort Force 8 or above with visibility below 100 meters, be classified as force majeure events.", cn: "我们提议将连续两天超 52°C 高温，以及能见度低于 100 米的 8 级以上强沙尘暴界定为不可抗力。" },
      { id: "ch5_s1_06", speaker: "mr_al_rashid", step: "业主质疑", text: "GHEDC cannot accept force majeure for what is essentially normal Saudi weather.", cn: "GHEDC 不能把沙特的正常天气当成不可抗力。" },
      { id: "ch5_s1_07", speaker: "mr_liu", step: "尽调数据破局", text: "With respect, there is a clear difference between normal and extreme weather. The tender stated a maximum design temperature of 51 degrees, while our due diligence confirmed 53 degrees on multiple days. We only ask that statistically extreme events beyond tender assumptions be recognized.", cn: "恕我直言，正常天气和极端天气有本质区别。招标文件写明最高设计温度 51°C，而我们尽调证实过去十年多次突破 53°C。我们只要求承认超出招标假设的极端事件。" },
      { id: "ch5_s1_08", speaker: "mr_liu", step: "提出一揽子方案", text: "Let me propose a package, subject to board confirmation: a 10 percent aggregate LD cap with sub-caps of 6 percent for delay and 4 percent for performance; extreme heat over 52 degrees in force majeure; and an EOT mechanism for employer-caused grid delays.", cn: "我提议一个需董事会确认的一揽子方案：10% 违约金总上限（延期 6% + 性能 4%），52°C 极端高温纳入不可抗力，外加业主并网延误工期顺延 (EOT) 机制。" },
      { id: "ch5_s1_09", speaker: "mr_al_rashid", step: "授权边界与推进", text: "That figure is below my authorization limit, so I cannot sign off today. However, I am prepared to treat this as the basis for a package solution and seek management approval for 10 to 12 percent. Let us circulate minutes within 24 hours.", cn: "这低于我的审批权限，今天无法拍板。但我愿以此作为一揽子基础向上申请 10%–12% 区间。请 24 小时内传阅会议纪要。" },
      { id: "ch5_s1_10", speaker: "ms_zhang_legal", step: "书面锁定", text: "I will prepare a clean term sheet this afternoon and circulate it before close of business. Thank you all.", cn: "我今天下午就起草清晰的条款清单并在下班前发出。谢谢各位。" }
    ]
  },

  ch6_s1: {
    id: "ch6_s1",
    chapter: 6,
    title: "Scene: Month 8 Progress Review Meeting",
    cnTitle: "场景：第 8 个月工程进度评审例会",
    location: "GHSP Site Office · Contractor, GHEDC & Northstar Supervision",
    banner: "assets/images/scene-solar-park.jpg",
    summary: "合同执行进入高峰期！面对实际进度 43.3% vs 计划 45.0%（滞后 1.7 个百分点）与吉达港拥堵导致的逆变器晚点两周，中方“问题配方案”赢得沙特业主与英籍监理总监认可。",
    participants: ["li_ming", "zhang_wei", "al_otaibi", "john_smith"],
    keyTakeaways: [
      "Golden Rule: Never present a delay without a quantified mitigation plan（汇报延误必带纠偏方案）!",
      "Key Terms: schedule variance, S-curve, critical path, expedited customs clearance, split-shift system, action items.",
      "Multi-Party Alignment: 闭会前用 First / Second / Third 清晰锁定责任人与截止时间。"
    ],
    lines: [
      { id: "ch6_s1_01", speaker: "li_ming", step: "例会开场", text: "Good morning, everyone. Thank you for joining the Month 8 progress review meeting. Zhang Wei will begin with the progress summary.", cn: "大家早上好，感谢参加第 8 个月进度评审会，先请张伟汇报总体进度。" },
      { id: "ch6_s1_02", speaker: "zhang_wei", step: "S 曲线汇报", text: "Good morning, gentlemen. The project achieved 43.3 percent overall physical progress against the baseline target of 45.0 percent — a schedule variance of minus 1.7 percentage points. Civil works reached 65 percent, mechanical 40 percent, and electrical 25 percent.", cn: "各位早上好。本月整体实际进度 43.3%，对比基准计划 45.0%，偏差 -1.7 个百分点。土建 65%、机械 40%、电气 25%。" },
      { id: "ch6_s1_03", speaker: "al_otaibi", step: "追问根因", text: "Thank you for the presentation. What is the main driver behind this minus 1.7 percentage-point variance?", cn: "感谢汇报。造成这 -1.7 个百分点偏差的主要原因是什么？" },
      { id: "ch6_s1_04", speaker: "li_ming", step: "坦诚定因", text: "Two factors, Khalid. First, central inverter deliveries are delayed by two weeks due to Jeddah port congestion, affecting the critical path. Second, extreme 48-degree heat lowered DC cable-pulling productivity.", cn: "两个因素：一是吉达港拥堵导致集中式逆变器晚到两周，影响关键路径；二是 48°C 酷热降低了直流电缆敷设效率。" },
      { id: "ch6_s1_05", speaker: "john_smith", step: "监理核验风险", text: "I can confirm the heat conditions — we recorded 48 degrees on 12 days in August. If the inverters miss September 12, Milestone M-07 for Zone A energization will slip to January 2028.", cn: "我证实高温情况——8 月有 12 天达 48°C。若逆变器 9 月 12 日前不到货，A 区倒送电里程碑 M-07 将滑至明年 1 月。" },
      { id: "ch6_s1_06", speaker: "zhang_wei", step: "四项赶工方案", text: "We have activated a four-point mitigation plan: first, a dedicated customs broker cutting clearance from 10 days to 3 days; second, heavy-haulage convoy cutting inland transit to 48 hours; third, standby commissioning crew; and fourth, 40 extra electrical technicians on split shifts to compress installation from 21 to 14 days.", cn: "我们已启动四项纠偏措施：专职清关将 10 天压至 3 天；重型车队陆运缩至 48 小时；调试队原地待命；增派 40 名电工分早晚班将安装期从 21 天压至 14 天。" },
      { id: "ch6_s1_07", speaker: "john_smith", step: "质量把关", text: "That is an aggressive compression. Any quality or safety concerns with night-shift termination?", cn: "这种压缩节奏很激进，夜班接线会有质量或安全隐患吗？" },
      { id: "ch6_s1_08", speaker: "li_ming", step: "质安保障", text: "We have modeled it carefully: day shift handles mechanical mounting and night shift handles electrical termination with full floodlighting and HSE supervision. We will submit the revised plan to Northstar by Friday.", cn: "我们已周密排班：白班机械安装、夜班配充足照明与安全监护做电气接线。本周五前将修订计划提交贵司监理审核。" },
      { id: "ch6_s1_09", speaker: "al_otaibi", step: "锁定行动项", text: "Agreed. SinoPower will submit the customs broker's credentials within 24 hours, GHEDC will issue a customs support letter within 48 hours, and Northstar will witness the night-shift work. Let us reconvene in two weeks.", cn: "同意！SinoPower 24 小时内交清关代理资质，GHEDC 48 小时内出海关支持函，监理旁站夜班施工。两周后复会。" },
      { id: "ch6_s1_10", speaker: "li_ming", step: "闭会承诺", text: "We accept all action items. Meeting adjourned, and minutes will be circulated within 24 hours.", cn: "全部接受！散会，会议纪要 24 小时内传阅。" }
    ]
  },

  ch7_s1: {
    id: "ch7_s1",
    chapter: 7,
    title: "Scene: Daily Toolbox Talk — 46°C Desert Safety Briefing",
    cnTitle: "场景：46°C 沙漠班前安全晨会 (Toolbox Talk)",
    location: "GHSP Zone 4 Module Area · 15-Min Bilingual Pre-Shift Briefing",
    banner: "assets/images/scene-ch7-site-safety.jpg",
    summary: "8 月中旬 46°C 酷热清晨，40 名中沙工人在 3.5 米高处安装组件。HSE 安全官孙强配三语翻译法蒂玛主持 15 分钟晨会：点名查 PPE、100% 安全带系挂、WBGT 超 32°C 停工与无责停工权！",
    participants: ["sun_qiang", "ahmed_site", "fatima_hse", "mr_liu"],
    keyTakeaways: [
      "15-Minute Rule: 班前晨会短促有力，涵盖点名查 PPE → 当日风险 → 防护红线 → 应急集合点 → 签字确认。",
      "Stop-Work Authority: 所有中外工人发现隐患均有权立即停工且不受任何处罚！",
      "Key Terms: PPE verification, 100% harness tie-off, WBGT heat index, two-person lifting, assembly point."
    ],
    lines: [
      { id: "ch7_s1_01", speaker: "sun_qiang", step: "点名查 PPE", text: "Good morning. Let's start today's toolbox talk. It will reach 46 degrees Celsius today. First, attendance and PPE verification. Ahmed Al-Farsi?", cn: "早上好，开始今天的班前安全晨会！今天最高 46°C。先点名查个人防护装备：艾哈迈德？" },
      { id: "ch7_s1_02", speaker: "ahmed_site", step: "合规应答", text: "Here! Hard hat, safety boots, high-visibility vest, safety glasses, and neck shade all ready.", cn: "到！安全帽、劳保鞋、反光背心、护目镜和防晒护颈全部齐全。" },
      { id: "ch7_s1_03", speaker: "sun_qiang", step: "高处作业红线", text: "Good. Today's work covers Zone 4 at a height of 3.5 meters. All workers must maintain 100 percent harness tie-off while working at height, with zero exceptions.", cn: "很好。今天在 4 区 3.5 米高处作业，全体人员必须 100% 系挂安全带，没有任何例外。" },
      { id: "ch7_s1_04", speaker: "fatima_hse", step: "双语确认", text: "I have confirmed in Arabic with all local crews: full harness tie-off is mandatory, and no one may work without heat-reflective neck protection.", cn: "我已用阿语向全体当地班组确认：高处作业必须全程系安全带，缺防晒护颈严禁上岗。" },
      { id: "ch7_s1_05", speaker: "sun_qiang", step: "WBGT 防暑停工", text: "Current WBGT is 30 degrees. Follow 45-minute work and 15-minute shaded-rest cycles as WBGT approaches 32. Stop all outdoor work immediately above 32 degrees.", cn: "当前湿球黑球温度 30°C，接近 32°C 时执行干 45 分钟歇 15 分钟；超过 32°C 立即停止一切户外作业！" },
      { id: "ch7_s1_06", speaker: "ahmed_site", step: "一线隐患反馈", text: "Hot solar module surfaces can burn hands even through regular gloves after 10 a.m.", cn: "上午 10 点以后光伏板表面滚烫，普通手套也会烫伤手。" },
      { id: "ch7_s1_07", speaker: "sun_qiang", step: "即时应对", text: "Great point, Ahmed. Everyone wears double-layer thermal gloves after 10 a.m. And any module over 20 kilograms requires two-person lifting — never lift heavy panels alone.", cn: "提醒得好，艾哈迈德！上午 10 点后全员换双层隔热手套；超 20 公斤组件必须两人抬运，严禁单人硬扛。" },
      { id: "ch7_s1_08", speaker: "mr_liu", step: "救援装备就绪", text: "Rescue kits have been inspected and are valid. The emergency assembly point is 50 meters north of the gate, and first aid is on radio channel 3.", cn: "高空救援包已检验合格。应急集合点在大门北侧 50 米，急救员在 3 号对讲频道待命。" },
      { id: "ch7_s1_09", speaker: "sun_qiang", step: "无责停工权", text: "Remember: every worker has the right and obligation to stop unsafe work without penalty. Sign the sheet only if you understand all rules. Work safely and hydrate frequently!", cn: "记住：每位工人都有权有责叫停不安全作业且不受责罚。确认听懂再签字，注意多喝水、平安施工！" },
      { id: "ch7_s1_10", speaker: "ahmed_site", step: "全员响应", text: "Understood! Thank you — Shukran!", cn: "明白！谢谢（阿语致谢）！" }
    ]
  }
};

window.EXTRA_CHAPTERS = {
  chapter4: {
    procedures: [
      { step: "01", title: "RFP Analysis & Clarification", cn: "招标文件研读与澄清函", time: "Days 1–10", desc: "逐卷排查商务/技术矛盾条款，在截标前 15–20 天提交正式 RFP 澄清函。", doc: "RFP Clarification Request Letter" },
      { step: "02", title: "5-Day Site Reconnaissance", cn: "5 天沙漠现场踏勘", time: "Days 11–15", desc: "采集 GHI/DNI 光照、温风沙尘、岩土勘测与并网接入条件。", doc: "Site Investigation Report" },
      { step: "03", title: "Technical Design Optimization", cn: "技术方案与 PR 优化", time: "Days 16–28", desc: "采用 540 Wp 双面组件 + 1P 跟踪支架，PVsyst 仿真 PR 达 83.2%（超越 82% 门槛）。", doc: "Technical Proposal Vol. I" },
      { step: "04", title: "Commercial BoQ & Pricing", cn: "工程量清单与报价", time: "Days 25–35", desc: "按工作包编制 BoQ，评估美元/里亚尔汇率与 IKTVA 本地化成本。", doc: "Commercial Proposal & BoQ" },
      { step: "05", title: "Technical Deviation Schedule", cn: "技术偏离表编制", time: "Days 32–40", desc: "逐条比对 RFP，区分重大偏离与替代优化项，隐瞒偏离可能导致废标。", doc: "Technical Deviation Schedule" },
      { step: "06", title: "3-Tier QC & Sealed Submission", cn: "三级校核与密封递标", time: "Days 41–45", desc: "自查→技术复核→管理层签批，按页边距字体规范密封，严守截标时间。", doc: "Sealed Bid Package & Bid Bond" }
    ],
    proposalHighlights: [
      { id: "p1", tag: "Capacity & Yield", title: "3,190 MWp DC / 2,600 MWac · 5,759 GWh/yr", content: "Year-1 PR reaches 83.2% (exceeding 82.0% RFP minimum by +1.2pp), supplying ~500,000 households and avoiding 4.8M tonnes CO2/yr.", insight: "技术标用表格直观展示“投标值 vs RFP 要求 → Exceeds / Compliant”，一眼赢得评委高分。" },
      { id: "p2", tag: "Desert O&M", title: "Robotic Dry Cleaning & 45 m/s Tracker", content: "Autonomous night-time dry-cleaning cuts water use by 85%; 1P tracker cuts O&M cost by 30% and survives 45 m/s desert wind gusts.", insight: "把工程优势全部转化为量化指标（85% 节水、30% 降运维费、45 m/s 抗风）。" },
      { id: "p3", tag: "Local Content", title: "42% Local Content (Exceeds 35% Minimum)", content: "Targets 42% Saudi local content via local steel, joint module testing, and 40% Saudi workforce, backed by 3 local partner LOIs.", insight: "精准呼应沙特 2030 愿景与 IKTVA 政策，是中东评标的关键加分项。" },
      { id: "p4", tag: "Guarantees & LD", title: "Performance Guarantees & Liquidated Damages", content: "Guaranteed PR ≥ 82.5% (0.5% LD), Output ≥ 5,700 GWh (0.8% LD), COD Month 24 (SAR 2M/week delay LD).", insight: "承诺背后配清晰的违约金条款 (LD)，极大增强评标委员会的信任感。" }
    ],
    quiz: [
      { q: "在国际 EPC 招投标中，如果发现自己方案与招标文件 (RFP) 某条规格有差异，正确做法是？", options: ["先隐瞒不写，等中标后再悄悄改", "在《技术偏离表 (Technical Deviation Schedule)》中如实列明条款号、替代方案与合理依据", "直接放弃投标"], answer: 1, explain: "隐瞒偏离可能导致直接废标；透明说明并提供更优替代依据反而能增强专业竞争力！" },
      { q: "评标答辩会上，面对沙特评委对 83.2% PR 和积灰损耗的质疑，最有力度的回应方式是？", options: ["强调“我们公司规模很大，绝对没问题”", "引用卡塔尔/阿联酋同类沙漠电站实测数据 + 14 天机器人干洗机制作为保守依据", "当场把 PR 改成 80%"], answer: 1, explain: "答辩核心策略：致谢 → 同类项目实测数据 → 保守冗余假设。" },
      { q: "投标截止时间 (Tender Deadline) 晚交了 5 分钟，通常会导致什么后果？", options: ["评委一般会通融接收", "直接被拒收或作废标处理 (Bid Rejection)", "只扣 1 分"], answer: 1, explain: "国际招投标对截标时间零容忍，必须留足三级审核与密封递送缓冲时间！" }
    ],
    vocab: [
      { id: "v4_01", en: "Request for Proposal (RFP)", cn: "招标文件 / 征求建议书", note: "业主发出的包含技术要求、商务合同与评标规则的整套标书" },
      { id: "v4_02", en: "Bill of Quantities (BoQ)", cn: "工程量清单", note: "按专业分包列明设备、材料与施工数量的报价核心依据" },
      { id: "v4_03", en: "Bid Bond", cn: "投标保函", note: "银行出具的担保文件，防止投标人中标后反悔撤标" },
      { id: "v4_04", en: "Technical Deviation", cn: "技术偏离", note: "投标方案与招标技术规范之间的差异项，需在偏离表中明确声明" },
      { id: "v4_05", en: "Liquidated Damages (LD)", cn: "违约金 / 误期损害赔偿", note: "未能按期完工或未达性能保证时按约定比例赔付业主的金额" },
      { id: "v4_06", en: "Bid Defense", cn: "投标答辩", note: "入围短名单后向业主评标委员会现场陈述并接受质询的关键环节" }
    ],
    writingTask: {
      title: "✍️ 书面练习：起草《RFP 技术澄清函》核心条款",
      promptEn: "Draft a concise RFP Clarification Request to GHEDC asking about soiling loss assumptions and 1P tracker wind certification. Replace the bracketed placeholders with clear, formal engineering English.",
      promptCn: "向沙特业主 GHEDC 提交一封正式的招标文件澄清函，确认沙漠积灰假设与 1P 支架抗风认证要求。",
      facts: [
        "Reference: Tender No. GHEDC-NREP-2024-SOL-026 (2.6 GW Solar PV)",
        "Query 1: Confirm whether robotic dry-cleaning operating data from Qatar/UAE satisfies Section 4.3 soiling justification",
        "Query 2: Confirm whether third-party 45 m/s wind certification meets the 50-year site gust criterion",
        "Tone: Formal, polite, requesting written response 10 days before tender deadline"
      ],
      starter: "Dear Tender Committee,\n\nWith reference to [填写招标编号], SinoPower respectfully requests clarification on two technical items:\n1. Regarding Section 4.3, please confirm whether [填写积灰损耗与机器人干洗实测数据说明].\n2. Regarding tracker survivability, please confirm that [填写45 m/s第三方抗风认证标准].\n\nWe would appreciate your written response [填写期望回复时间].\n\nYours faithfully,\nBid Team, SinoPower",
      keywords: ["clarification", "soiling", "45 m/s", "confirm", "response"],
      modelAnswer: "Dear Tender Committee,\n\nWith reference to Tender No. GHEDC-NREP-2024-SOL-026, SinoPower respectfully requests clarification on two technical items:\n1. Regarding Section 4.3, please confirm whether operating data from our coastal desert plants in Qatar and the UAE using 14-day robotic dry-cleaning is acceptable to justify our 4.5% soiling loss assumption.\n2. Regarding single-axis tracker survivability, please confirm that third-party wind-tunnel certification up to 45 m/s gusts satisfies the site's 50-year wind speed requirement.\n\nWe would appreciate your written response at least 10 days prior to the tender submission deadline.\n\nYours faithfully,\nBid Team, SinoPower"
    }
  },

  chapter5: {
    procedures: [
      { step: "01", title: "Contract Review & Due Diligence", cn: "合同审阅与现场尽调", time: "Weeks 1–3", desc: "法务逐条排查 FIDIC 银皮书高风险条款，工程团队赴现场钻孔测温采集客观谈判筹码。", doc: "Due Diligence Report (DD-GH-2026-001)" },
      { step: "02", title: "Commercial Terms Negotiation", cn: "商务与付款里程碑谈判", time: "Weeks 4–7", desc: "敲定总价、10% 预付款、MC/PAC/FAC 付款节点、违约金上限与履约保函。", doc: "Commercial Terms Summary Sheet" },
      { step: "03", title: "Technical Annex Workshop", cn: "技术附件与性能测试谈判", time: "Weeks 6–9", desc: "锁定 PR ≥ 83.2%、可用率 ≥ 98.5%、衰减率 ≤ 0.45% 及验收测试规程。", doc: "Finalized Technical Annexes" },
      { step: "04", title: "Risk Allocation & Signing", cn: "风险分配与正式签约", time: "Weeks 10–12", desc: "敲定不可抗力范围、法律变更条款与责任总上限，阿英双语定稿正式签约。", doc: "Executed EPC Contract & Term Sheet" }
    ],
    ddFindings: [
      { id: "d1", tag: "Meteorological", title: "Days > 45°C: 42 days/yr (+50% vs. Tender)", content: "10-year data shows mean temp 31.2°C (+1.4°C) and multiple days >53°C (vs. 51°C tender max design temp).", insight: "直接支撑两项谈判诉求：① 重校 PR 基准；② 将连续 2 天 >52°C 极端高温纳入不可抗力！" },
      { id: "d2", tag: "Geotechnical", title: "Northern Zone Bearing Capacity: -25% to -50%", content: "18% of site shows 100–150 kPa vs. 200 kPa tender assumption, requiring deep compaction or piled foundations.", insight: "援引 FIDIC 银皮书 Clause 4.12（不可预见地质条件）争取调价机制。" },
      { id: "d3", tag: "Grid Interface", title: "Substation Augmentation Not Clearly Scoped", content: "Nearest substation needs 2×600 MVA transformers + 4 bays; employer delay exposes contractor to 3–5 months slippage.", insight: "争取在专用条款加入“业主原因并网延误工期顺延 (EOT)”保护条款。" }
    ],
    quiz: [
      { q: "中标函 (Letter of Award, LoA) 发出后，是否意味着 EPC 正式合同已经生效？", options: ["是的，收到 LoA 就不用再谈判了", "不是！LoA 通常注明 'subject to contract'，需在随后数月敲定正式合同文本、风险分配与保函", "只代表中了 50%"], answer: 1, explain: "LoA 确认中标资格但本身不是正式 EPC 合同，随后 3 个月的条款谈判决定未来 25 年的风险敞口。" },
      { q: "谈判中对方提出 15% 违约金上限，最专业的外交式反驳开场语是？", options: ["“No way! That's completely unfair!”", "“With respect, our review of comparable Middle East solar EPC contracts shows caps ranging from 5% to 10%...”", "直接沉默离场"], answer: 1, explain: "国际商务谈判常用 'With respect...' 柔化分歧，并用行业先例与量化敞口（SAR 1.2B）理性推动一揽子打包交换。" },
      { q: "FIDIC 银皮书 (Silver Book) 相比黄皮书最核心的风险特点是？", options: ["由业主承担大部分设计与地质风险", "采用固定总价交钥匙 (LSTK)，将大部分设计、地质与工期风险转移给承包商", "只适用于小规模国内装修"], answer: 1, explain: "银皮书风险高度集中于承包商，因此尽职调查报告和专用条款里的不可抗力/EOT 保护生死攸关！" }
    ],
    vocab: [
      { id: "v5_01", en: "FIDIC Silver Book", cn: "FIDIC 银皮书（EPC 交钥匙合同）", note: "国际大型固定总价 EPC 项目最常用的标准合同范本" },
      { id: "v5_02", en: "Force Majeure", cn: "不可抗力", note: "超出合理控制范围的极端天气、战争或法律变更等免责条款" },
      { id: "v5_03", en: "Extension of Time (EOT)", cn: "工期顺延", note: "因业主原因或不可抗力导致延误时，承包商申请免赔延期的核心权利" },
      { id: "v5_04", en: "Performance Bond", cn: "履约保函", note: "通常为合同总价 10% 的银行担保，PAC 验收后常争取降至 5%" },
      { id: "v5_05", en: "Bearing Capacity", cn: "地基承载力", note: "岩土钻孔测得的土地承重指标 (kPa)，直接决定是否需要打桩加固" },
      { id: "v5_06", en: "Term Sheet", cn: "条款清单", note: "每轮谈判后快速记录临时共识与待定事项的书面纪要文件" }
    ],
    writingTask: {
      title: "✍️ 书面练习：起草《一揽子谈判条款备忘录 (Term Sheet)》",
      promptEn: "Draft a concise Term Sheet summary after Round 3 commercial negotiations on the LD cap, extreme-heat force majeure, and grid-delay EOT.",
      promptCn: "将第三轮商务谈判达成的“一揽子打包方案”整理为清晰的英文条款清单，发给业主与法务团队留痕确认。",
      facts: [
        "Aggregate LD Cap: 10% of contract price (6% delay sub-cap + 4% performance sub-cap), subject to board approval",
        "Force Majeure: Temperatures > 52°C for two consecutive days, or Beaufort Force 8 sandstorms (visibility < 100 m)",
        "Grid Delay Protection: Extension of Time (EOT) mechanism for employer-caused substation/grid connection delays",
        "Next Step: Minutes and clean term sheet circulated within 24 hours"
      ],
      starter: "Subject: Term Sheet Summary — Round 3 Commercial Negotiation\n\nFollowing today's constructive discussion, SinoPower summarizes the proposed package deal (subject to board approval):\n1. Liquidated Damages Cap: [填写总上限及延期/性能分项上限].\n2. Force Majeure: [填写52°C极端高温与8级沙尘暴界定条件].\n3. Grid Interface: [填写业主原因并网延误的EOT工期顺延机制].\n\nPlease confirm [填写24小时内确认与推进下一步].",
      keywords: ["10%", "52", "Force Majeure", "EOT", "24 hours"],
      modelAnswer: "Subject: Term Sheet Summary — Round 3 Commercial Negotiation\n\nFollowing today's constructive discussion, SinoPower summarizes the proposed package solution (subject to respective board approvals):\n1. Liquidated Damages Cap: An aggregate LD cap of 10% of the contract price, comprising sub-caps of 6% for delay and 4% for performance.\n2. Force Majeure: Ambient temperatures exceeding 52°C for two consecutive days, or severe sandstorms of Beaufort Force 8 or above with visibility below 100 meters, shall qualify as Force Majeure events.\n3. Grid Interface: An Extension of Time (EOT) mechanism shall apply to employer-caused grid or substation connection delays.\n\nPlease review and share any comments within 24 hours so both teams may proceed to management sign-off."
    }
  },

  chapter6: {
    procedures: [
      { step: "01", title: "Mobilization & Setup", cn: "项目动员与营地建制", time: "Months 1–2", desc: "搭建项目部与营地、办理 Iqama 居留卡、本地银行开户与施工许可。", doc: "Project Mobilization Report" },
      { step: "02", title: "Design Approval (DBD)", cn: "设计基准与图纸审批", time: "Months 1–6", desc: "提交设计基准文件 (DBD) 与施工图，经监理与业主三级签批。", doc: "DBD & Design Change Request (DCR)" },
      { step: "03", title: "Procurement & FAT/SAT", cn: "全球采购、出厂与到场检验", time: "Months 2–14", desc: "跟踪光伏组件、逆变器与变压器制造、FAT 验收、海运清关与到场验收。", doc: "POs, FAT & SAT Reports" },
      { step: "04", title: "Subcontractor Mobilization", cn: "本地分包商招标与进场", time: "Months 3–8", desc: "统筹沙特本地土建、电气分包商，落地 ITP 质检与 PTW 作业许可。", doc: "Subcontract Agreements & ITPs" },
      { step: "05", title: "S-Curve & Monthly Report", cn: "S 曲线跟踪与月度进度报告", time: "Monthly", desc: "对比计划与实际物理进度，生成 S 曲线与里程碑预警。", doc: "Monthly Progress Report (MPR)" },
      { step: "06", title: "Change Orders & IPC Payment", cn: "变更令与期中付款申请", time: "Ongoing", desc: "规范管理工程变更 (VO/CO) 与月度期中付款证书 (IPC) 现金流。", doc: "Change Order & IPC" }
    ],
    mprHighlights: [
      { id: "m1", tag: "Progress & S-Curve", title: "43.3% Actual vs. 45.0% Planned (-1.7pp)", content: "Civil 65% (3,700 piles done), Mechanical 40% (320 MW trackers), Electrical 25% (180 MW modules installed); 2,400 total manpower.", insight: "月报的核心原则：任何进度数字必须与 Baseline 基准对比，单独报“完成了 43%”毫无意义！" },
      { id: "m2", tag: "Critical Risk", title: "2-Week Inverter Delay at Jeddah Port (PO-INV-03)", content: "Threatens Milestone M-07 (Zone A Energization). Mitigation: dedicated customs broker (10d→3d) + 48h heavy haulage + 40 extra technicians.", insight: "永远做到“问题配方案 (Pair problems with solutions)”——报延误的同时给出量化赶工措施。" },
      { id: "m3", tag: "HSE Excellence", title: "245 Consecutive LTI-Free Days · 0 LTIs", content: "186 quality inspections passed; 156 safety training hours; 8 near-miss reports logged proactively.", insight: "高频率的“未遂事件上报 (Near-miss reports)”在国际工程中是正面安全文化的体现！" }
    ],
    quiz: [
      { q: "在月度进度例会 (MPR Meeting) 上，发现关键设备在吉达港延误两周，项目经理最专业的汇报方式是？", options: ["先瞒着不说，等下个月货到了再说", "如实报告对关键路径里程碑 M-07 的影响，同时立刻提出清关提速、专车陆运与两班倒 4 项量化纠偏措施", "全部推卸给海关，要求业主自己解决"], answer: 1, explain: "国际 EPC 执行铁律：透明预警 + 量化纠偏方案 + 明确请求业主支持的具体动作（如 48 小时内出具海关支持函）。" },
      { q: "为什么月度进度报告 (MPR) 如此重要？", options: ["只是走个行政形式", "它既是项目进度的正式档案，也是申请期中付款证书 (IPC) 与提出业主协同事项的核心依据", "只给中方内部看"], answer: 1, explain: "MPR 直接挂钩工程回款与合同留痕，高管往往最先只读第 1 节 Executive Summary！" }
    ],
    vocab: [
      { id: "v6_01", en: "Monthly Progress Report (MPR)", cn: "月度进度报告", note: "合同执行阶段最重要、挂钩工程付款与风险预警的周期性正式文件" },
      { id: "v6_02", en: "S-Curve", cn: "S 曲线（累计进度曲线）", note: "直观对比计划累计进度与实际完成进度的核心项目管理图表" },
      { id: "v6_03", en: "Schedule Variance", cn: "进度偏差", note: "实际进度减去基准计划进度的差值（如 -1.7 个百分点）" },
      { id: "v6_04", en: "Customs Clearance", cn: "海关清关", note: "跨境工程设备在目的港（如吉达港）办理税费与放行的关键环节" },
      { id: "v6_05", en: "Change Order (CO / VO)", cn: "工程变更令", note: "对合同范围、价格或工期进行正式书面调整的法律文件" },
      { id: "v6_06", en: "Interim Payment Certificate (IPC)", cn: "期中付款证书", note: "监理与业主签发的阶段性进度款结算凭证" }
    ],
    writingTask: {
      title: "✍️ 书面练习：撰写《月度进度偏差与纠偏说明邮件》",
      promptEn: "Write a formal Monthly Progress Report (MPR-08) update email to GHEDC & Northstar Supervision explaining the -1.7pp schedule variance and your 4-point mitigation plan.",
      promptCn: "向业主 GHEDC 与英籍监理总监发出第 8 月进度说明邮件，做到“数据对比基准 + 延误配量化赶工方案”。",
      facts: [
        "Overall Progress: 43.3% actual vs. 45.0% baseline (-1.7pp variance)",
        "Root Cause: 2-week central inverter delay at Jeddah Port + 48°C heat slowing DC cabling",
        "Mitigation Plan: Dedicated customs broker (10d→3d), 48h heavy-haulage convoy, 40 extra technicians on split shifts",
        "Action Requested: GHEDC customs support letter within 48 hours"
      ],
      starter: "Subject: Month 8 Progress Update & Inverter Recovery Plan\n\nDear Khalid and John,\n\nIn Month 8, overall physical progress reached [填写实际与基准对比及偏差]. The variance is primarily caused by [填写吉达港逆变器延误与高温原因].\n\nTo protect Milestone M-07, we have activated a recovery plan: [填写清关提速、陆运与40名增援电工两班倒措施].\n\nWe kindly request GHEDC to [填写48小时内出具海关支持函请求].\n\nBest regards,\nLi Ming, Project Manager",
      keywords: ["43.3%", "45.0%", "Jeddah", "customs", "48 hours"],
      modelAnswer: "Subject: Month 8 Progress Update & Inverter Recovery Plan\n\nDear Khalid and John,\n\nIn Month 8, overall physical progress reached 43.3% against the 45.0% baseline (a schedule variance of -1.7 percentage points). This variance is primarily driven by a two-week central inverter delay at Jeddah Port and 48°C desert heat affecting DC cable-pulling productivity.\n\nTo protect Milestone M-07, we have activated an immediate recovery plan: engaging a dedicated customs broker to cut clearance from 10 to 3 days, deploying a 48-hour heavy-haulage convoy, and adding 40 electrical technicians on split shifts.\n\nWe kindly request GHEDC to issue the customs support letter within 48 hours to expedite port release.\n\nBest regards,\nLi Ming, Project Manager"
    }
  },

  chapter7: {
    procedures: [
      { step: "01", title: "Daily Work Plan & PTW", cn: "日施工计划与作业许可", time: "Pre-Sunrise", desc: "分解 WBS 到日任务，为动火、高处、受限空间等高危作业签发 Permit-to-Work。", doc: "Daily Work Plan & Work Permits" },
      { step: "02", title: "24/7 Site Safety Control", cn: "全天候 HSE 安全管控", time: "24/7", desc: "入场安全培训、门禁查 PPE、班前 15 分钟双语晨会、WBGT 测温与随时停工权。", doc: "HSE Inspection Report & Toolbox Sheet" },
      { step: "03", title: "3-Tier Quality Control", cn: "三级质检与 NCR 闭环", time: "Daily", desc: "班组自检→互检→QC 专检；检测混凝土强度、接地电阻、绝缘与螺栓扭矩。", doc: "Quality Inspection & NCR Log" },
      { step: "04", title: "Daily Quantities & Dispatch", cn: "实物工程量日统计与调度", time: "Daily", desc: "按米/块/座统计当日进度，动态调配吊车与施工班组避免窝工。", doc: "Daily Progress Report" },
      { step: "05", title: "WPS Payroll & Cultural Unity", cn: "合规薪资与跨文化融合", time: "Ongoing", desc: "人脸/生物考勤、沙特工资保护系统 (WPS)、斋月共进开斋饭 (Iftar) 与双语安全竞赛。", doc: "Attendance & Grievance Records" },
      { step: "06", title: "Desert Environmental Control", cn: "沙漠扬尘与零废水管控", time: "Daily", desc: "定时洒水降尘、危废分类、营地污水 100% 处理回用与边界噪音监测。", doc: "Environmental Monitoring Report" }
    ],
    hseHighlights: [
      { id: "h1", tag: "High-Severity NCR", title: "NC-HSE-2024-089 · 11 kV Cable Sheath Scuffed", content: "Energized 11 kV cable in Zone 2 trench had damaged outer sheath. Immediate Action: de-energize, isolate, replace 15 m section.", insight: "高风险电气隐患必须“立即断电隔离 (De-energize & Isolate)”，零容忍！" },
      { id: "h2", tag: "Medium-Severity NCR", title: "NC-HSE-2024-091 · Missing O2/LEL Gas Test", content: "Worker entered Inverter Station B vault without oxygen/flammable gas readings on permit. Action: withdraw worker immediately & re-train issuer.", insight: "受限空间作业未测氧气与可燃气体浓度，必须立刻撤人并重办许可！" },
      { id: "h3", tag: "Positive Observation", title: "WBGT > 32°C Work Suspension · 243 LTI-Free Days", content: "Outdoor work automatically suspended above WBGT 32°C; 100% Zone 4 PPE + heat-reflective neck shades verified.", insight: "正式 HSE 周报采用“结论先行”结构，既报隐患与整改闭环，也表扬优秀安全实践！" }
    ],
    quiz: [
      { q: "在 46°C 沙特沙漠现场，当湿球黑球温度 (WBGT) 超过 32°C 时，按照项目 HSE 规定应该怎么做？", options: ["喝口水继续咬牙赶工", "立即停止一切户外露天作业 (Stop all outdoor work immediately)", "只让新工人休息"], answer: 1, explain: "WBGT 接近 32°C 执行干 45 分钟歇 15 分钟，超过 32°C 必须立刻停止户外作业，严防致命热射病！" },
      { q: "现场普通工人如果发现同事在高处没系安全带或存在电击隐患，是否有权喊停作业？", options: ["没有，只有项目经理能喊停", "有！所有中外人员都拥有无责停工权 (Stop-Work Authority)，喊停安全隐患绝不受处罚", "只能下班后写邮件"], answer: 1, explain: "Stop-Work Authority（无责停工权）是国际 EPC 工地最核心的生命红线制度！" },
      { q: "在受限空间 (Confined Space) 电缆沟作业前，作业许可证上绝不能缺少哪项检测？", options: ["空气中的氧气 (O2) 与可燃气体 (LEL) 浓度检测", "天气预报", "午餐菜单"], answer: 0, explain: "受限空间极易缺氧或积聚有毒可燃气体，未测 O2/LEL 严禁进入！" }
    ],
    vocab: [
      { id: "v7_01", en: "Toolbox Talk", cn: "班前安全晨会", note: "每天开工前 15 分钟在作业面召开的双语安全交底短会" },
      { id: "v7_02", en: "Personal Protective Equipment (PPE)", cn: "个人防护装备", note: "安全帽、劳保鞋、反光背心、护目镜、隔热手套与防晒护颈的统称" },
      { id: "v7_03", en: "Non-Conformance Report (NCR)", cn: "不符合项报告", note: "记录现场安全或质量违规并追踪整改闭环的核心正式表单" },
      { id: "v7_04", en: "Stop-Work Authority", cn: "无责停工权", note: "赋予任何人员发现重大安全隐患时立即叫停作业而不受责罚的权利" },
      { id: "v7_05", en: "Work at Height", cn: "高处作业", note: "在 2 米及以上高度施工，必须 100% 系挂安全带 (harness tie-off)" },
      { id: "v7_06", en: "Confined Space", cn: "受限空间", note: "进出口受限、通风不良的地下井/电缆沟，入内前必测氧气与气体" }
    ],
    writingTask: {
      title: "✍️ 书面练习：起草《HSE 隐患不符合项整改单 (NCR)》",
      promptEn: "Complete a clear, action-oriented HSE Non-Conformance Report (NCR) for the Zone 2 scuffed 11 kV cable incident, specifying immediate containment and preventive actions.",
      promptCn: "针对 2 区 11 kV 带电电缆外护套破损的高危隐患，用简明有力的英文起草不符合项整改单（NCR）。",
      facts: [
        "NCR Ref: NC-HSE-2024-089 · Location: Zone 2 Cable Trench · Severity: High",
        "Observation: Outer sheath of energized 11 kV cable scuffed during mechanical backfilling",
        "Immediate Action: Stop work immediately, de-energize & isolate circuit, replace 15 m cable section",
        "Preventive Action: Re-brief crew during Toolbox Talk and require hand-digging within 1 m of live cables"
      ],
      starter: "HSE NON-CONFORMANCE REPORT (Ref: NC-HSE-2024-089)\nSeverity: High | Location: [填写区域]\n\n1. Observation: [填写11 kV电缆破损情况].\n2. Immediate Containment: [填写立即停工、断电隔离与更换15米电缆措施].\n3. Preventive Action: [填写班前晨会宣贯与人工开挖防护措施].\n\nStatus: Work suspended until HSE verification sign-off.",
      keywords: ["11 kV", "de-energize", "isolate", "15", "Toolbox"],
      modelAnswer: "HSE NON-CONFORMANCE REPORT (Ref: NC-HSE-2024-089)\nSeverity: High | Location: Zone 2 Cable Trench\n\n1. Observation: During mechanical backfilling, the outer sheath of an energized 11 kV cable in Zone 2 trench was scuffed.\n2. Immediate Containment: Stop-Work Authority was exercised immediately. The circuit was de-energized and isolated under LOTO, and the damaged 15-meter cable section is being replaced and insulation-tested.\n3. Preventive Action: All crews will be re-briefed at tomorrow's Toolbox Talk, and strictly manual excavation is mandated within 1 meter of energized cables.\n\nStatus: Work remains suspended pending HSE Officer verification sign-off."
    }
  }
};
