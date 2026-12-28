// Chapter 8: Delivery, Commissioning & Acceptance (Modular draft — easy to update after publisher revision)
// Includes Al Shuaibah 2.6 GW PR Test Report, Final Acceptance & Handover Meeting, and Uzbekistan Syr Darya 1500MW CCGT

window.CHAPTER8_CHARACTERS = {
  zhang_dongmei: {
    id: "zhang_dongmei",
    name: "Zhang Dongmei",
    cnName: "张冬梅 项目总监",
    role: "Project Director · CEEC",
    avatar: "assets/images/char-ms-chen.jpg",
    accentNote: "中方高管 · 英/美音切换"
  },
  chen_haifeng: {
    id: "chen_haifeng",
    name: "Chen Haifeng",
    cnName: "陈海峰 调试经理",
    role: "Commissioning Manager · CEEC",
    avatar: "assets/images/char-zhang-wei.jpg",
    accentNote: "中方技术专家 · 英/美音切换"
  },
  dr_khalid_rashid: {
    id: "dr_khalid_rashid",
    name: "Dr. Khalid Al-Rashid",
    cnName: "哈立德·拉希德博士",
    role: "Director of Operations · SPPC (Saudi)",
    avatar: "assets/images/char-al-rashid.jpg",
    accentNote: "沙特业主高管 · 清晰国际英语"
  },
  eng_saeed_harbi: {
    id: "eng_saeed_harbi",
    name: "Eng. Saeed Al-Harbi",
    cnName: "赛义德·哈尔比工程师",
    role: "O&M Team Lead · SPPC (Saudi)",
    avatar: "assets/images/char-al-rashid.jpg",
    accentNote: "沙特运维负责人 · 清晰国际英语"
  },
  li_wen: {
    id: "li_wen",
    name: "Mr. Li Wen",
    cnName: "李文法务代表",
    role: "Legal Representative · CEEC",
    avatar: "assets/images/char-mr-liu.jpg",
    accentNote: "中方法务 · 英/美音切换"
  },
  al_qahtani: {
    id: "al_qahtani",
    name: "Mr. Al-Qahtani",
    cnName: "卡赫塔尼法务代表",
    role: "Legal Department · SPPC (Saudi)",
    avatar: "assets/images/char-al-rashid.jpg",
    accentNote: "沙特法务 · 清晰国际英语"
  }
};

