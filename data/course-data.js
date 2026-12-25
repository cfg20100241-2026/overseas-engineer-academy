// Overseas Engineer Academy — Chapters 1, 2 & 3 Complete Course Data
// All data reflects finalized textbook content (Gulf Horizon Solar Park, GHEDC, Terra Arc High-Speed Corridor / PT TARI)

window.COURSE_DATA = {
  characters: {
    li_wei: {
      id: "li_wei",
      name: "Li Wei",
      cnName: "李伟",
      role: "MSc Engineering Candidate → Overseas PV Engineer (Level P2)",
      cnRole: "新能源工程硕士 → 海外光伏工程师",
      org: "SinoPower",
      avatar: "assets/images/char-li-wei.jpg",
      accentColor: "#38bdf8",
      bio: "Key University of Technology 硕士应届生，主攻沙漠光伏系统优化，雅思 7.0，自学 120 小时阿拉伯语，半马 1:42。跟随他完成从校园求职、入职培训到远赴沙特 2.6 GW 项目的完整成长之路。"
    },
    ms_chen: {
      id: "ms_chen",
      name: "Ms. Chen",
      cnName: "陈梅",
      role: "HR Manager & Overseas Mobility Specialist",
      cnRole: "人力资源经理 / 海外派遣专员",
      org: "SinoPower HQ",
      avatar: "assets/images/char-ms-chen.jpg",
      accentColor: "#f472b6",
      bio: "负责校园招聘、人岗匹配评估、入职培训协调以及海外薪酬福利、保险与家属探亲政策对接。"
    },
    dr_zhang: {
      id: "dr_zhang",
      name: "Dr. Zhang",
      cnName: "张博士",
      role: "Director, Overseas Business Technical Center",
      cnRole: "海外业务技术中心主任 / 技术主考官",
      org: "SinoPower Technical Center",
      avatar: "assets/images/char-dr-zhang.jpg",
      accentColor: "#34d399",
      bio: "资深新能源技术专家，重点考察工程深度、PVsyst 仿真与实测偏差分析、直流设计优先级及驻外技术支持。"
    },
    director_wang: {
      id: "director_wang",
      name: "Director Wang",
      cnName: "王海峰总监",
      role: "Director, Overseas Business Department",
      cnRole: "海外事业部总监",
      org: "SinoPower",
      avatar: "assets/images/char-director-wang.jpg",
      accentColor: "#f59e0b",
      bio: "掌舵 32 个国家的海外能源工程项目，以犀利的情境追问著称，极度看重工程师的心理韧性、跨文化外交力与安全红线意识。"
    },
    mr_liu: {
      id: "mr_liu",
      name: "Mr. Liu",
      cnName: "刘文军导师",
      role: "Senior Project Engineer & Assigned Mentor",
      cnRole: "资深项目工程师 / 企业导师",
      org: "SinoPower MEA Division",
      avatar: "assets/images/char-mr-liu.jpg",
      accentColor: "#a78bfa",
      bio: "拥有 12 年工程经验（含 8 年海外沙漠项目），横跨电气与土建专业。李伟的入职导师，倾囊相授沙特营地生活与跨文化生存法则。"
    },
    mr_al_rashid: {
      id: "mr_al_rashid",
      name: "Mr. Al-Rashid",
      cnName: "阿卜杜拉·拉希德",
      role: "Overseas Project Leader / GHEDC Investment Director",
      cnRole: "海湾地平线能源开发公司投资总监",
      org: "GHEDC (Saudi Arabia)",
      avatar: "assets/images/char-al-rashid.jpg",
      accentColor: "#fbbf24",
      bio: "沙特阿拉伯可再生能源领域资深决策者，看重长期战略伙伴关系、产业链韧性、本地化制造承诺以及对沙特文化的真诚尊重。"
    },
    zhang_wei: {
      id: "zhang_wei",
      name: "Zhang Wei",
      cnName: "张伟",
      role: "BD Director, Middle East Regional Office",
      cnRole: "中东区域总部商务开发总监",
      org: "SinoPower Middle East (Jeddah)",
      avatar: "assets/images/char-zhang-wei.jpg",
      accentColor: "#2dd4bf",
      bio: "常驻吉达中东区域总部，主导重大新能源项目前期开发、礼节性拜访及合作意向函 (LOI) 谈判，风格沉稳儒雅。"
    },
    li_ming: {
      id: "li_ming",
      name: "Li Ming",
      cnName: "李明",
      role: "Business Development Manager",
      cnRole: "中东区域商务开发经理",
      org: "SinoPower Middle East",
      avatar: "assets/images/char-li-wei.jpg",
      accentColor: "#60a5fa",
      bio: "商务开发核心骨干，负责项目资料整理、会议纪要跟进以及与沙方团队对接技术研讨会日程。"
    },
    mr_al_saud: {
      id: "mr_al_saud",
      name: "Mr. Al-Saud",
      cnName: "费萨尔·阿勒沙特",
      role: "Executive Assistant to the Investment Director",
      cnRole: "GHEDC 投资总监执行助理",
      org: "GHEDC (Riyadh)",
      avatar: "assets/images/char-al-rashid.jpg",
      accentColor: "#fcd34d",
      bio: "负责接待 SinoPower 代表团、安排沙特传统阿拉伯咖啡 (Ghawa) 与卡西姆椰枣礼仪，并统筹后续技术研讨会。"
    }
  },

  dialogues: {
    ch1_s1: {
      id: "ch1_s1",
      chapter: 1,
      title: "Scene 1: Campus Recruitment Interview",
      cnTitle: "场景一：SinoPower 校园招聘三对一面试",
      location: "SinoPower Beijing Headquarters · 45 min",
      banner: "assets/images/scene-beijing-hq.jpg",
      summary: "结构化三方会面（HR 陈梅、技术官张博士、海外项目经理拉希德），涵盖英文自我介绍、500 kW 光伏项目深挖、2.6 GW 沙漠电站衰减因子、团队冲突化解及职业发展提问。",
      participants: ["ms_chen", "dr_zhang", "mr_al_rashid", "li_wei"],
      keyTakeaways: [
        "Language Style: Formal professional English — 逻辑清晰、量化数据与谦逊态度并重。",
        "Key Terms: performance ratio (PR), bifacial gain, soiling losses, temperature derating, MPPT granularity.",
        "Pro Tip: 用 STAR 法则自然呈现项目成果；工程分歧用数据说话，而不是用权威压人。"
      ],
      lines: [
        { id: "ch1_s1_01", speaker: "ms_chen", step: "开场与破冰", text: "Good morning, Li Wei. Please take a seat. I am Ms. Chen from HR. This is Dr. Zhang from New Energy Engineering, and Mr. Al-Rashid, who manages our Middle East solar projects. Please begin with a brief self-introduction.", cn: "早上好，李伟，请坐。我是 HR 陈梅，这两位是新能源工程部的张博士和负责中东光伏项目的拉希德先生。请先做一个简短的自我介绍。" },
        { id: "ch1_s1_02", speaker: "li_wei", step: "自我介绍", text: "Good morning. I am Li Wei, a final-year MSc student in Engineering, graduating in June 2025. My research focuses on renewable energy system design and optimization. I led a 500 kW campus rooftop PV project from design through commissioning — working alongside civil teammates on structural loads and mechanical teammates on cooling systems. I completed an internship at LONGi Solar's R&D Center, and wrote my thesis on optimal sizing for desert PV systems. I scored 7.0 on the IELTS exam and have studied Arabic for 120 hours. I want to contribute my engineering skills to SinoPower's overseas projects.", cn: "早上好。我是李伟，2025 年 6 月毕业的工程硕士。我主导过 500 kW 校园屋顶光伏全周期项目，在隆基研发中心实习，硕士论文研究沙漠光伏优化配置；雅思 7.0 并学习了 120 小时阿拉伯语，希望能投身 SinoPower 海外项目。" },
        { id: "ch1_s1_03", speaker: "dr_zhang", step: "技术深挖", text: "Tell me about your 500 kW project — your role, team size, and biggest challenge.", cn: "说说你的 500 kW 项目——你的角色、团队规模和最大挑战是什么？" },
        { id: "ch1_s1_04", speaker: "li_wei", step: "技术深挖", text: "I led the electrical design for a five-person team. The biggest challenge was the rooftop's irregular geometry, which created mismatch across sections with different orientations. I segmented the array into five sub-arrays with dedicated inverters and used PVsyst shading analysis to quantify losses for each segment.", cn: "我担任 5 人团队的电气设计负责人。最大挑战是不规则屋顶造成的朝向失配，我将阵列划分为 5 个子阵配独立逆变器，并用 PVsyst 阴影分析量化各分区损耗。" },
        { id: "ch1_s1_05", speaker: "dr_zhang", step: "设备选型", text: "Module and inverter selection?", cn: "组件和逆变器怎么选型的？" },
        { id: "ch1_s1_06", speaker: "li_wei", step: "设备选型", text: "550 W bifacial mono-PERC modules — an 8 to 10 percent bifacial gain from the reflective underlay membrane. We selected three 110 kW string inverters instead of central inverters, reducing DC cabling length by about 35 percent and improving MPPT granularity.", cn: "采用 550 W 双面单晶 PERC 组件（反射膜带来 8–10% 背面增益），选用 3 台 110 kW 组串式逆变器替代集中式，直流线缆缩短约 35% 并提升了 MPPT 颗粒度。" },
        { id: "ch1_s1_07", speaker: "dr_zhang", step: "绩效验证", text: "Simulated versus actual PR?", cn: "仿真 PR 和实测 PR 对比如何？" },
        { id: "ch1_s1_08", speaker: "li_wei", step: "绩效验证", text: "Simulated PR was 84.5 percent; measured PR hit 83.8 percent. The 0.7 percent deviation was due to higher soiling from nearby construction dust, which we documented in the close-out report.", cn: "仿真 PR 为 84.5%，实测 83.8%。0.7% 的偏差源于附近施工扬尘导致的积灰，我们已记录在竣工报告中。" },
        { id: "ch1_s1_09", speaker: "dr_zhang", step: "沙漠工况", text: "For a desert plant like the Gulf Horizon Solar Park, what are your top three performance degradation factors?", cn: "针对海湾地平线光伏园区这样的沙漠电站，你认为前三大性能衰减因素是什么？" },
        { id: "ch1_s1_10", speaker: "li_wei", step: "沙漠工况", text: "Temperature derating — cell temperatures can reach 75 to 85 degrees Celsius, causing a 15 to 20 percent energy loss relative to STC conditions. Soiling — dust accumulation can reduce output by 20 to 30 percent without regular cleaning; monthly cleaning is standard practice at the Gulf Horizon Solar Park site. Third, spectral variation caused by high aerosol optical depth, which calls for site-specific yield modeling.", cn: "第一是温度降额（电池片温度达 75–85°C，较标准工况损失 15–20%）；第二是积灰损耗（不定期清洗可降 20–30%）；第三是高气溶胶光学厚度引起的光谱变化，需要针对场址做发电量建模。" },
        { id: "ch1_s1_11", speaker: "mr_al_rashid", step: "海外动机", text: "You studied Arabic. Why?", cn: "你学过阿拉伯语，为什么？" },
        { id: "ch1_s1_12", speaker: "li_wei", step: "海外动机", text: "SinoPower's largest projects are in the Middle East. Basic Arabic helps build trust with local colleagues. Many on-site safety instructions are often given in the local language. Learning Arabic also shows respect for local culture.", cn: "SinoPower 最大的项目在中东。基础阿语有助于与当地同事建立信任，现场很多安全指令也用当地语言发布，同时表达对当地文化的尊重。" },
        { id: "ch1_s1_13", speaker: "mr_al_rashid", step: "心理抗压", text: "Work at the Gulf Horizon Solar Park means staying at a remote desert camp for six or more months. How do you handle family concerns and psychological pressure?", cn: "在海湾地平线园区意味着要在偏远沙漠营地驻守半年以上，你如何处理家人担忧和心理压力？" },
        { id: "ch1_s1_14", speaker: "li_wei", step: "心理抗压", text: "My father used to work away from home, so he understands the nature of this kind of assignment. I showed my mother SinoPower's safety records to ease her worries. I maintain physical fitness via running half-marathons and keep regular video calls with my family. I view long-term overseas assignments as a fast-track opportunity for professional growth.", cn: "我父亲也曾外派工作，很理解这种岗位；我给母亲看了公司安全记录来打消顾虑。我通过跑半马保持体能，定期与家人视频，并将长期外派视为职业成长的快车道。" },
        { id: "ch1_s1_15", speaker: "ms_chen", step: "行为面试", text: "Tell me about a serious team conflict you faced.", cn: "讲一个你遇到过的严重团队冲突。" },
        { id: "ch1_s1_16", speaker: "li_wei", step: "行为面试", text: "Our mechanical member proposed a 30-degree tilt angle to maximize yield, but this would require structural reinforcement exceeding our budget. I proposed an alternative design with a 10-degree tilt within the existing budget, accepting a 4 percent yield reduction. I presented both scenarios in Excel. The team agreed on 10 degrees. Engineering disagreements need data, not authority.", cn: "机械专业队友提议 30 度倾角追求最大发电量，但加固结构会超预算。我提出 10 度倾角替代方案，仅牺牲 4% 发电量却控制在预算内，并用 Excel 对比两种方案数据，最终团队达成一致。工程分歧靠数据，不靠权威。" },
        { id: "ch1_s1_17", speaker: "dr_zhang", step: "系统思维", text: "Final question: What are your top three DC design priorities for the Gulf Horizon Solar Park?", cn: "最后一个问题：针对 2.6 GW 海湾地平线光伏园区，你的前三大直流设计优先级是什么？" },
        { id: "ch1_s1_18", speaker: "li_wei", step: "系统思维", text: "First, string sizing for extreme temperature ranges. Second, cable sizing and DC loss minimization — at 2.6 GW scale, even a 0.1 percent reduction in DC loss saves an enormous amount of energy. Third, string-level monitoring with automated fault alerts.", cn: "第一是面向极端温差的组串配比；第二是线缆选型与直流压降最小化（2.6 GW 规模下哪怕降低 0.1% 损耗也极其可观）；第三是组串级监控与自动故障预警。" }
      ]
    },

    ch1_s2: {
      id: "ch1_s2",
      chapter: 1,
      title: "Scene 2: Overseas Assignment Assessment Interview",
      cnTitle: "场景二：海外派遣综合评估终面",
      location: "SinoPower Overseas Division · 2 Weeks Later",
      banner: "assets/images/scene-solar-park.jpg",
      summary: "两周后的心理与社会适应深度评估（王总监、陈梅、张博士），直击真实动机、50°C 沙漠中沙特同事拖延许可的跨文化危机，以及工期压力下的安全底线考验。",
      participants: ["director_wang", "ms_chen", "dr_zhang", "li_wei"],
      keyTakeaways: [
        "Language Style: Psychologically probing — 坦诚胜于完美包装，外交智慧与原则底线并存。",
        "Key Terms: deployment readiness, rotation policy, face-saving, safety shortcut, mentorship.",
        "Golden Rule: 任何工期压力都不能成为妥协安全红线的理由！"
      ],
      lines: [
        { id: "ch1_s2_01", speaker: "director_wang", step: "坦诚定调", text: "Good afternoon, Li Wei. Congratulations on passing the first interview. I am Director Wang, head of the Overseas Department. This is Ms. Chen from Overseas Mobility, and Dr. Zhang. Today we are not testing engineering knowledge — we want to assess if you are truly ready for an overseas assignment. Please be completely honest.", cn: "下午好，李伟，恭喜通过初面。我是海外事业部王总监。今天不考专业知识，而是评估你是否真正准备好海外派遣，请完全坦诚。" },
        { id: "ch1_s2_02", speaker: "li_wei", step: "坦诚定调", text: "Understood. I will speak candidly.", cn: "明白，我会坦诚作答。" },
        { id: "ch1_s2_03", speaker: "director_wang", step: "真实动机", text: "Why do you really want to go overseas? Tell me the real reason, not the polished answer.", cn: "你为什么真的想出国？告诉我真实原因，不要背标准答案。" },
        { id: "ch1_s2_04", speaker: "li_wei", step: "真实动机", text: "Professionally, the world's most ambitious solar projects are gigawatt-scale desert plants pushing engineering boundaries. Personally, I want to prove I can operate outside my comfort zone. I have lived in Beijing and Wuhan my whole life. I need to know if I can build a career on the global stage.", cn: "职业上，全球最具挑战的光伏工程都是吉瓦级沙漠电站；个人而言，我一直生活在北京和武汉，我想跳出舒适区，证明自己能在国际舞台立住脚。" },
        { id: "ch1_s2_05", speaker: "director_wang", step: "离家经历", text: "Honest, but restlessness is not readiness. Have you lived away from home for more than three months?", cn: "很坦诚，但躁动不等于准备好。你离家独立生活超过三个月吗？" },
        { id: "ch1_s2_06", speaker: "li_wei", step: "离家经历", text: "Yes. I spent a semester at the National University of Singapore — three and a half months working in an international lab with colleagues from India, Malaysia, and Germany. The first month I felt isolated. By month three, I built genuine friendships and established productive routines. Cultural adjustment is a gradual process, not an instant switch.", cn: "有过。我在新加坡国立大学交换了 3.5 个月，与印度、马来西亚和德国同事共事。第一个月很孤独，到第三个月建立了真挚友谊和高效作息。文化适应是渐进过程，而非一键切换。" },
        { id: "ch1_s2_07", speaker: "director_wang", step: "跨文化情境题", text: "Scenario: You arrive at the Gulf Horizon Solar Park. Three months into deployment. It is August with temperatures hitting 50 degrees Celsius, and no off-site leave for 45 days. Khalid, your Saudi colleague responsible for coordinating permits, has missed three deadlines, prioritizing his cousin's private business over SinoPower's paperwork. How will you handle this situation?", cn: "情境题：外派三个月，八月 50°C 高温，连续 45 天没休假。负责协调许可的沙特同事 Khalid 连续三次延误，优先处理他表亲的私事。你怎么办？" },
        { id: "ch1_s2_08", speaker: "li_wei", step: "跨文化情境题", text: "Those permits are crucial for our schedule, but I must respect local cultural norms and relationships. I would arrange a private conversation and speak in a neutral tone: 'Khalid, I noticed permit delays. Our project timeline is at risk. Is there anything blocking you?' This gives him room to explain while preserving his dignity. If delays continue, I escalate the issue to my manager with documented evidence. I would not confront him publicly without proof.", cn: "许可对工期很关键，但必须尊重当地关系文化。我会私下用中性语气沟通：“Khalid，许可延迟影响工期，是否遇到了什么阻碍？”既保住他的面子又了解症结；若持续延误，则带着书面记录向上级升级处理，绝不当众指责。" },
        { id: "ch1_s2_09", speaker: "director_wang", step: "深层追问", text: "Why preserve the relationship?", cn: "为什么要维护这段关系？" },
        { id: "ch1_s2_10", speaker: "li_wei", step: "深层追问", text: "On overseas projects, local relationships are more valuable than any deliverable. Khalid's local network cannot be easily replaced. If I damage mutual trust, I lose more than I gain.", cn: "在海外项目上，本地人脉往往比单次交付物更宝贵。Khalid 的当地关系网难以替代，破坏互信只会得不偿失。" },
        { id: "ch1_s2_11", speaker: "dr_zhang", step: "能力短板", text: "What are your key technical gaps for the Gulf Horizon Solar Park project?", cn: "面对海湾地平线项目，你目前最大的技术短板是什么？" },
        { id: "ch1_s2_12", speaker: "li_wei", step: "能力短板", text: "My experience is mainly with string inverters up to 500 kW, while gigawatt-scale projects rely heavily on central inverters. For the 2.6 GW plant, I need expertise in medium-voltage collection networks and transformer sizing. I am studying SinoPower's white papers and will complete the advanced PVsyst module before graduation.", cn: "我此前主要接触 500 kW 以下组串式逆变器，而吉瓦级电站大量采用集中式逆变器。我需要补强中压集电线路和变压器选型知识，正在研读公司白皮书并在毕业前完成 PVsyst 高阶课程。" },
        { id: "ch1_s2_13", speaker: "director_wang", step: "安全底线题", text: "Final scenario: 12-hour workdays for three consecutive weeks. Critical equipment shipment is delayed. Your PM is harshly criticizing the team. You overhear workers discussing a safety shortcut. What actions will you take?", cn: "最后一道情境题：连续三周每天工作 12 小时，关键设备延迟，项目经理严厉批评团队。你无意听到工人商量走“安全捷径”。你怎么做？" },
        { id: "ch1_s2_14", speaker: "li_wei", step: "安全底线题", text: "Report it immediately. No schedule pressure justifies safety risk. I will document what I heard and report to the safety officer and my supervisor. One safety incident is far more damaging than a schedule delay.", cn: "立即上报！任何工期压力都不能成为冒险的借口。我会记录所听到的情况并报告安全官与主管——一次安全事故的代价远大于工期延误。" },
        { id: "ch1_s2_15", speaker: "director_wang", step: "终面结论", text: "Correct instinct. Safety is non-negotiable. Li Wei, you demonstrate strong potential. We will recommend you for the Gulf Horizon Solar Park assignment subject to satisfactory medical assessment. Expect contact within one week.", cn: "本能反应很正确，安全不容谈判。李伟，你展现了很强的潜力。体检合格后我们将推荐你加入海湾地平线光伏园区项目，一周内等通知。" },
        { id: "ch1_s2_16", speaker: "li_wei", step: "终面结论", text: "Thank you. This is exactly the opportunity I have been working toward.", cn: "谢谢各位，这正是我一直努力争取的机会！" }
      ]
    },

    ch2_s1: {
      id: "ch2_s1",
      chapter: 2,
      title: "Scene 1: New Employee Orientation Day",
      cnTitle: "场景一：SinoPower 总部新员工入职第一天",
      location: "SinoPower HQ Conference Room · Day 1 Orientation",
      banner: "assets/images/scene-beijing-hq.jpg",
      summary: "拿到 Offer 后的入职首日全员大会！陈梅介绍公司 200+ GW 全球版图，王总监和张博士阐述混合管理模式与全天候技术支持，导师刘文军正式亮相并分享首次驻外应对孤独的肺腑之言。",
      participants: ["ms_chen", "li_wei", "director_wang", "dr_zhang", "mr_liu"],
      keyTakeaways: [
        "SinoPower Footprint: 80+ countries, 200+ GW cumulative installed capacity, solar PV > 40% of new overseas contracts.",
        "Mentorship Culture: 师徒制（Master-Apprentice Bond）不仅是技术指导，更是驻外期间的精神后盾。",
        "Mr. Liu's Advice: Technical competence is necessary but not sufficient — 文化适应力、沟通力与情绪韧性决定走多远。"
      ],
      lines: [
        { id: "ch2_s1_01", speaker: "ms_chen", step: "欢迎开场", text: "Good morning, everyone, and welcome to SinoPower. I'm Chen Mei, your onboarding coordinator. Please briefly introduce yourselves — name, degree, and department. Let's start on my left.", cn: "大家早上好，欢迎加入 SinoPower！我是入职协调人陈梅。请从我左手边开始，简要介绍姓名、学位和部门。" },
        { id: "ch2_s1_02", speaker: "li_wei", step: "新人破冰", text: "Thank you. I'm Li Wei. I hold a master's in engineering. I'm joining the Overseas Business Department.", cn: "谢谢。我是李伟，工程硕士，加入海外事业部。" },
        { id: "ch2_s1_03", speaker: "ms_chen", step: "公司概览", text: "Welcome, Li Wei. Now, let me give you a brief overview. SinoPower has roots dating back to the 1950s and has grown into one of the world's largest engineering contractors. We operate in over 80 countries with a cumulative installed capacity exceeding 200 gigawatts.", cn: "欢迎李伟。SinoPower 始于上世纪 50 年代，现已成长为全球最大工程承包商之一，业务遍布 80 多个国家，累计装机超 200 吉瓦。" },
        { id: "ch2_s1_04", speaker: "li_wei", step: "主动提问", text: "That's remarkable. Could you tell us more about the renewable energy portion? I'm particularly interested in solar projects.", cn: "太了不起了。能介绍一下新能源板块吗？我对光伏项目特别感兴趣。" },
        { id: "ch2_s1_05", speaker: "ms_chen", step: "核心价值观", text: "Renewable energy is our fastest-growing segment. Solar PV alone accounts for over 40 percent of our new overseas contracts. Now let me walk you through our core values: integrity, innovation, cooperation, and mutual benefit.", cn: "新能源是增长最快的板块，仅光伏就占海外新签合同 40% 以上。接下来介绍核心价值观：诚信、创新、合作、共赢。" },
        { id: "ch2_s1_06", speaker: "director_wang", step: "海外项目介绍", text: "Welcome, everyone. The Overseas Business Department drives SinoPower's international growth with active projects in 32 countries. Li Wei, the Gulf Horizon Solar Park you'll be joining is the largest solar PV project we have ever undertaken — 2.6 gigawatts as part of Saudi Vision 2030.", cn: "欢迎大家。海外事业部在 32 国有在建项目。李伟，你将加入的海湾地平线光伏园区是我们承建的最大单体光伏项目——2.6 GW，沙特 2030 愿景的重要组成部分。" },
        { id: "ch2_s1_07", speaker: "li_wei", step: "团队规模", text: "That's incredibly exciting. How many engineers do we typically have on a project of this scale?", cn: "太令人振奋了！这种规模的项目通常配备多少工程师？" },
        { id: "ch2_s1_08", speaker: "director_wang", step: "混合管理", text: "At peak, approximately 120 Chinese personnel plus over 300 local hires. The project runs on a mixed management model — Chinese technical leadership with local operational staff.", cn: "高峰期约 120 名中方人员加 300 多名本地雇员，采用中方技术主导与本地运维协同的混合管理模式。" },
        { id: "ch2_s1_09", speaker: "dr_zhang", step: "技术后盾", text: "From the Technical Center's perspective, every overseas project has our full technical backing. We provide remote design review and emergency support around the clock. I encourage all of you going overseas to build strong relationships with our technical teams.", cn: "技术中心为每个海外项目提供全天候远程设计审查与应急支持，鼓励大家和后方技术团队保持紧密联系。" },
        { id: "ch2_s1_10", speaker: "director_wang", step: "导师配对", text: "Li Wei, you are paired with Mr. Liu Wenjun, Senior Project Engineer with 12 years of experience, including extensive overseas work across electrical and civil disciplines. Mr. Liu personally requested this assignment after reviewing your profile.", cn: "李伟，你的导师是刘文军高级工程师，有 12 年跨电气与土建的丰富海外经验。他看过你的简历后主动申请带你。" },
        { id: "ch2_s1_11", speaker: "mr_liu", step: "师徒初见", text: "Li Wei, it's a pleasure to meet you. I've reviewed your background — solid theoretical foundations and genuine curiosity. Those qualities will serve you well overseas.", cn: "李伟，很高兴认识你。你理论扎实又充满好奇心，这在海外非常难得。" },
        { id: "ch2_s1_12", speaker: "li_wei", step: "虚心请教", text: "Thank you, Mr. Liu. I'm honored. I know I have a lot to learn. What was the biggest challenge you faced during your first overseas assignment?", cn: "谢谢刘工，深感荣幸。请问您第一次驻外时遇到的最大挑战是什么？" },
        { id: "ch2_s1_13", speaker: "mr_liu", step: "导师忠告", text: "Loneliness — the kind that comes from being in a place where nobody understands your context. Build relationships from Day one, both Chinese and local. Find a routine with exercise and personal time. Video-call your family regularly — not just on special occasions, but weekly.", cn: "孤独——那种周围没人懂你文化背景的孤独。从第一天就主动结交中外同事，建立运动和独处规律，每周固定和家人视频，不要只在节假日才打。" },
        { id: "ch2_s1_14", speaker: "li_wei", step: "行前备战", text: "That's very practical advice. When do we start the project-specific preparation for the Gulf Horizon Solar Park?", cn: "非常实用的建议！我们什么时候开始海湾地平线项目的专项准备？" },
        { id: "ch2_s1_15", speaker: "mr_liu", step: "行前备战", text: "Next week. I'll give you the complete Project Briefing Pack, and we'll spend two weeks going through it — technical specifications, project organization, subcontractors, milestones, and risk factors. By the time you board that plane, you'll know this project inside and out.", cn: "下周就开始。我会给你全套项目简报包，用两周时间吃透技术规范、组织架构、分包商、里程碑和风险点。登机前你会对这个项目了如指掌。" }
      ]
    },

    ch2_s2: {
      id: "ch2_s2",
      chapter: 2,
      title: "Scene 2: Overseas Assignment Pre-Departure Briefing",
      cnTitle: "场景二：沙特出征前行前简报会",
      location: "Overseas Business Dept. Meeting Room · 3 Weeks Before Departure",
      banner: "assets/images/scene-solar-park.jpg",
      summary: "登机前三周的终极行前简报！涵盖 8 月 28 日赴吉达航班、50°C 沙漠营地生活、周日至周四工作制、斋月作息、RMB 18,000 + USD 3,500 薪酬发放、安全纪律与 40 kg 行李 + 1 m³ 海运配额。",
      participants: ["director_wang", "li_wei", "mr_liu", "ms_chen"],
      keyTakeaways: [
        "Camp Life: 距离吉达东南 80 公里，夏季超 50°C，3–5 月沙尘暴，营地配单人间、清真中餐/国际食堂、健身房和光纤 Wi-Fi。",
        "Schedule: 周日至周四工作制；夏季 5:30 a.m. – 1:00 p.m. 避开正午酷热；斋月期间遵循当地作息与习俗。",
        "Compensation & Logistics: RMB 18,000 国内账户 + USD 3,500 海外卡；全球医疗险（200 万美元额度）+ 紧急撤离险；40 kg 托运 + 1 立方米海运。"
      ],
      lines: [
        { id: "ch2_s2_01", speaker: "director_wang", step: "派遣确认", text: "Li Wei, please come in. This is your official pre-departure briefing for the Gulf Horizon Solar Park. Your assignment as Overseas PV Engineer, Level P2, has been formally approved. Your flight is August 28, 2025, arriving in Jeddah, with ground transport to site. Assignment duration is 24 months from September 1, 2025.", cn: "李伟请进，这是正式行前简报会。你的海外光伏工程师（P2 级）派遣已获批，8 月 28 日飞抵吉达转车赴营地，9 月 1 日起任期 24 个月。" },
        { id: "ch2_s2_02", speaker: "li_wei", step: "战略意义", text: "Thank you. Could you share more about the project's strategic importance?", cn: "谢谢总监，能谈谈这个项目的战略意义吗？" },
        { id: "ch2_s2_03", speaker: "director_wang", step: "战略意义", text: "At 2.6 gigawatts, the Gulf Horizon Solar Park will be one of the world's largest single-site solar PV plants. It's a cornerstone of Saudi Vision 2030. For SinoPower, success here cements our position as the leading Chinese EPC contractor in the Middle East renewable-energy market.", cn: "2.6 GW 是全球最大单体光伏电站之一，也是沙特 2030 愿景的基石，将巩固 SinoPower 在中东新能源 EPC 市场的领军地位。" },
        { id: "ch2_s2_04", speaker: "mr_liu", step: "营地生活", text: "Li Wei, the site is 80 kilometers southeast of Jeddah in the desert. Summer temperatures exceed 50 degrees Celsius, and sandstorms are common March through May. You'll have a private room in the project camp with air conditioning. The camp has a canteen serving halal Chinese and international food, a gym, and a common room.", cn: "营地位于吉达东南 80 公里沙漠中，夏季超 50°C，3–5 月多沙尘暴。营地配有空调单人间、提供清真中餐和国际餐的食堂、健身房和活动室。" },
        { id: "ch2_s2_05", speaker: "li_wei", step: "网络通讯", text: "How is the Internet connection? I need a reliable connection for work and family.", cn: "营地网络怎么样？我工作和联系家人都需要稳定网络。" },
        { id: "ch2_s2_06", speaker: "mr_liu", step: "网络通讯", text: "Fiber-optic Wi-Fi throughout the camp. Be aware that some VoIP services are restricted in Saudi Arabia. Most of us use WeChat for family calls. For work, you'll have a company VPN. I recommend getting a local SIM card from STC or Mobily.", cn: "全营地光纤 Wi-Fi。注意沙特部分网络语音受限，大家多用微信联系家人，工作配公司 VPN，建议办理 STC 或 Mobily 当地手机卡。" },
        { id: "ch2_s2_07", speaker: "li_wei", step: "工作制与斋月", text: "What about the work schedule? I understand Saudi Arabia follows a Sunday-to-Thursday workweek. And during Ramadan?", cn: "工作时间怎么安排？我了解到沙特是周日至周四工作制，斋月期间呢？" },
        { id: "ch2_s2_08", speaker: "mr_liu", step: "工作制与斋月", text: "Correct. During summer, work typically starts at 5:30 a.m. and ends at 1:00 p.m. to avoid midday heat. Working patterns shift during Ramadan in Saudi Arabia. Team schedules will be adjusted accordingly, and all staff are expected to respect local social customs during this period.", cn: "没错。夏季通常早 5:30 到下午 1:00 以避开酷热；斋月期间会相应调整团队作息，全员须尊重当地习俗。" },
        { id: "ch2_s2_09", speaker: "ms_chen", step: "薪酬与保险", text: "Let me cover compensation details. Your base salary of RMB 18,000 continues to your Beijing account. The overseas allowance of USD 3,500 goes to your overseas card. Your medical insurance provides worldwide inpatient and outpatient coverage with direct billing. Emergency evacuation is covered under our corporate emergency evacuation policy.", cn: "薪酬方面：18,000 元基本工资发至北京账户，3,500 美元海外津贴发至海外卡；全球直付医疗险外加公司紧急撤离险全覆盖。" },
        { id: "ch2_s2_10", speaker: "li_wei", step: "现场安全", text: "What about safety on site? My family has some concerns.", cn: "现场安全如何？我家人有些担心。" },
        { id: "ch2_s2_11", speaker: "director_wang", step: "现场安全", text: "Makkah Province is one of the most stable regions in Saudi Arabia. The project is in a secure compound with controlled access. We have a full-time HSE team, and safety performance is monitored daily. The main risks are traffic accidents and heat-related illness — both manageable with precautions.", cn: "麦加省非常稳定，营地实行门禁封闭管理，配有专职 HSE 安全团队。主要风险是交通事故和高温中暑，做好防护完全可控。" },
        { id: "ch2_s2_12", speaker: "mr_liu", step: "外出纪律", text: "You cannot leave camp without authorization and a travel companion. Personal travel requires advance approval. This is standard company policy. Follow the rules and use common sense.", cn: "严禁未经批准或独自离开营地，个人出行需提前报批。遵守制度、保持常识。" },
        { id: "ch2_s2_13", speaker: "li_wei", step: "探亲与行李", text: "How does the family visit policy work? And what about luggage allowance?", cn: "家属探亲政策和行李额度是怎样的？" },
        { id: "ch2_s2_14", speaker: "ms_chen", step: "探亲与行李", text: "Family members are welcome to visit — we provide one round-trip economy ticket per family member per year, and visitors can stay in the project guesthouse up to two weeks. Submit visa requests six weeks in advance. For luggage, you get 40 kilograms checked on your outbound flight, plus one sea freight package up to one cubic meter.", cn: "每年为每位家属提供一张往返经济舱机票，可住项目招待所最长两周（签证提前 6 周申请）。行李配额为 40 公斤托运加 1 立方米海运包。" },
        { id: "ch2_s2_15", speaker: "director_wang", step: "出征寄语", text: "These next two years will challenge you in ways you cannot anticipate. The engineers who thrive overseas are not necessarily the most brilliant — they are the most adaptable, resilient, and willing to learn from people different from themselves. I believe you have those qualities.", cn: "未来两年将带来难以预料的挑战。在海外脱颖而出的工程师未必最聪明，而是适应力最强、最有韧性、最愿向不同文化学习的人。我相信你具备这些品质。" },
        { id: "ch2_s2_16", speaker: "li_wei", step: "表态启程", text: "Thank you all. I feel much more prepared. I'll review all documents and complete the pre-departure checklist this week.", cn: "谢谢各位！我心里踏实多了，本周就核对完所有文件并完成行前清单。" }
      ]
    },

    ch3_s1: {
      id: "ch3_s1",
      chapter: 3,
      title: "Scene: Initial Courtesy Visit to GHEDC, Riyadh",
      cnTitle: "场景：利雅得 GHEDC 礼节性商务拜访",
      location: "King Abdullah Financial District (KAFD), Riyadh · Saudi Arabia",
      banner: "assets/images/scene-riyadh-office.jpg",
      summary: "SinoPower 中东商务团队首次正式拜访沙特业主方 GHEDC 投资总监。品尝阿拉伯咖啡与椰枣破冰、以“垂直整合 + 沙漠经验 + 25 年长期承诺”赢得信赖，并敲定两周内召开技术研讨会。",
      participants: ["mr_al_saud", "zhang_wei", "li_ming", "mr_al_rashid"],
      keyTakeaways: [
        "4-Step Diplomacy: ① 传统咖啡与椰枣破冰 → ② 谦逊有力地展示核心资质 → ③ 对齐 2030 愿景与本地化制造 → ④ 敲定两周内技术研讨会。",
        "Saudi Etiquette: 长辈/高管进门起立、右手接咖啡与椰枣、善用阿语问候 (As-salamu alaykum / Ma'a as-salamah / Inshallah)。",
        "Winning Pitch: 不只拼低价，而是展示“垂直整合供应链 + 4 GW 西北沙漠经验 + 沙特本地组件厂”的长期战略合作！"
      ],
      lines: [
        { id: "ch3_s1_01", speaker: "mr_al_saud", step: "Step 1 · 迎宾与咖啡礼仪", text: "Mr. Zhang, Mr. Li, welcome to Riyadh. I'm Faisal Al-Saud, Executive Assistant to the Investment Director. How was your flight from Jeddah?", cn: "张先生、李先生，欢迎来到利雅得！我是投资总监执行助理费萨尔·阿勒沙特，从吉达飞过来一路顺利吗？" },
        { id: "ch3_s1_02", speaker: "zhang_wei", step: "Step 1 · 迎宾与咖啡礼仪", text: "Thank you, Mr. Al-Saud. The flight was smooth. We appreciate your hospitality on such short notice.", cn: "谢谢阿勒沙特先生，航程很顺利。非常感谢贵方在如此短的通知时间内热情接待。" },
        { id: "ch3_s1_03", speaker: "mr_al_saud", step: "Step 1 · 迎宾与咖啡礼仪", text: "Please take a seat. Mr. Al-Rashid will join us shortly. Would you like Arabic coffee? We roast our own beans in-house. These are Al-Qassim dates. Ah, here is Mr. Al-Rashid.", cn: "请坐，拉希德先生马上就到。要来一杯我们自烘的阿拉伯咖啡吗？这是卡西姆椰枣。啊，拉希德先生来了。" },
        { id: "ch3_s1_04", speaker: "mr_al_rashid", step: "Step 1 · 迎宾与咖啡礼仪", text: "As-salamu alaykum. Mr. Zhang, I presume? Welcome to GHEDC. I'm Abdullah Al-Rashid.", cn: "祝你们平安（阿语问候）。这位就是张先生吧？欢迎来到 GHEDC，我是阿卜杜拉·拉希德。" },
        { id: "ch3_s1_05", speaker: "zhang_wei", step: "Step 2 · 资质展示", text: "Wa alaykumu as-salam, Mr. Al-Rashid. It's a privilege to meet you. I'm Zhang Wei, Business Development Director at SinoPower Middle East. This is Li Ming, Business Development Manager.", cn: "也祝您平安，拉希德先生。很荣幸见到您！我是 SinoPower 中东商务开发总监张伟，这位是商务开发经理李明。" },
        { id: "ch3_s1_06", speaker: "mr_al_rashid", step: "Step 2 · 资质展示", text: "Welcome. I understand you delivered Phase Three of Sunspire Solar Park, Dubai?", cn: "欢迎。我了解到你们交付了迪拜 Sunspire 光伏园区三期项目？" },
        { id: "ch3_s1_07", speaker: "zhang_wei", step: "Step 2 · 资质展示", text: "Yes, a 900 megawatt installation with bifacial module technology — a landmark project for us in the GCC region. We're here to discuss the Gulf Horizon Solar Park project under NREP Round 3.", cn: "是的，采用双面组件技术的 900 MW 电站，是我们在海合会地区的标杆项目。今天专程前来探讨 NREP 第三轮下的海湾地平线光伏园区项目。" },
        { id: "ch3_s1_08", speaker: "mr_al_rashid", step: "Step 3 · 战略对齐", text: "Ah, Gulf Horizon Solar Park. 2.6 gigawatts, one of the largest single-site solar projects in the world, Inshallah. Let me explain how the setup works here: we own the plant and run the tender, and the electricity goes to the Kingdom's sole offtaker on a 25-year PPA. So — what sets SinoPower apart from other developers?", cn: "海湾地平线 2.6 GW，若真主意愿将成为全球最大单体光伏项目之一。我们拥有电站并主导招标，电力通过 25 年购电协议 (PPA) 售予王国唯一购电方。那么，SinoPower 与其他开发商相比有何独特优势？" },
        { id: "ch3_s1_09", speaker: "zhang_wei", step: "Step 3 · 战略对齐", text: "Three core strengths. First, vertical integration — we manufacture our own modules, trackers and inverters, giving us cost control, quality and supply chain security unmatched by EPC-only contractors. Second, desert expertise — over 4 gigawatts built in northwest China's deserts, conditions nearly identical to those at Gulf Horizon Solar Park. Third, long-term commitment — we build, operate and stay for the full 25-year lifecycle.", cn: "三大核心优势：第一，垂直整合——自产组件、跟踪支架和逆变器，保障成本、质量与供应链安全；第二，沙漠经验——在中国西北沙漠建有超 4 GW 电站，工况高度相似；第三，长期承诺——建设、运维并陪伴完整的 25 年生命周期。" },
        { id: "ch3_s1_10", speaker: "mr_al_rashid", step: "Step 3 · 战略对齐", text: "Vertical integration is compelling. We highly value supply chain resilience. How do you address local content requirements under Vision 2030?", cn: "垂直整合很有说服力，我们非常看重供应链韧性。你们如何满足“2030 愿景”下的本地化含量要求？" },
        { id: "ch3_s1_11", speaker: "zhang_wei", step: "Step 3 · 战略对齐", text: "We will set up a module assembly facility in Saudi Arabia — first for Gulf Horizon Solar Park, then for the wider NREP project pipeline. We've identified local partners and held preliminary talks with the Ministry of Investment. Our goal is not just to meet the threshold, but to develop the local solar manufacturing ecosystem.", cn: "我们计划在沙特建立组件组装厂，先服务海湾地平线，再辐射 NREP 后续项目，并已与沙特投资部初步接洽。目标不仅是达标，更是培育当地光伏制造生态。" },
        { id: "ch3_s1_12", speaker: "mr_al_rashid", step: "Step 3 · 战略对齐", text: "That's exactly the mindset we seek. Too many developers build and leave. We want partners who invest in the Kingdom's industrial base. Competition will be intense.", cn: "这正是我们寻找的格局！太多开发商建完就走，我们需要投资王国工业基础的伙伴。当然，竞争会非常激烈。" },
        { id: "ch3_s1_13", speaker: "zhang_wei", step: "Step 4 · 推进下一步", text: "We expect that for a project of this scale. We offer more than a competitive tariff — we offer a strategic partnership spanning from development through decades of operation.", cn: "这种体量的项目理应竞争激烈。我们提供的不止是有竞争力的电价，而是贯穿开发到数十年运维的战略伙伴关系。" },
        { id: "ch3_s1_14", speaker: "mr_al_rashid", step: "Step 4 · 推进下一步", text: "Well said. This is a partnership, not just procurement. Faisal will coordinate with Mr. Li to schedule a technical workshop within two weeks, Inshallah, covering grid code, land lease, financing and more. Today's meeting has laid a solid foundation.", cn: "说得好！这是伙伴关系而非简单采购。费萨尔将与李先生协调，两周内召开技术研讨会，涵盖电网规范、土地租赁与融资等议题。今天的会面打下了坚实基础。" },
        { id: "ch3_s1_15", speaker: "zhang_wei", step: "Step 4 · 礼貌道别", text: "Thank you for your time and openness. We respect GHEDC's vision for the energy transition, and would be honored to contribute through this project. Ma'a as-salamah, Mr. Al-Rashid.", cn: "感谢您的时间与坦诚。我们敬重 GHEDC 的能源转型愿景，非常荣幸能为项目贡献力量。祝您平安（阿语道别），拉希德先生。" },
        { id: "ch3_s1_16", speaker: "mr_al_rashid", step: "Step 4 · 礼貌道别", text: "Fi amanillah, Mr. Zhang. Safe travels.", cn: "愿真主保佑您，张先生。一路顺风！" }
      ]
    }
  },

  chapter1: {
    reversePyramid: [
      { id: "contact", title: "1. Contact & Career Objective", cn: "联系方式与职业目标", detail: "Name, title, contacts; state target position (Overseas PV Engineer) and Gulf Horizon Solar Park intent." },
      { id: "education", title: "2. Education", cn: "教育背景", detail: "MSc & BEng degrees, GPA (3.8/4.0), relevant PV/Grid coursework, National Scholarship." },
      { id: "skills", title: "3. Technical Skills", cn: "工程技能表", detail: "Categorized tables: PVsyst, ETAP, MATLAB/Simulink, Python, IEC 61215 / IEEE 1547 standards." },
      { id: "projects", title: "4. Project Experience", cn: "核心项目经历", detail: "Context, role, 3–4 bullets with past-tense action verbs + quantified outcomes (PR 83.8%, 6.2% error reduction)." },
      { id: "internships", title: "5. Professional Experience", cn: "企业实习经历", detail: "LONGi Green Energy R&D Intern — IEC 61215 testing on 200+ samples, 15% defect reduction." },
      { id: "certs", title: "6. Certifications & Languages", cn: "资质证书与语言", detail: "NABCEP PV Associate, IELTS 7.0, 120+ hours Arabic — key overseas advantages." },
      { id: "additional", title: "7. Additional Qualifications", cn: "海外适配加分项", detail: "NUS exchange semester, half-marathon PB 1:42:00 (desert physical resilience), EPC industry engagement." }
    ],
    bulletAB: [
      {
        topic: "校园光伏项目描述",
        weak: "I was on a team that built a solar system on the school roof. It worked okay and finished early.",
        strong: "Led a 5-person cross-disciplinary team through full-cycle design of a 500 kW rooftop PV system, delivering the complete design package 2 weeks ahead of schedule.",
        why: "用强动作动词 Led 开头，给出团队规模 (5-person)、装机容量 (500 kW) 和交付绩效 (2 weeks ahead of schedule)。"
      },
      {
        topic: "仿真与实测结果",
        weak: "Used PVsyst to simulate the solar plant and the measured result was very close to our simulation.",
        strong: "Modeled system performance in PVsyst (84.5% simulated PR); commissioned system achieved a first-month measured PR of 83.8% — within 0.7% of simulation.",
        why: "用具体指标 (84.5% vs. 83.8%, 0.7% deviation) 替代模糊形容词 'very close'，体现工程师的严谨验证能力。"
      },
      {
        topic: "硕士论文成果",
        weak: "My thesis used MATLAB to make desert solar sizing much better than traditional methods.",
        strong: "Validated MATLAB desert-PV optimization model against operational data from 3 plants in Qatar, UAE, and Morocco, demonstrating a 6.2% reduction in annual yield prediction error.",
        why: "注明验证数据源（3 个中东/北非实测电站）与准确的技术改进幅度（6.2% 预测误差降低）。"
      },
      {
        topic: "企业研发实习",
        weak: "Did an internship at LONGi where I tested solar panels and found a soldering problem.",
        strong: "Conducted IEC 61215 qualification tests on 8 prototype bifacial designs (200+ samples); identified a recurrent soldering defect via EL imaging, reducing defect rate by ~15%.",
        why: "点明国际标准 (IEC 61215)、检测手段 (EL imaging)、样本量 (200+) 及降缺陷收益 (15%)。"
      }
    ],
    bulletBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["DC/AC electrical architecture", "110 kW string inverter layout", "bifacial PV array configuration"],
          scale: ["a 500 kW campus rooftop PV system", "a 300 kW industrial solar plant", "utility-scale desert PV blocks"],
          tool: ["PVsyst and AutoCAD Electrical", "550 W bifacial mono-PERC modules", "ETAP and IEC 61215 standards"],
          result: ["a simulated Performance Ratio (PR) of 84.5%", "module mismatch loss under 1.2%", "35% DC cabling length reduction"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 5-person cross-disciplinary engineering team", "a 4-member electrical design squad", "a student renewable energy lab group"],
          deliverable: ["deliver full-cycle PV design and commissioning", "resolve rooftop shading and tilt-angle trade-offs", "produce IEC-compliant CAD drawings"],
          scope: ["from site assessment to grid connection", "within existing structural budget", "across 5 independent sub-arrays"],
          timeline: ["2 weeks ahead of schedule", "with 0.7% simulated-to-measured PR accuracy", "on time and under budget"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a MATLAB-based desert PV optimization framework", "a Python shading and soiling loss script", "a Simulink reactive power compensation model"],
          data: ["high-resolution weather and soiling-loss curves", "15 grid-integration fault scenarios", "temperature-dependent degradation profiles"],
          benchmark: ["operational data from 3 desert plants (Qatar, UAE, Morocco)", "conventional fixed-tilt sizing benchmarks", "IEEE 1547 grid-connection thresholds"],
          improvement: ["a 6.2% reduction in annual yield prediction error", "voltage deviation reduction from 8.2% to 4.1%", "12% faster energy-yield simulation turnaround"]
        }
      },
      Conduct: {
        formula: "Conducted [tests] per [standard] on [samples], [outcome].",
        slots: {
          tests: ["thermal cycling, damp-heat, and UV qualification tests", "IV-curve characterization and EL imaging", "flash testing and module defect diagnostics"],
          standard: ["IEC 61215 / 61730 protocols", "GB/T 19964 grid compliance standards", "SinoPower internal QA procedures"],
          samples: ["8 prototype bifacial designs (200+ samples)", "180+ commercial mono-PERC modules", "150+ pilot production PV panels"],
          outcome: ["identifying a soldering defect that cut defect rate by 15%", "saving RMB 500,000 in potential rework costs", "compiling full QA reports for R&D sign-off"]
        }
      },
      Collaborate: {
        formula: "Collaborated with [partners] to [objective], contributing to [outcome].",
        slots: {
          partners: ["senior R&D engineers at LONGi Solar", "civil and mechanical engineering teammates", "international lab researchers at NUS (India, Malaysia, Germany)"],
          objective: ["optimize backsheet material for bifacial modules", "balance structural roof loads with optimal tilt angles", "benchmark desert PV cooling strategies"],
          outcome: ["a 0.3% absolute module efficiency gain", "consensus on a budget-compliant 10-degree tilt design", "a manuscript prepared for Solar Energy journal"]
        }
      }
    },
    complianceJury: [
      { rule: "国际英文工程简历中，不应放置个人证件照、年龄、婚姻状况或政治面貌。", isCompliant: true, explain: "合规！国际 EPC 招聘遵循反歧视原则，避免无关个人信息。" },
      { rule: "将简历文件名保存为 `Resume_final_v3_修改版.docx` 并直接发给海外 HR。", isCompliant: false, explain: "违规！应导出为 1 页 PDF，规范命名为 `Li_Wei_Overseas_PV_Engineer_Resume.pdf`。" },
      { rule: "项目经历描述统一使用一般过去时强动作动词（Designed / Led / Validated），且每条至少带一个量化数字。", isCompliant: true, explain: "合规！过去时动作动词 + 量化指标是国际工程简历的黄金标准。" },
      { rule: "因为大二/应届生没有太多工作经历，可以把简历拉长到 3 页，详细写高中社团和兴趣爱好。", isCompliant: false, explain: "违规！应届生与在读理工科学生严格控制在 1 页纸，聚焦工程课程、实验项目与量化成果。" },
      { rule: "在 Additional Qualifications 中写入半马成绩 (1:42:00) 和 120 小时阿拉伯语学习，证明海外驻场体能与文化诚意。", isCompliant: true, explain: "合规！针对中东沙漠海外岗位，体能耐力与小语种学习是极强的差异化加分项。" },
      { rule: "求职信开头直接写 'Dear Sir/Madam, I want to apply for a job in your company'，不提具体项目名称。", isCompliant: false, explain: "违规！必须点明具体岗位（Overseas PV Engineer）和旗舰项目（Gulf Horizon Solar Park），展现诚意与调研深度。" }
    ],
    coverLetterParts: [
      { id: "intro", title: "1. Introduction", cn: "开篇立意", desc: "点明应聘岗位、投递渠道与核心匹配点，直接提及旗舰项目 Gulf Horizon Solar Park。" },
      { id: "body1", title: "2. Body 1 · Academic & Technical Fit", cn: "学术与技术契合", desc: "将学位、沙漠光伏论文成果与 PVsyst/ETAP/IEC 标准能力直接对接中东 45–55°C 工况痛点。" },
      { id: "body2", title: "3. Body 2 · Projects & Achievements", cn: "量化项目战绩", desc: "压缩版 STAR：500 kW 校园项目 PR 83.8% + 隆基实习降低 15% 焊接缺陷率。" },
      { id: "body3", title: "4. Body 3 · Overseas Motivation", cn: "海外派遣动机", desc: "120 小时阿语学习、雅思 7.0、NUS 跨文化交换经历、半马体能与 NABCEP 证书。" },
      { id: "conclusion", title: "5. Conclusion", cn: "致谢与邀约", desc: "重申加入 SinoPower 清洁能源使命的热情，礼貌请求面试机会并致谢。" }
    ],
    coverLetterPatterns: [
      { fn: "开篇点题 (Opening)", pattern: "I am writing to express my strong interest in the Overseas PV Engineer position through SinoPower's Campus Recruitment." },
      { fn: "痛点对齐 (Alignment)", pattern: "My MSc thesis directly addresses extreme desert temperatures (45–55°C) and high soiling rates, demonstrated by a 6.2% reduction in prediction error." },
      { fn: "标准与工具声明 (Evidence)", pattern: "I am proficient in PVsyst, ETAP, MATLAB/Simulink, and Python, and work to IEC 61215, IEC 61730, and IEEE 1547 standards." },
      { fn: "海外差异化优势 (Differentiation)", pattern: "What distinguishes my candidacy is my strong commitment to overseas engineering, evidenced by 120+ hours of Arabic study and a 3.5-month exchange at NUS." },
      { fn: "礼貌结尾 (Closing)", pattern: "I would welcome the opportunity to discuss how my qualifications can support the Gulf Horizon Solar Park project. Thank you for considering my application." }
    ],
    dilemmas: [
      {
        id: "d1",
        speaker: "director_wang",
        title: "危机 1：50°C 沙漠中的许可延误",
        scenario: "外派第 3 个月，沙特 8 月高温 50°C，你已连续 45 天没休假。负责协调许可的沙特同事 Khalid 连续三次延误截止期，把表亲私事排在 SinoPower 文件前面。你怎么办？",
        options: [
          { label: "A. 在周例会上当着中外同事的面直接点名批评 Khalid 失职，要求他立刻交出文件。", score: 20, feedback: "高风险！沙特商业文化极其看重面子 (Face-saving) 与关系 (Wasta)，当众羞辱会彻底毁掉互信，反而让审批更加停滞。" },
          { label: "B. 私下约谈，用中性语气询问“项目进度有风险，是否遇到什么阻碍？”，保住对方尊严；若仍无改善，则凭书面记录向上级升级处理。", score: 100, feedback: "满分应对！兼顾“尊重当地文化保全面子”与“守住项目节点留存证据”双原则，这正是李伟赢得王总监赞赏的核心策略。" },
          { label: "C. 为了不破坏关系，什么都不说，自己默默等他什么时候有空再办。", score: 35, feedback: "过度退让！关键路径上的许可延误会造成巨额工期损失，礼貌沟通与有据升级并不矛盾。" }
        ]
      },
      {
        id: "d2",
        speaker: "director_wang",
        title: "危机 2：赶工期时的安全捷径",
        scenario: "连续三周每天 12 小时高强度加班，关键设备延迟到货，项目经理刚严厉批评了团队。你路过现场时无意听到两名工人商量跳过一道安全检查程序来抢进度。你怎么做？",
        options: [
          { label: "A. 立即记录所听到的情况，并第一时间向现场安全官 (HSE) 和直属主管上报。", score: 100, feedback: "满分本能！王总监名言：'Safety is non-negotiable.' 任何工期压力都不能成为妥协安全红线的理由，一次安全事故的代价远高于延误。" },
          { label: "B. 大家太累了，只要不出事就行，先睁一只眼闭一只眼帮项目把进度赶回来。", score: 0, feedback: "触碰红线！在国际 EPC 工程中，隐瞒或纵容安全违规属于一票否决的重大事故隐患。" },
          { label: "C. 打算等下周项目周会时再顺便提一句，免得现在惹项目经理不高兴。", score: 25, feedback: "严重滞后！安全隐患必须即时阻断，绝不能拖延到下周。" }
        ]
      }
    ],
    cultureQuiz: [
      {
        question: "海外客户问：“为什么要选择中国 EPC 承包商？” 哪种回答最专业、最有说服力？",
        weak: "“Because Chinese companies are much cheaper and we work harder than everyone else.”",
        strong: "“Clients choose SinoPower for proven delivery at scale — 200+ GW across 80+ countries — and a vertically integrated supply chain that reduces both cost and schedule risks.”",
        principle: "数据胜于空洞口号（Data over bare declaration），强调规模交付力与垂直整合优势，而非单纯“低价/更拼”。"
      },
      {
        question: "面对外方对中国光伏电站质量的质疑，最佳回应方式是？",
        weak: "“Chinese quality is definitely the best in the world, you don't need to worry.”",
        strong: "“At the Gulf Horizon Solar Park, we operate under triple-compliance: Saudi regulations, IEC standards, and internal QA protocols, with independent third-party inspectors verifying every milestone.”",
        principle: "谦逊且有据（Humility with evidence）——用“三重标准合规 + 第三方独立检验”消除疑虑。"
      }
    ],
    vocab: [
      { id: "v1_01", en: "Performance Ratio (PR)", cn: "电站性能比", note: "衡量光伏电站实际发电量与理论发电量比值的核心指标（如 83.8%）" },
      { id: "v1_02", en: "Bifacial Gain", cn: "双面发电增益", note: "双面组件利用地面反射光带来的额外发电增益（通常 8–10%）" },
      { id: "v1_03", en: "Temperature Derating", cn: "温度降额", note: "沙漠高温下电池片温度升至 75–85°C 导致的发电功率下降" },
      { id: "v1_04", en: "Soiling Losses", cn: "积灰损耗", note: "沙尘覆盖光伏板导致的发电量衰减，需定期清洗" },
      { id: "v1_05", en: "STAR Method", cn: "STAR 行为面试法", note: "Situation, Task, Action, Result — 结构化回答工程项目经历" },
      { id: "v1_06", en: "Quantified Achievements", cn: "量化成就", note: "用百分比、兆瓦数、工期天数等具体数字证明工程贡献" },
      { id: "v1_07", en: "Cross-Cultural Adaptation", cn: "跨文化适应", note: "在海外多元文化工程团队中调整沟通与工作方式的能力" },
      { id: "v1_08", en: "Overseas Assignment", cn: "海外派遣", note: "赴境外工程项目现场的长期驻派岗位，含轮休与海外津贴" }
    ]
  },

  chapter2: {
    procedures: [
      { step: "01", track: "domestic", title: "Reporting & Documentation", cn: "入职报到与签约", time: "Day 1", desc: "身份核验、入职体检、签署劳动合同、领取工牌与系统权限。", docs: "Employment contract, Employee ID card" },
      { step: "02", track: "domestic", title: "Company Orientation", cn: "三天企业文化培训", time: "Days 1–3", desc: "学习 SinoPower 自 1950s 起的发展史、80+ 国 200+ GW 版图、四大核心价值观（诚信、创新、合作、共赢）。", docs: "Orientation handbook, Confidentiality agreement" },
      { step: "03", track: "domestic", title: "Department & Mentor Allocation", cn: "部门分配与导师结对", time: "Week 1", desc: "正式分配至海外事业部中东非洲部，结对 12 年经验资深工程师刘文军为企业导师。", docs: "Mentor assignment letter, Probation development plan" },
      { step: "04", track: "domestic", title: "Technical Onboarding", cn: "两周技术标准研读", time: "Weeks 2–3", desc: "系统研读内部技术标准、设计规范、QA 体系以及 Gulf Horizon Solar Park 项目简报包。", docs: "Technical standards reading log, Briefing pack record" },
      { step: "05", track: "overseas", title: "Overseas Assignment Preparation", cn: "海外派遣审批与确认函", time: "Week 4", desc: "提交派遣申请并获批，签收具有法律约束力的《海外派遣确认函》及办理沙特工作签证。", docs: "Overseas assignment confirmation letter, Work visa application" },
      { step: "06", track: "overseas", title: "Pre-Departure Clearance", cn: "行前清关与安全免疫", time: "Weeks 5–6", desc: "出境体检、沙特必打疫苗（流脑、甲乙肝、伤寒、流感）、全球医疗与撤离险、HSE 安全与文化培训。", docs: "Medical clearance, Vaccination record, Insurance policy, Visa" }
    ],
    letterSections: [
      {
        id: "sec1",
        tag: "Issuer & Ref",
        title: "发函方与文号 (Ref. OV-2025-AES-047)",
        content: "SinoPower Overseas Business Department · No. 16 Fuxingmen North Street, Beijing 100045 | Date: July 15, 2025 | TO: Mr. Li Wei (ID: PC-2025-NE-089)",
        insight: "正式派遣函必须包含完整的发函部门地址、唯一追踪文号 (Reference No.) 和员工工号，确保档案可追溯。"
      },
      {
        id: "sec2",
        tag: "2.1.1 Assignment",
        title: "派遣岗位与任期详情",
        content: "Project: Gulf Horizon Solar Park (2.6 GW), Makkah Province, Saudi Arabia | Position: Overseas PV Engineer (Level P2) | Duration: 24 months, commencing September 1, 2025.",
        insight: "用表格清晰列明项目名称、职级、汇报对象与精确起止日期，避免口头约定带来的歧义。"
      },
      {
        id: "sec3",
        tag: "2.1.2 Compensation",
        title: "薪酬、津贴与全球保障",
        content: "Base salary: RMB 18,000/month (Chinese account) | Overseas allowance: USD 3,500/month (overseas card) | Housing: Single AC room in camp | Flights: 2 round-trip/yr | Home leave: 30 days/yr | Medical: USD 2M limit + Emergency evacuation.",
        insight: "金额精确到币种与发放账户，明确写出探亲假天数、机票次数与 200 万美元全球医疗险额度。"
      },
      {
        id: "sec4",
        tag: "2.1.3 Scope",
        title: "工作职责与汇报线",
        content: "Review engineering drawings for 2.6 GW solar plant; commissioning support for 380 kV substation & MV collection; coordinate with Saudi Electricity Company on grid connection; strict HSE compliance. Solid line to PM, dotted line to Beijing Technical Center.",
        insight: "学会区分实线汇报 (direct reporting) 与虚线汇报 (dotted-line reporting)——海外工程师常见双线协同架构。"
      },
      {
        id: "sec5",
        tag: "2.1.5 Conditions",
        title: "生效前提与通用条款",
        content: "Subject to Saudi work visa & Iqama issuance; mandatory pre-departure training completed by Aug 20, 2025; company reserves the right to recall with 30 days' written notice.",
        insight: "高频法律英文句式：`is subject to...`（以……为前提）、`reserves the right to...`（保留……权利）。"
      },
      {
        id: "sec6",
        tag: "2.1.6 Signatures",
        title: "双向签字与附件清单",
        content: "Dual signature lines (Wang Haifeng, Director + Li Wei) | Enclosures: Benefits Summary, Project Overview, Saudi Living Guide, Emergency Contact Directory.",
        insight: "双方签字使派遣函成为劳动合同的正式补充协议，附件清单 (Enclosures) 确保双方确认配套资料无遗漏。"
      }
    ],
    clauseMatches: [
      { fn: "正式派遣通知 (Formal notification)", pattern: "We are pleased to formally confirm your assignment to the Gulf Horizon Solar Park in Saudi Arabia, effective September 1, 2025." },
      { fn: "薪酬条款约定 (Term stipulation)", pattern: "Your base salary shall be RMB 18,000 per month, payable to your designated domestic account, plus a USD 3,500 monthly overseas allowance." },
      { fn: "生效前提条件 (Conditionality)", pattern: "This assignment is subject to the issuance of your Saudi work visa and Iqama and completion of all mandatory pre-departure training." },
      { fn: "签字确认指令 (Action request)", pattern: "Please sign and return one copy of this letter by July 22, 2025 to confirm your acceptance." }
    ],
    expatCurve: [
      { phase: "Phase 1 · 蜜月期 (Honeymoon)", duration: "前 4–8 周", mood: "兴奋 · 好奇 · 充满干劲", color: "#34d399", desc: "初到沙特被 2.6 GW 沙漠超级工程的宏伟规模震撼，对异国文化和营地生活充满新鲜感。", tip: "趁精力充沛，从第 1 天就开始结交中外同事，建立规律运动习惯。" },
      { phase: "Phase 2 · 文化休克期 (Culture Shock)", duration: "第 2–6 个月", mood: "挫败 · 孤独 · 思乡", color: "#f87171", desc: "50°C 酷热、语言文化差异、高语境间接沟通和远离亲友会引发低谷——这是完全正常的心理过程。", tip: "每周固定和家人视频，向导师刘工倾诉，坚持跑步与反思日志，不要硬扛。" },
      { phase: "Phase 3 · 深度适应期 (Adaptation)", duration: "第 6–18 个月", mood: "胜任 · 友谊 · 国际自信", color: "#fbbf24", desc: "读懂当地工作节奏与商务默契，收获跨国真挚友谊，工程能力与跨文化领导力实现质的飞跃。", tip: "记录海外项目复盘，为晋升团队负责人或助理项目经理蓄力！" }
    ],
    saudiQuiz: [
      {
        q: "沙特的标准工作周和休息日是怎样的？",
        options: ["周一至周五工作，周六周日休息", "周日至周四工作，周五为主麻日（神圣礼拜日），周六休息", "周六至周三工作，周四周五休息"],
        answer: 1,
        explain: "沙特采用周日至周四工作制（Sunday–Thursday），周五为宗教礼拜日，周六休息。夏季现场常早 5:30 开工、13:00 结束以避开正午 50°C 酷热。"
      },
      {
        q: "抵达沙特后，雇主必须在多少天内为你办理居留许可 (Iqama)？",
        options: ["90 天内（配合 Qiwa 平台电子工作许可）", "365 天内", "无需办理，持旅游签即可长期驻场"],
        answer: 0,
        explain: "初始工作签证 (Work Visa) 通常有效期约 90 天，抵沙后雇主必须在 90 天内为你办理实体 Iqama 居留卡及 Qiwa 电子工作许可。"
      },
      {
        q: "在沙特商务与日常沟通中，以下哪项属于“绝对红线”？",
        options: ["用阿拉伯语说 As-salamu alaykum 问好", "随身携带酒类或猪肉制品入境沙特", "接受当地同事递来的阿拉伯咖啡 (Ghawa) 和椰枣"],
        answer: 1,
        explain: "沙特严格执行清真饮食规范且绝对禁止携带酒精——违者面临监禁与驱逐出境的严厉惩罚！"
      },
      {
        q: "当沙特商业伙伴在会议中微笑着说 “We will see” 时，通常意味着什么？",
        options: ["已经完全同意，明天就签合同", "高语境委婉拒绝或仍有顾虑，直接逼问会伤害关系", "听不懂英文在敷衍"],
        answer: 1,
        explain: "沙特属于高语境、关系驱动型文化，委婉回避往往意味着“不”或“还需要时间建立信任”，切忌步步紧逼。"
      }
    ],
    vocab: [
      { id: "v2_01", en: "Onboarding", cn: "入职融入培训", note: "涵盖国内企业文化/技术研读与海外行前准备的双轨流程" },
      { id: "v2_02", en: "Probation Period", cn: "试用期", note: "通常 3–6 个月，配有导师与季度绩效考核" },
      { id: "v2_03", en: "Overseas Allowance", cn: "海外津贴", note: "除国内基本工资外的驻外专项补贴（如 USD 3,500/月）" },
      { id: "v2_04", en: "Iqama", cn: "沙特居留许可卡", note: "抵达沙特 90 天内由雇主办理的合法居留身份证件" },
      { id: "v2_05", en: "Emergency Evacuation", cn: "紧急医疗撤离险", note: "海外高危/偏远项目必备的企业级应急保障条款" },
      { id: "v2_06", en: "Wasta", cn: "人脉与互惠关系", note: "中东商业社会核心概念，资深本地协调人 (Mandoob) 能极大加速审批" },
      { id: "v2_07", en: "Pre-Departure Briefing", cn: "行前简报会", note: "出发前 2–3 周由总监、HR 与导师联合召开的出征交底会" },
      { id: "v2_08", en: "Home Leave", cn: "探亲假", note: "海外外派员工每年享有的带薪回国休假及往返机票福利" }
    ]
  },

  chapter3: {
    pipeline: [
      { step: "01", title: "Market Research & Intelligence", cn: "市场情报研判", desc: "追踪沙特国家可再生能源计划 (NREP) 招标公告、本地化法规与主权基金融资渠道。", doc: "Market Analysis Report" },
      { step: "02", title: "Initial Developer Approach", cn: "业主初访与破冰", desc: "向开发商 GHEDC 发送正式拜访函，准备阿英双语资质手册，由 BD 总监带队礼节性拜访。", doc: "Bilingual Company Credentials" },
      { step: "03", title: "Preliminary Feasibility", cn: "初步可行性评估", desc: "快速测算场址光照条件、技术路线与平准化度电成本 (LCOE)，识别核心风险。", doc: "Preliminary Feasibility Note" },
      { step: "04", title: "NDA Execution", cn: "签署保密协议", desc: "双方签署保密协议 (NDA)，业主释放详细技术与商业项目资料包供深度评估。", doc: "Signed NDA & Project Info Pack" },
      { step: "05", title: "LOI Signing & Joint Work Plan", cn: "签署合作意向函与工作计划", desc: "签署无约束力但极具商业分量的意向函 (LOI)，约定 90 天优先谈判期并成立联合工作组。", doc: "Signed LOI & Joint Work Plan" }
    ],
    loiFramework: [
      { part: "Part 1 · Background", cn: "背景与依据", clause: "SinoPower has reviewed publicly available project information, including the NREP Round 3 announcement dated 10 August 2025 published by GHEDC regarding the 2.6 GW Gulf Horizon Solar Park.", tip: "引用具体公告日期、项目容量与沙特 2030 愿景，证明诚意与专业调研。" },
      { part: "Part 2 · Expression of Intent", cn: "正式合作意向与资质", clause: "SinoPower hereby expresses its genuine and serious intent to cooperate with GHEDC, grounded in 10+ GW utility-scale PV delivery, in-house manufacturing, desert expertise, and competitive financing.", tip: "坚定清晰地表达意愿，并用 4 条量化资质背书，不卑不亢。" },
      { part: "Part 3 · Scope of Cooperation", cn: "合作范围界定", clause: "Proposed BOO (Build-Own-Operate) model encompassing: (i) Full 2.6 GW EPC with bifacial modules & single-axis trackers; (ii) Saudi SPV establishment; (iii) 25-year PPA financing; (iv) Long-term O&M.", tip: "采用 (i)(ii)(iii)(iv) 编号条理化呈现，越具体越有可信度。" },
      { part: "Part 4 · Commitments & Rules", cn: "保密、非约束性与排他期", clause: "NDA (Ref: SP-ME/NDA/2025-0891) remains legally binding; LOI itself is non-binding good-faith intent; 90-day preferred negotiation period; governed by laws of Saudi Arabia.", tip: "商业护城河条款：明确区分“保密条款有法律约束力”与“主体意向无强制法律约束力”。" },
      { part: "Part 5 · Next Steps & Action", cn: "带时间节点的下一步行动", clause: "Joint Working Group within 14 days; Kick-off meeting in Riyadh by Oct 30, 2025; Site visit Nov 5–10; Preliminary proposal within 60 days.", tip: "拒绝空泛客套！给出精确到天的会议、踏勘和标书提交时间表。" }
    ],
    indoLOIBuilder: {
      project: "Terra Arc High-Speed Corridor (Jakarta — West Java, Indonesia)",
      recipient: "Mr. Budi Santoso, Project Director, PT Terra Arc Rail Indonesia (PT TARI)",
      ref: "SP-SEA/LOI/2025-0116 | NDA Ref: SP-SEA/NDA/2025-0092 (Oct 12, 2025)",
      options: {
        opening: [
          "Following our productive courtesy visit on October 20, 2025 and technical alignment workshop on November 3, 2025, SinoPower Southeast Asia Regional Office is pleased to formally express its serious intent to cooperate with PT TARI on the Terra Arc High-Speed Corridor.",
          "Hi Mr. Budi, we really liked visiting Jakarta last month and hope we can build the high-speed train for you."
        ],
        scope: [
          "SinoPower proposes full EPC delivery plus 10-year O&M services, encompassing civil works, ballastless track laying, 350 km/h high-speed EMU sets, CBTC signaling systems, and structured local technology transfer.",
          "We will supply fast trains and build tracks, details to be decided later."
        ],
        commitment: [
          "All exchanged technical data shall remain strictly confidential under NDA Ref. SP-SEA/NDA/2025-0092. While this LOI constitutes a non-binding expression of good-faith intent, we propose a 90-calendar-day exclusive negotiation period.",
          "This letter forces both sides to sign a binding contract immediately without any confidentiality rules."
        ],
        action: [
          "We propose establishing a Joint Working Group within 14 days and committing to submit a comprehensive preliminary technical-commercial proposal within 60 days of LOI execution.",
          "Please call us whenever you feel ready to talk again."
        ]
      }
    },
    saudiEtiquetteQuiz: [
      {
        q: "在利雅得拜访 GHEDC 业主方时，主人递来阿拉伯咖啡 (Ghawa) 和椰枣，正确的礼仪是？",
        options: ["用左手接过并立刻打开 PPT 报价", "用右手接过咖啡和椰枣，先进行温暖的关系寒暄，切忌急于切入商业推销", "礼貌拒绝以示专业严谨"],
        answer: 1,
        explain: "沙特商务礼仪中务必使用右手接取食物和饮品；前期寒暄与咖啡礼仪是建立互信的关键，切忌显得过于急功近利。"
      },
      {
        q: "当投资总监 Mr. Al-Rashid 步入会议室时，中企代表团应该？",
        options: ["保持就座微笑点头即可", "全体起立致意，用礼貌的阿语问候 (Wa alaykumu as-salam) 回应，并在对方发言时绝不打断", "立刻递交名片并要求当场签字"],
        answer: 1,
        explain: "起立迎接资深人士、善用当地问候语、不打断长辈发言是沙特高层会晤的基本礼节。"
      },
      {
        q: "为什么 Zhang Wei 的回答能瞬间打动 Mr. Al-Rashid？",
        options: ["承诺价格比所有欧洲对手低一半", "提出在沙特建本地组件组装厂，呼应 2030 愿景的本地化制造生态，而非“建完就走”", "说自己非常喜欢利雅得的天气"],
        answer: 1,
        explain: "Mr. Al-Rashid 明确表示：“太多开发商建完就走，我们需要投资王国工业基础的长期战略伙伴。”"
      }
    ],
    indonesiaGuide: [
      { icon: "🌋", title: "工程地质环境", en: "Ring of Fire Terrain", desc: "印尼地处环太平洋火山带，雅加达沿海平原软土压缩性高、地震活动频繁，高铁桥梁与无砟轨道抗震设计至关重要。" },
      { icon: "🤝", title: "和谐与协商文化", en: "Rukun & Musyawarah", desc: "极度重视和谐 (Rukun) 与集体协商 (Musyawarah)。直接对抗被视为粗鲁；对方说 'nanti saya pikirkan'（我再想想）往往表示有顾虑，需私下温和沟通。" },
      { icon: "👔", title: "敬语与层级尊重", en: "Bapak & Ibu", desc: "称呼资深男性用 Bapak + 名字，女性用 Ibu + 名字。会议中最高级别领导通常最后发言，一锤定音。" },
      { icon: "⏱️", title: "弹性时间观", en: "Jam Karet (Rubber Time)", desc: "非正式或本地会议可能延迟 15–30 分钟开始。建议自己始终守时树立专业标杆，但日程安排留足缓冲，通过人际渠道温和催办。" },
      { icon: "🛂", title: "签证与居留合规", en: "VITAS → KITAS", desc: "外籍工程师通常持雇主担保的 VITAS 入境，抵达后 30 天内必须转换为有限居留证 KITAS (Kartu Izin Tinggal Terbatas)。" },
      { icon: "🗣️", title: "实用印尼语破冰", en: "Bahasa Indonesia", desc: "Selamat pagi（早上好）、Terima kasih（谢谢）、Permisi（打扰了/借过）、Maaf（抱歉）——哪怕说几句也能瞬间拉近距离！" }
    ],
    vocab: [
      { id: "v3_01", en: "Letter of Intent (LOI)", cn: "合作意向函", note: "项目初期正式表达合作意愿、界定范围与排他期的关键商务文件" },
      { id: "v3_02", en: "Non-Disclosure Agreement (NDA)", cn: "保密协议", note: "交换敏感技术与商业项目资料前必须签署的具法律约束力协议" },
      { id: "v3_03", en: "LCOE (Levelized Cost of Energy)", cn: "平准化度电成本", note: "衡量光伏等发电项目全生命周期每度电综合成本的核心经济指标" },
      { id: "v3_04", en: "BOO (Build-Own-Operate)", cn: "建设-拥有-运营模式", note: "开发商负责投资、建设并长期拥有及运营电站的国际项目模式" },
      { id: "v3_05", en: "PPA (Power Purchase Agreement)", cn: "购电协议", note: "电站与购电方签署的长期售电合同（如沙特 25 年 PPA）" },
      { id: "v3_06", en: "Vertical Integration", cn: "垂直整合", note: "自产组件、支架与逆变器的全产业链能力，保障质量与供应链韧性" },
      { id: "v3_07", en: "Tariff (Power Sector)", cn: "上网电价", note: "在电力工程语境中指“电价”，而非海关“关税”！" },
      { id: "v3_08", en: "Due Diligence", cn: "尽职调查", note: "项目投资与投标前对技术、法律、财务和场址风险的全面核查" }
    ]
  }
};