window.CHAPTER8_DIALOGUES = {
  ch8_s1: {
    id: "ch8_s1",
    chapter: 8,
    title: "Scene: Final Acceptance (FAC) & Handover Meeting",
    cnTitle: "场景：2.6 GW 光伏电站最终验收 (FAC) 与移交大会",
    location: "Project Site Office Main Conference Room · FAC Signing Ceremony",
    banner: "assets/images/scene-ch8-commissioning.jpg",
    summary: "历经三年建设，72 小时 PR 测试（83.1%–83.7%）与 30 天可靠性运行（99.4% 可用率）全部达标、47 项遗留问题清零！中沙双方高管、调试经理、运维与法务团队齐聚签署最终验收证书 (FAC)，正式移交电站。",
    participants: ["zhang_dongmei", "chen_haifeng", "dr_khalid_rashid", "eng_saeed_harbi", "li_wen", "al_qahtani"],
    keyTakeaways: [
      "Dual Register: 最终验收会兼具“合同严谨性”（条款确认、保函释放、质保起算日）与“伙伴温情”（互赠文化纪念品、致谢团队）。",
      "Key Terms: close-out package, 72-hour PR test, reliability run, punch list, performance bond release, warranty commencement.",
      "Cultural Tip: 沙特商务礼仪中禁止饮酒，传统书画卷轴（如“合作共赢”）等文化礼品最受珍视。"
    ],
    lines: [
      { id: "ch8_s1_01", speaker: "zhang_dongmei", step: "开场致辞", text: "Your Excellencies, distinguished colleagues, and friends. Three years ago we stood on this site and looked out at empty desert. Today we celebrate the completion of one of the largest solar plants ever built — the Al Shuaibah 2.6 gigawatt facility.", cn: "各位阁下、尊敬的同事和朋友们：三年前我们站在这里面对的还是一片荒漠，今天我们共同庆祝全球最大单体光伏电站之一——舒阿巴 2.6 吉瓦项目圆满竣工。" },
      { id: "ch8_s1_02", speaker: "dr_khalid_rashid", step: "业主回应", text: "Thank you, Madame Zhang. This project is a landmark for Saudi Arabia's renewable energy ambitions and Vision 2030. The results speak for themselves — but I would like the final technical summary before we proceed.", cn: "谢谢张总。该项目是沙特可再生能源雄心与 2030 愿景的里程碑。成绩有目共睹，但在签字前请先汇报最终技术收口总结。" },
      { id: "ch8_s1_03", speaker: "chen_haifeng", step: "技术收口汇报", text: "Four blocks totaling 2.6 gigawatts DC all passed 72-hour PR tests at 83.1 to 83.7 percent, exceeding the 82 percent guarantee. The 30-day reliability run achieved 99.4 percent availability against 99 percent. All 47 punch list items at PAC are closed, and O&M manuals, as-built drawings, and spare parts are handed over.", cn: "总计 2.6 GW 直流容量的四个区块全部通过 72 小时 PR 测试（83.1%–83.7%，高于 82% 保证值）；30 天可靠性运行可用率达 99.4%（高于 99%）；PAC 阶段 47 项遗留问题全部清零，运维手册、竣工图及备品备件已移交。" },
      { id: "ch8_s1_04", speaker: "eng_saeed_harbi", step: "运维接管确认", text: "Confirmed. My team completed 240 hours of training covering inverter maintenance, SCADA operation, and emergency procedures. We are ready.", cn: "确认无误。我的运维团队已完成 240 小时培训，涵盖逆变器维护、SCADA 监控操作及应急流程，已做好接管准备。" },
      { id: "ch8_s1_05", speaker: "dr_khalid_rashid", step: "法务合规核查", text: "Excellent. Mr. Al-Qahtani, are all Final Acceptance conditions met?", cn: "非常好。卡赫塔尼先生，最终验收 (FAC) 的全部合同条件是否均已满足？" },
      { id: "ch8_s1_06", speaker: "al_qahtani", step: "沙方法务确认", text: "Yes, Dr. Al-Rashid. All FAC conditions per Article 26 are satisfied. The performance bond may be released subject to warranty commencement.", cn: "是的，拉希德博士。合同第 26 条规定的全部 FAC 条件已满足，质保期启动后即可释放履约保函。" },
      { id: "ch8_s1_07", speaker: "li_wen", step: "质保起算确认", text: "We concur. The one-year warranty commences today, June 20, 2025. Our technical team remains on site for 30 days to ensure a smooth transition.", cn: "我方完全同意。为期一年的质保期自今日（2025 年 6 月 20 日）正式起算，我方技术团队将在现场继续留守 30 天以确保平稳过渡。" },
      { id: "ch8_s1_08", speaker: "dr_khalid_rashid", step: "正式签字验收", text: "On behalf of SPPC, I formally declare the Al Shuaibah 2 Solar PV Generation Facility as finally accepted. It stands as a testament to what Saudi vision and Chinese execution can achieve together.", cn: "我谨代表沙特电力采购公司 (SPPC) 正式宣布舒阿巴 2 期光伏发电项目通过最终验收！它见证了沙特愿景与中国执行力携手共创的奇迹。" },
      { id: "ch8_s1_09", speaker: "zhang_dongmei", step: "致谢与情谊", text: "Thank you, Dr. Al-Rashid. This project has been more than a contract — it has been a partnership built on mutual respect, shared challenges, and collective achievement.", cn: "感谢拉希德博士。这个项目远不止是一份合同，更是一段建立在相互尊重、共克时艰与共同成就之上的伙伴情谊。" },
      { id: "ch8_s1_10", speaker: "chen_haifeng", step: "质保期服务承诺", text: "Dr. Al-Rashid, Engineer Al-Harbi — our technical support team is at your disposal throughout the warranty period. Any issue, any hour — call us.", cn: "拉希德博士、哈尔比工程师，整个质保期内我们的技术支持团队随时待命——任何问题、任何时间，请随时联系我们。" },
      { id: "ch8_s1_11", speaker: "zhang_dongmei", step: "互赠纪念礼品", text: "We have prepared a traditional Chinese scroll — 'Cooperation Brings Prosperity.' It will look excellent in your operations center.", cn: "我们准备了一幅中国传统书法卷轴——“合作共赢”，挂在贵方运维控制中心一定会非常相得益彰。" },
      { id: "ch8_s1_12", speaker: "dr_khalid_rashid", step: "庆典闭幕", text: "The formal session is concluded. Please join us for refreshments. To the sun, to friendship, and to clean energy in the Kingdom!", cn: "正式验收会议到此结束，请各位移步茶歇。敬阳光、敬友谊、敬王国的清洁能源事业！" }
    ]
  }
};

window.CHAPTER8_DATA = {
  procedures: [
    { step: "01", title: "Mechanical Completion (MCC)", cn: "机械竣工检查", time: "Phase 1", desc: "全面核验组件支架、直流电缆、逆变器、380 kV GIS 升压站及 SCADA 物理安装合规性。", doc: "Mechanical Completion Certificate (MCC)" },
    { step: "02", title: "Subsystem Commissioning", cn: "分系统带电调试", time: "Phase 2", desc: "分块进行组串电压校验、汇流箱带电、逆变器启动及 SCADA 远程遥测/告警联调。", doc: "Subsystem Commissioning Report" },
    { step: "03", title: "System Start-up & Grid Sync", cn: "整套启动与并网同步", time: "Phase 3", desc: "380 kV GIS 升压站倒送电，逐级充电并完成全站并网同步、录波与电能质量检测。", doc: "Grid Synchronization Report" },
    { step: "04", title: "72-Hour PR Test", cn: "72 小时性能比测试", time: "3 Days", desc: "依据 IEC 61724-1:2017 在连续稳定辐照下实测 GHI/POA 与上网电量，验证 PR 达标。", doc: "72-Hour PR Test Report" },
    { step: "05", title: "30-Day Reliability Run", cn: "30 天可靠性试运行", time: "30 Days", desc: "业主运维团队接手操作、承包商护航，连续考核电站可用率（合同红线 ≥ 99%）。", doc: "Reliability Run Report" },
    { step: "06", title: "Provisional Acceptance (PAC)", cn: "临时验收与商运 (COD)", time: "Milestone", desc: "PR 达标、遗留清单 < 50 项、移交竣工图与运维手册、完成培训后签署 PAC 并触发商运。", doc: "Provisional Acceptance Certificate" },
    { step: "07", title: "Final Acceptance (FAC)", cn: "最终验收与资产移交", time: "Close-out", desc: "全部遗留项清零、备品备件移交、1 年质保期起算、释放履约保函并移交照管控制权。", doc: "FAC & Handover Minutes" }
  ],
  docHighlights: [
    {
      id: "c8_1",
      tag: "Executive Summary",
      title: "PR-ALSH-B03-2025-001 · 83.4% vs. 82.0% Guarantee",
      content: "A 72-hour continuous Performance Ratio (PR) test was conducted on Block B-03 (323.7 MW DC / 300 MW AC) from 15 to 17 March 2025 per IEC 61724-1:2017. Measured PR reached 83.4% (+1.4pp above 82.0% guarantee) with 99.7% plant availability. Test determination: PASSED.",
      insight: "性能测试报告必须遵循“目的→方法→数据→不确定度分析→明确结论”结构；摘要首段就要让项目总监一眼看到 PASSED 与核心数值。"
    },
    {
      id: "c8_2",
      tag: "Standards & Witness",
      title: "IEC 61724-1:2017 & Independent Witness (TUV Rheinland)",
      content: "Conducted in compliance with IEC 61724-1:2017, IEC 61869 (revenue metering), and IEEE 1547, witnessed on site by Dr. Klaus Peters (TUV Rheinland Middle East) appointed by the Employer (SPPC).",
      insight: "列出国际标准编号、计量校准证书有效期与第三方见证机构，是防止业主事后质疑测试结果合法性的核心护城河。"
    },
    {
      id: "c8_3",
      tag: "Uncertainty & Pass",
      title: "Expanded Uncertainty (±1.2%) → Lower Bound 82.2% > 82.0%",
      content: "Even after deducting the full expanded measurement uncertainty of ±1.2% (k=2, 95% confidence), the lower bound (82.2%) still exceeds the 82.0% guarantee, with a PR standard deviation of only 0.31%.",
      insight: "不确定度分析是工程验收报告的必考硬指标：证明“即使扣除最不利测量误差，结果依然稳过合同红线”，结论必须斩钉截铁，避免模糊措辞。"
    },
    {
      id: "c8_4",
      tag: "Sign-off & Appendices",
      title: "6 Appendices (4,320 Hourly Records) & 4-Party Sign-off",
      content: "Complete raw hourly datasets (Appendix A), calibration certificates (B), met-mast photos (C), single-line diagram (D), TUV witness statement (E), and SCADA event log (F) — signed by Test Engineer, Commissioning Manager, Project Director, and Witness.",
      insight: "正文放汇总表、海量原始数据（4,320 条记录）放附录，并预留编制/审核/批准/第三方见证四方签字栏。"
    }
  ],
  writingTask: {
    title: "✍️ 书面练习：起草《乌兹别克斯坦 Syr Darya 1500MW 燃气电站第 6 周调试进度报告摘要》",
    promptEn: "Draft a concise 120–160 word Executive Summary for Week 6 Commissioning Progress Report (Syr Darya 1500MW CCGT, Uzbekistan). Fill in the 4 core engineering sections using passive voice and exact data.",
    promptCn: "基于乌兹别克斯坦锡尔河 1500MW 联合循环电站（CEEC 承建）第 6 周实测数据，用正式技术报告英文（多用被动语态与量化数据）完成执行摘要。",
    facts: [
      "Project: Syr Darya 1500MW CCGT Power Plant, Shirin, Uzbekistan · Week 6 (Nov 2024)",
      "Completed: GT#1 FSNL & grid sync passed (loaded to 295 MW); GT#2 first fire passed; HRSG#1 chemical cleaning & steam blow complete",
      "Critical Path & Progress: ST#1 alignment 80% complete; overall commissioning progress 72% (on track for Dec 2024 first-unit COD)",
      "Safety & Next Week: 1,250,000 LTI-free man-hours; Week 7 targets: GT#3 cold air rotation & GT#2 FSNL test"
    ],
    starter: "During Week 6 (November 2024), commissioning of the Syr Darya 1500MW CCGT Power Plant in [填写地点] reached an overall progress of [填写总进度%]. Key achievements include: GT#1 [填写1号燃机已完成的测试与负荷], GT#2 [填写2号燃机点火进展], and HRSG#1 [填写余热锅炉清洗进展]. On the critical path, ST#1 alignment is [填写汽轮机对中进度]. Safety performance remains strong with [填写无损工时安全记录]. Next week, the team will focus on [填写第7周两项核心节点], keeping the project on track for December 2024 COD.",
    keywords: ["72%", "295 MW", "FSNL", "first fire", "80%", "1,250,000", "COD"],
    modelAnswer: "During Week 6 (November 2024), commissioning of the Syr Darya 1500MW CCGT Power Plant in Shirin, Uzbekistan reached an overall progress of 72%, remaining on track for December 2024 first-unit COD. Key achievements this week included the completion of GT#1 full-speed no-load (FSNL) testing and grid synchronization (loaded to 295 MW), successful first fire on GT#2, and completion of HRSG#1 chemical cleaning and steam blow. On the critical path, ST#1 turbine-generator alignment has reached 80% completion. Site safety performance remains exemplary, with 1,250,000 consecutive man-hours achieved without a lost-time incident (LTI). In Week 7, commissioning activities will focus on GT#3 cold air rotation, GT#2 FSNL testing, and completion of ST#1 alignment."
  },
  quiz: [
    {
      q: "1. 在 72 小时 PR 性能测试报告中，实测 PR 为 83.4%，合同保证值为 82.0%，测量扩展不确定度为 ±1.2%。如何下结论最专业？",
      options: [
        "A. 隐去 ±1.2% 不确定度，只报 83.4% 以免业主挑刺",
        "B. 明确给出 ±1.2% 不确定度，并指出扣除误差后的下限 82.2% 仍高于 82.0%，正式判定 PASSED",
        "C. 写“看起来基本通过了测试”，保留余地"
      ],
      answer: 1,
      explain: "国际工程测试报告必须包含不确定度分析，并用数学下限 (82.2% > 82.0%) 证明结论无懈可击，同时给出明确无歧义的 PASSED 判定。"
    },
    {
      q: "2. 临时验收 (PAC) 与最终验收 (FAC) 的核心法律与合同分水岭是什么？",
      options: [
        "A. 两者完全一样，只是叫法不同",
        "B. PAC 触发商业运行日期 (COD) 并允许少量遗留项；FAC 要求全部遗留项清零、完成 30 天可靠性运行，标志照管控制权完全移交与履约保函释放",
        "C. PAC 只需签字，FAC 才需要做 72 小时性能测试"
      ],
      answer: 1,
      explain: "PAC 标志电站具备商运发电条件（触发 COD）；FAC 则是 EPC 合同收口，要求所有遗留项清零、30 天可靠性运行达标并启动质保期与保函释放。"
    },
    {
      q: "3. 在乌兹别克斯坦 Syr Darya 电站工作时，当地同事热情邀请你喝绿茶、吃手抓饭 (Plov) 或参加纳吾鲁孜节 (Navruz)，你应如何应对？",
      options: [
        "A. 礼貌婉拒，强调只谈工作不搞社交",
        "B. 欣然接受！在乌兹别克斯坦文化中 “mehmon（客人）” 极其神圣，茶叙与热情互动是建立专业信任与加快决策的基础",
        "C. 坚持只用英语谈技术，忽视当地资深工程师意见"
      ],
      answer: 1,
      explain: "乌兹别克斯坦极度重视好客礼仪（mehmon）与尊重资深工程师，每次会议通常从喝茶与家常寒暄开始；同时现场技术交流中俄语仍广泛使用，需提前做好跨文化与语言准备。"
    }
  ],
  countryGuide: {
    country: "乌兹别克斯坦 · Uzbekistan",
    project: "Syr Darya 1500MW CCGT Power Plant（锡尔河燃气联合循环电站 · 希林市）",
    cards: [
      { icon: "🌡️", title: "极端大陆性气候", desc: "夏季酷热超 45°C 伴沙尘风，冬季严寒低至 -10°C 以下；前苏联电网体系影响深远，俄语技术标准与西里尔字母图纸常见。" },
      { icon: "🫖", title: "Mehmon 贵客礼仪与茶叙", desc: "每场会议必先喝绿茶、寒暄家庭；接受手抓饭 (Plov) 邀请与纳吾鲁孜节 (Navruz, 3月21日) 庆典，是赢得专业信任的黄金钥匙。" },
      { icon: "🗣️", title: "语言与技术文化", desc: "乌兹别克语为国语，但俄语仍是工程界通用语；高度尊重资深工程师资历，遇到标准冲突时需以数据与外交耐心化解。" },
      { icon: "🛂", title: "签证与生活贴士", desc: "中国公民免签 10 天仅限商旅考察，项目工作必须办理 C 类工作签证（由雇主通过乌外交部电传 Telex 担保）；首都塔什干距场址约 2 小时车程。" }
    ]
  },
  vocab: [
    { id: "v8_01", en: "Commissioning", cn: "带电调试 / 试运", tip: "将建成设备逐级带电、校验保护定值并投入运行的工程阶段" },
    { id: "v8_02", en: "Mechanical Completion (MCC)", cn: "机械竣工证书", tip: "确认所有物理安装按图完工、具备带电条件的首份里程碑证书" },
    { id: "v8_03", en: "Grid Synchronization", cn: "并网同步", tip: "电站频率、电压与相位与国家电网精准对齐并接入上网" },
    { id: "v8_04", en: "Reliability Run", cn: "可靠性试运行", tip: "通常为期 30 天的连续实网运行考核，验证电站可用率 ≥ 99%" },
    { id: "v8_05", en: "Provisional Acceptance (PAC)", cn: "临时验收", tip: "PR 测试达标、遗留项低于阈值后签署，正式触发商运 (COD)" },
    { id: "v8_06", en: "Final Acceptance (FAC)", cn: "最终验收", tip: "全部遗留项清零、移交照管控制权并启动质保期与保函释放" },
    { id: "v8_07", en: "Punch List", cn: "遗留事项清单 / 尾项清单", tip: "验收前需逐项整改关闭的缺陷与收尾工作登记表" },
    { id: "v8_08", en: "SCADA", cn: "数据采集与监视控制系统", tip: "Supervisory Control and Data Acquisition，电站“中枢大脑”" }
  ]
};
