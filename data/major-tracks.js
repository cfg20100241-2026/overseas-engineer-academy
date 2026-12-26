// =========================================================================
// 5 Engineering Major Tracks — Calibrated for Sophomore STEM Students
// & Foreign-Language Faculty Guidance (Common Core + Accessible Major Tracks)
// =========================================================================

window.MAJOR_TRACKS = {
  energy: {
    id: "energy",
    icon: "⚡",
    shortName: "电气能源类",
    name: "电气与能源动力类",
    enName: "Electrical, Power & Energy Systems",
    classes: "电气 · 电网 · 储能 · 能源 · 能动 · 应物",
    targetRole: "Junior Overseas PV & Electrical Engineer",
    cvSkills: "MATLAB/Simulink, AutoCAD Electrical, PVsyst (Beginner), Python, MS Excel · Basic Standards: IEC 61215, GB/T 19964",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a campus solar-panel circuit layout", "a small DC-AC inverter model", "a basic energy-storage simulation"],
          scale: ["a 500 kW campus rooftop PV project", "a sophomore renewable energy lab course", "a student energy-saving competition"],
          tool: ["MATLAB/Simulink and AutoCAD", "PVsyst and MS Excel", "Python data analysis"],
          result: ["a simulated Performance Ratio (PR) of 84.5%", "12% lower power loss in testing", "full completion 1 week ahead of deadline"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person sophomore lab team", "a 5-member electrical design group", "a student innovation competition squad"],
          deliverable: ["build and test a solar charging prototype", "compare 3 panel tilt-angle options in Excel", "prepare clear bilingual circuit diagrams"],
          scope: ["from circuit simulation to lab testing", "within our course budget", "with zero safety errors"],
          timeline: ["1 week ahead of schedule", "winning 2nd Prize in the university contest", "achieving 96% test accuracy"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a MATLAB solar-output calculation script", "an Excel energy-loss comparison sheet", "a Simulink voltage-stability model"],
          data: ["local sunlight and temperature data", "lab voltage and current measurements", "desert heat-derating curves"],
          benchmark: ["standard room-temperature lab values", "textbook efficiency formulas", "previous student team baselines"],
          improvement: ["a 6.2% reduction in prediction error", "15% faster data processing", "clearer charts for team decisions"]
        }
      }
    },
    rewriteExercise: {
      title: "⚡ 电气/能源类专属改写：大二校园光伏小实验",
      weakDraft: "I joined a solar energy project at school. I used MATLAB to test some batteries and solar panels. It worked well and saved electricity.",
      facts: "Campus solar + battery lab project · team of 4 · simulation lead · MATLAB & Excel · reduced simulated power loss by 15% · finished 1 week early.",
      scaffold: "Led a [4]-person team to simulate a [campus solar + battery] system using [MATLAB and Excel], reducing simulated power loss by [15%] and finishing [1 week] ahead of schedule.",
      modelAnswer: "Led a 4-person sophomore team to simulate a campus solar and battery system using MATLAB and Excel, reducing simulated power loss by 15% and delivering the final report 1 week ahead of schedule."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "In a 50°C Saudi desert, high heat and sand dust affect solar panels. As an Electrical/Energy student, what two simple ways would you suggest to keep power output stable?",
        cnHint: "不需要深奥公式！用大二常识答两点即可：① 定期清洗沙尘（cleaning dust）；② 选耐高温材料或加散热/通风设计（heat-resistant design & cooling）。",
        keywords: ["high heat", "clean dust", "cooling", "stable output"],
        frame: "In a 50°C desert, high heat and dust are big problems for solar panels. First, we should [schedule regular cleaning to remove dust]. Second, we can [use heat-resistant components and better airflow for cooling] to keep power output stable.",
        model: "In a 50-degree desert, high heat and dust are big problems for solar panels. First, we should schedule regular cleaning to remove sand and dust. Second, we can choose heat-resistant cables and leave enough airflow for cooling, which keeps the power output stable."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "As a junior engineer working near high-voltage equipment for the first time, what two safety habits will you always follow on site?",
        cnHint: "强调两点常识即可：① 戴好绝缘防护装备 (PPE)；② 不懂就先问导师、绝不私自操作断电/通电开关。",
        keywords: ["safety gear (PPE)", "ask my mentor", "never take shortcuts", "check power off"],
        frame: "When working near electrical equipment, safety always comes first. First, I will always [wear proper PPE and check that power is off]. Second, if I am unsure about anything, I will [ask my mentor instead of taking shortcuts].",
        model: "When working near electrical equipment, safety always comes first. First, I will always wear proper PPE and double-check that the power is turned off. Second, if I am unsure about any step, I will ask my mentor immediately instead of taking shortcuts."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "Why is clean solar energy so important for Saudi Arabia's future, and how can young Chinese engineers help?",
        cnHint: "结合“阳光充足 + 2030 愿景绿色转型 + 中国团队有大型光伏经验并愿意共同合作”来回答。",
        keywords: ["abundant sunlight", "Vision 2030", "clean energy", "cooperation"],
        frame: "Saudi Arabia has [abundant sunlight], so solar power fits [Vision 2030] perfectly. As young Chinese engineers, we bring [practical renewable-energy skills] and look forward to [long-term cooperation] with local colleagues.",
        model: "Saudi Arabia has abundant sunlight, so solar power fits Vision 2030 perfectly. As young Chinese engineers, we bring practical training in renewable energy and look forward to working closely with local colleagues for long-term green cooperation."
      }
    },
    vocab: [
      { en: "Power Output", cn: "发电输出功率", note: "衡量光伏板或发电机实际发了多少电的基础高频词" },
      { en: "Energy Storage", cn: "储能系统", note: "把白天多余的太阳能存起来供晚上使用的技术" },
      { en: "Circuit Diagram", cn: "电路图", note: "大二电气/能源学生最常画、最常读的基础工程图纸" },
      { en: "Voltage Drop", cn: "电压降 / 压降", note: "电线太长或太热时电压变低的现象，沙漠电站要尽量减小它" }
    ]
  },

  mech: {
    id: "mech",
    icon: "⚙️",
    shortName: "机械智造仪器类",
    name: "机械、智造、车辆与仪器类",
    enName: "Mechanical, Smart Mfg, Automotive & Instrumentation",
    classes: "机械 · 机卓 · 智造 · 车辆 · 测控仪器 · 力学",
    targetRole: "Junior Overseas Mechanical & Instrumentation Engineer",
    cvSkills: "SolidWorks, AutoCAD, MATLAB, C/Python, Basic Sensor Testing · Standards: ISO 9001, Engineering Drawing GB/ISO",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a solar-panel support bracket", "a small dust-cleaning robot frame", "a temperature & vibration sensor stand"],
          scale: ["a sophomore CAD design course", "a 4-person robotics competition", "a campus renewable energy model"],
          tool: ["SolidWorks and AutoCAD", "3D printing and basic stress checks", "Arduino/LabVIEW sensor testing"],
          result: ["a 12% lighter structure with good strength", "smooth assembly with zero part errors", "accurate sensor readings within ±1%"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person mechanical design team", "a 3-member sensor-testing lab group", "a sophomore smart-car competition team"],
          deliverable: ["draw 3D parts and build a working prototype", "test motor heat and stability in the lab", "write a clear English test report"],
          scope: ["from 3D modeling to final assembly", "within our RMB 500 lab budget", "passing all instructor checks"],
          timeline: ["5 days ahead of deadline", "winning 2nd Prize on campus", "reducing assembly time by 20%"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a 3D CAD assembly model", "a simple sensor calibration checklist", "a lightweight bracket redesign"],
          data: ["wind-load and material weight figures", "lab temperature and angle measurements", "test-run vibration logs"],
          benchmark: ["our original heavy design", "manual measurement readings", "course accuracy targets"],
          improvement: ["15% less material cost", "faster daily equipment inspection", "higher reliability during long test runs"]
        }
      }
    },
    rewriteExercise: {
      title: "⚙️ 机械/智造/仪器类专属改写：大二 CAD 支架与测控课程设计",
      weakDraft: "I designed a mechanical bracket in SolidWorks for a school project. We also tested some sensors in the lab and made the machine lighter and better.",
      facts: "Solar-panel support bracket · SolidWorks & AutoCAD · team of 4 · reduced part weight by 12% while keeping strength · tested angle sensor with ±1° accuracy.",
      scaffold: "Designed a [solar-panel support bracket] in [SolidWorks and AutoCAD] with a [4]-person team, reducing weight by [12%] and testing angle sensors to [±1°] accuracy.",
      modelAnswer: "Designed a solar-panel support bracket in SolidWorks and AutoCAD as part of a 4-person sophomore team, reducing part weight by 12% while verifying angle-sensor accuracy within ±1°."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "In the Saudi desert, strong wind and fine sand can damage moving mechanical parts and sensors. What two simple ideas would you use to protect them?",
        cnHint: "用大二机械/测控常识答两点即可：① 做好防尘密封壳 (dust-proof cover)；② 定期检查紧固件并清洁润滑 (regular check & cleaning)。",
        keywords: ["dust-proof cover", "strong wind", "regular check", "reliable"],
        frame: "In the desert, wind and sand are tough on machines. First, I would add a [dust-proof cover] to keep fine sand out of motors and sensors. Second, I would do [regular checks on bolts and moving parts] to keep everything safe and reliable.",
        model: "In the desert, wind and sand are tough on mechanical parts. First, I would use a tight dust-proof cover to keep fine sand out of motors and sensors. Second, I would schedule regular checks on bolts and moving parts so the equipment stays safe and reliable."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "Before using a new machine or testing instrument at an overseas site, what will you check first?",
        cnHint: "答两点最实用的习惯：① 看英文说明书和安全标签；② 先检查外观有无运输损坏并做一次校准测试。",
        keywords: ["user manual", "transit damage", "calibration", "safety check"],
        frame: "Before using any new equipment on site, I will first [check for shipping damage and read the English safety manual]. Next, I will [run a quick calibration test] with my mentor to make sure the readings are accurate.",
        model: "Before using any new machine on site, I will first inspect it for shipping damage and read the English safety manual carefully. Next, I will run a quick calibration check with my mentor to make sure all readings are accurate."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "Why do international clients value Chinese mechanical equipment and engineering teams?",
        cnHint: "用“质量稳定 + 性价比高 + 现场售后服务响应快、愿意培训当地技师”来谦逊作答。",
        keywords: ["reliable quality", "cost-effective", "fast support", "local training"],
        frame: "International clients choose Chinese teams because our equipment offers [reliable quality and strong cost-performance]. More importantly, we provide [fast on-site support] and [train local technicians] to maintain the machines together.",
        model: "International clients choose Chinese teams because our equipment combines reliable quality with strong cost-performance. More importantly, we provide fast on-site technical support and work with local technicians to maintain the equipment over the long term."
      }
    },
    vocab: [
      { en: "3D CAD Model", cn: "三维计算机辅助设计模型", note: "用 SolidWorks/AutoCAD 画出的立体零件图，大二最熟悉的核心词" },
      { en: "Dust-Proof Seal", cn: "防尘密封结构", note: "防止沙特沙尘进入电机和仪器的关键防护部件" },
      { en: "Calibration", cn: "仪器校准 / 标定", note: "让传感器和测量工具读数准确无误的日常必做步骤" },
      { en: "Prototype Testing", cn: "样机测试", note: "在大规模制造前先做出样品检验强度和性能的环节" }
    ]
  },

  civil: {
    id: "civil",
    icon: "🏗️",
    shortName: "土木建造工管类",
    name: "土木、建造、水利与工程管理类",
    enName: "Civil, Smart Construction, Hydrology & Project Mgmt",
    classes: "土木 · 智建 · 建筑 · 城地 · 水文 · 工管 · 工卓 · 工程",
    targetRole: "Junior Overseas Civil, BIM & Project Coordination Engineer",
    cvSkills: "AutoCAD, Revit (BIM), MS Project / Excel Scheduling, Basic Surveying · Standards: ISO Safety & Quality Rules",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a 3D campus building BIM model", "a simple site drainage layout", "a construction timeline and budget sheet"],
          scale: ["a sophomore civil engineering course", "a 5-person BIM student competition", "a model overseas worker camp"],
          tool: ["Revit BIM and AutoCAD", "MS Excel and Gantt charts", "basic surveying instruments"],
          result: ["finding 18 drawing errors before building", "a clear 10-week schedule with zero overlap", "saving 10% in estimated material waste"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 5-person sophomore BIM team", "a 4-member surveying field group", "a student project-management squad"],
          deliverable: ["create clear 3D drawings and cost tables", "measure campus terrain elevations accurately", "coordinate tasks between design and budget roles"],
          scope: ["from field measurement to final presentation", "within all course safety guidelines", "using bilingual English-Chinese labels"],
          timeline: ["1 week ahead of deadline", "earning an A grade from our professor", "cutting drawing revision time by 25%"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a 3D Revit clash-check model", "an Excel project schedule and risk tracker", "a rainwater runoff estimate sheet"],
          data: ["site survey dimensions and material prices", "local weather and holiday calendar dates", "rainfall and drainage pipe sizes"],
          benchmark: ["our initial 2D CAD drawings", "textbook construction timelines", "campus competition scoring rules"],
          improvement: ["15% fewer drawing conflicts", "clearer weekly progress tracking", "better flood-safety planning"]
        }
      }
    },
    rewriteExercise: {
      title: "🏗️ 土木/智建/水利/工管类专属改写：大二 BIM 建模与进度表竞赛",
      weakDraft: "I used Revit to draw a building model in a university competition. I also helped make a schedule in Excel so the project would finish on time.",
      facts: "3D campus building model · Revit & Excel Gantt chart · team of 5 · found 24 drawing conflicts early · cut estimated material waste by 10% · won 2nd Prize in campus BIM contest.",
      scaffold: "Built a [3D building model] in [Revit] with a [5]-person team, finding [24] drawing conflicts early and cutting estimated waste by [10%] (2nd Prize, campus BIM contest).",
      modelAnswer: "Built a 3D campus building model in Revit and an Excel Gantt schedule with a 5-person team, catching 24 drawing conflicts early and reducing estimated material waste by 10% (2nd Prize, campus BIM contest)."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "On an overseas construction site, Chinese and local workers speak different languages and work in 50°C heat. As a Civil/Management student, how would you keep the site safe and on schedule?",
        cnHint: "大二就能答出好答案：① 避开正午酷热早开工；② 用直观图纸/图标和简短班前会沟通安全；③ 留出进度缓冲，绝不为了赶工牺牲安全。",
        keywords: ["morning shift", "visual drawings", "safety first", "schedule buffer"],
        frame: "On a hot overseas site, communication and safety are key. First, we should [work early in the morning to avoid 50°C heat] and [use clear visual drawings] so everyone understands. Second, we must [keep a schedule buffer and never take safety shortcuts].",
        model: "On a hot overseas site, clear communication and safety are key. First, we should schedule work early in the morning to avoid 50-degree heat and use clear visual drawings and simple safety signs. Second, we should build a buffer into the schedule and never compromise safety for speed."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "Why is it important to check drawings carefully (for example with 3D BIM) before starting construction on an overseas site?",
        cnHint: "答核心逻辑：提前在电脑里发现图纸冲突，能避免现场返工 (rework)、省钱省工期。",
        keywords: ["find errors early", "avoid rework", "save cost", "on schedule"],
        frame: "Checking drawings early with 3D BIM helps us [find conflicts before construction starts]. This helps the team [avoid costly rework] on site and keeps the whole project [on budget and on schedule].",
        model: "Checking drawings early with 3D BIM helps us spot conflicts between structures and pipes before construction even begins. That way, we avoid expensive rework on site and keep the project on budget and on schedule."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "In Indonesia or Saudi Arabia, local work rhythms can differ from China. How would you build good teamwork with local partners?",
        cnHint: "强调“尊重当地文化习俗（如斋月/礼拜日）+ 礼貌私下沟通保全面子 + 提前规划缓冲时间”。",
        keywords: ["respect local customs", "polite communication", "plan ahead", "mutual trust"],
        frame: "Good international teamwork starts with [respecting local customs and work schedules]. I will [plan deadlines ahead with buffers] and [communicate politely in private] to build long-term mutual trust.",
        model: "Good international teamwork starts with respecting local customs, holidays, and work schedules. I would plan milestones ahead with realistic buffers and communicate politely in private whenever delays happen, building strong mutual trust."
      }
    },
    vocab: [
      { en: "Construction Schedule", cn: "施工进度计划表", note: "规划每项工程什么时候开工和完工的核心管理表格" },
      { en: "Site Safety (HSE)", cn: "施工现场安全管理", note: "海外工地最重视的健康、安全与环境底线" },
      { en: "Rework", cn: "返工", note: "因图纸出错或沟通不清导致拆了重做，是工程管理最想避免的浪费" },
      { en: "Foundation", cn: "地基 / 基础", note: "支撑建筑、光伏支架或高铁桥梁最底层的土建承重部分" }
    ]
  },

  chem: {
    id: "chem",
    icon: "🧪",
    shortName: "环境化工制药类",
    name: "环境、化工与制药工程类",
    enName: "Environmental, Water, Chemical & Pharmaceutical Eng.",
    classes: "环境 · 给排水 · 化工 · 制药",
    targetRole: "Junior Overseas Environmental, Water & HSE Engineer",
    cvSkills: "Lab Water/Quality Testing, AutoCAD, Origin Data Plotting, MS Excel · Standards: Lab Safety Rules, ISO 14001 Basics",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a simple lab water-filtration setup", "a camp water-saving and recycling plan", "a clear chemical-safety checklist"],
          scale: ["a sophomore environmental lab course", "a 500-person desert camp case study", "a student green-campus competition"],
          tool: ["lab water-quality meters and Excel", "Origin data charts and AutoCAD", "standard ISO 14001 safety guidelines"],
          result: ["removing 90% of suspended particles", "cutting estimated fresh water use by 40%", "100% safe lab handling with zero spills"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person chemistry & water lab team", "a 3-member green-campus survey group", "a sophomore safety-protocol team"],
          deliverable: ["test 30 water samples for pH and purity", "write a bilingual lab safety manual", "propose a low-water cleaning method"],
          scope: ["from sample collection to data charts", "following strict lab PPE rules", "within our semester course budget"],
          timeline: ["1 week ahead of submission", "achieving 98% repeat-test accuracy", "receiving top marks from the instructor"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["an Excel water-reuse tracking sheet", "a dust and air-quality monitoring log", "a step-by-step chemical storage guide"],
          data: ["daily pH, turbidity, and temperature readings", "camp water-usage and waste records", "bilingual safety warning labels"],
          benchmark: ["national drinking-water standards", "single-use water consumption baselines", "university lab safety checklists"],
          improvement: ["35% higher water recycling potential", "faster safety checks before experiments", "clearer environmental compliance reports"]
        }
      }
    },
    rewriteExercise: {
      title: "🧪 环境/给排水/化工/制药类专属改写：大二水质检测与节水实验",
      weakDraft: "I did a lab project about cleaning dirty water in university. I tested pH and some chemicals and made charts. The water got much cleaner.",
      facts: "Campus greywater filtration lab · team of 4 · tested 25 water samples for pH & turbidity · Origin & Excel · improved water clarity by 92% · proposed 40% water-saving reuse plan.",
      scaffold: "Conducted a [greywater filtration] experiment with a [4]-person team on [25] water samples using [Origin and Excel], improving water clarity by [92%] and proposing a [40%] water-saving plan.",
      modelAnswer: "Conducted a campus greywater filtration experiment with a 4-person team on 25 water samples using Origin and Excel, improving water clarity by 92% and proposing a 40% water-saving reuse plan."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "Saudi Arabia is a desert country where water is very precious. As an Environmental/Chemical student, how can a solar camp save water and protect the local environment?",
        cnHint: "答两点最直白有效的办法：① 用干式刷洗/少水方式清洗光伏板；② 把营地生活废水过滤回用（如洒水降尘或绿化）。",
        keywords: ["precious water", "dry cleaning", "recycle wastewater", "protect environment"],
        frame: "Water is very precious in the Saudi desert. First, we can use [dry-brush cleaning] for solar panels instead of lots of water. Second, we should [filter and recycle camp wastewater] for dust control to protect the local environment.",
        model: "Water is very precious in the Saudi desert. First, we can use dry-brush cleaning tools for solar panels instead of wasting fresh water. Second, we should filter and recycle daily camp wastewater for dust control and trees, protecting the desert environment."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "When handling cleaning agents or lab chemicals at an overseas project, what two safety rules should never be broken?",
        cnHint: "结合大二实验安全常识：① 必须戴护目镜、手套等防护用品 (PPE)；② 贴清英文安全标签并分类存放，绝不随意倾倒废液。",
        keywords: ["goggles and gloves", "clear labels", "proper waste disposal", "never pour"],
        frame: "Chemical safety is non-negotiable. First, everyone must wear [goggles and gloves] and read [clear English safety labels]. Second, we must [collect chemical waste properly] and never pour it directly into the ground.",
        model: "Chemical safety is non-negotiable. First, everyone must wear goggles and gloves and read clear English safety labels before use. Second, we must sort and dispose of chemical waste properly and never pour it onto the ground."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "Saudi Arabia cares deeply about the Saudi Green Initiative. How does your environmental mindset help our partnership?",
        cnHint: "表达“不仅建好电站，更重视绿色环保、节水降碳和遵守当地环保法规，让项目长久造福当地”。",
        keywords: ["Saudi Green Initiative", "green standards", "save water", "long-term care"],
        frame: "We fully respect the [Saudi Green Initiative]. Our team focuses not only on building the plant, but also on [saving water and following strict green standards] so the project benefits local communities for decades.",
        model: "We fully respect the Saudi Green Initiative. Our team focuses not only on building clean power, but also on saving water, controlling dust, and following strict environmental standards so the project benefits local communities for decades."
      }
    },
    vocab: [
      { en: "Water Recycling", cn: "水资源循环利用", note: "沙漠项目营地节约宝贵淡水资源的核心环保做法" },
      { en: "Safety Label", cn: "安全警示标签", note: "实验试剂与海外工地化学品必备的英文危险提示标贴" },
      { en: "Environmental Protection", cn: "环境保护 / 环保合规", note: "海外大型项目环评与日常运营必须遵守的绿色底线" },
      { en: "Waste Sorting", cn: "废弃物分类处理", note: "将普通垃圾与危险废液分开收集的专业现场规范" }
    ]
  },

  media: {
    id: "media",
    icon: "📦",
    shortName: "印包数媒工程类",
    name: "印刷、包装与数字媒体工程类",
    enName: "Printing, Export Packaging & Digital Media Eng.",
    classes: "印卓 · 包装 · 数字媒体",
    targetRole: "Junior Overseas Export Packaging & Technical Media Engineer",
    cvSkills: "AutoCAD, Adobe Photoshop/Illustrator, Premiere, Blender 3D, Packaging Structure Design · Standards: Export Packaging & Color Basics",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["shock-proof export packaging for fragile glass panels", "a 3D project-overview animation", "a clean bilingual English-Chinese safety handbook"],
          scale: ["a sophomore packaging structure course", "a student digital-media showcase", "an overseas solar-equipment shipping case"],
          tool: ["AutoCAD and cushioning foam tests", "Blender 3D and Adobe Premiere", "Adobe Illustrator and InDesign"],
          result: ["passing 100% of lab drop tests without cracks", "making complex engineering ideas easy to understand", "cutting packaging material waste by 14%"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person packaging design team", "a 3-member digital media production group", "a sophomore visual-design squad"],
          deliverable: ["build a moisture-resistant shipping box prototype", "produce a 2-minute English project intro video", "design clear picture-based site safety signs"],
          scope: ["from structural sketching to drop testing", "combining 3D models with clear subtitles", "following international shipping label rules"],
          timeline: ["1 week ahead of class showcase", "reducing box volume by 10% for shipping", "earning top feedback from teachers"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a protective corner-cushion layout", "an interactive project-map presentation", "a bilingual equipment packing checklist"],
          data: ["drop-test impact and humidity figures", "project site photos and key capacity numbers", "international shipping and handling icons"],
          benchmark: ["ordinary cardboard shipping boxes", "text-heavy static PowerPoint slides", "manual paper checklists"],
          improvement: ["60% better shock protection for fragile parts", "much clearer visual communication for clients", "fewer shipping and labeling mistakes"]
        }
      }
    },
    rewriteExercise: {
      title: "📦 印包/数媒类专属改写：大二防摔包装与三维展示课程设计",
      weakDraft: "I designed a box for fragile glass in class and tested it so it wouldn't break. I also made a 3D video for a presentation and everyone liked it.",
      facts: "Shock-proof box for fragile solar glass · AutoCAD + lab drop testing · team of 4 · passed 10 drop tests with 0 cracks · reduced box space by 10% · Blender 3D demo video.",
      scaffold: "Designed a [shock-proof shipping box] in [AutoCAD] with a [4]-person team, passing [10] lab drop tests with [zero cracks] and saving [10%] packing space, paired with a [Blender 3D] demo video.",
      modelAnswer: "Designed a shock-proof shipping box for fragile solar glass in AutoCAD with a 4-person team, passing 10 lab drop tests with zero cracks and saving 10% packing space, supported by a Blender 3D presentation video."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "Solar glass panels travel by ship for weeks from China to Saudi Arabia. As a Packaging or Digital Media student, how can your major help an overseas engineering project?",
        cnHint: "包装同学答“防摔防潮包装保护易碎光伏板，减少海运破损”；数媒同学答“用 3D 动画、清晰双语手册和图文安全标识，让中外团队沟通更高效”。",
        keywords: ["shock-proof", "moisture protection", "3D video", "clear communication"],
        frame: "My major helps overseas projects in two practical ways. For shipping, [shock-proof and moisture-resistant packaging] protects fragile solar panels during sea freight. For teamwork, [3D visuals and clear bilingual manuals] make communication much faster.",
        model: "My major helps overseas projects in two practical ways. First, shock-proof and moisture-resistant packaging protects fragile solar glass during weeks of sea shipping. Second, 3D visuals and clear bilingual safety manuals help Chinese and foreign teams understand complex engineering ideas quickly."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "When packing equipment or personal supplies for a 6-week sea shipment to Jeddah, what two practical packaging tips would you give?",
        cnHint: "答两点生活+专业结合的实用建议：① 做好防潮密封并放干燥剂；② 箱外贴清中英文装箱清单和“易碎/防潮”国际标识。",
        keywords: ["moisture-proof", "desiccant", "fragile label", "packing list"],
        frame: "For a 6-week sea shipment, I recommend two simple steps. First, use [waterproof bags and desiccant packs] to prevent moisture damage. Second, attach a [clear English packing list and 'Fragile' labels] on the outside of every box.",
        model: "For a six-week sea shipment through humid weather, I recommend two simple steps. First, seal items with waterproof bags and desiccant packs to prevent moisture damage. Second, attach a clear English packing list and standard 'Fragile' and 'Keep Dry' icons on the outside of every box."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "In an international business meeting, why is a well-designed bilingual brochure or 3D visual presentation better than plain text?",
        cnHint: "回答“一图胜千言”：跨语言沟通时，专业排版和 3D 可视化能瞬间传递公司实力、建立信任并减少误解。",
        keywords: ["visual clarity", "cross-cultural", "build trust", "professional image"],
        frame: "In cross-cultural meetings, plain text can be tiring to read. A clean [bilingual brochure or 3D visual model] shows our project scale immediately, avoids language misunderstandings, and builds [a strong, trustworthy professional image].",
        model: "In cross-cultural meetings, long pages of plain text can be hard to follow. A well-designed bilingual brochure and a 3D visual model show our project scale clearly at a glance, reduce language misunderstandings, and immediately build a trustworthy professional image."
      }
    },
    vocab: [
      { en: "Shock-Proof Packaging", cn: "抗震防摔包装", note: "保护精密仪器和易碎光伏玻璃跨越重洋不破损的核心结构" },
      { en: "Moisture Barrier", cn: "防潮阻隔层", note: "抵御红海高湿海运气候、防止设备生锈受潮的关键包装材料" },
      { en: "3D Visualization", cn: "三维可视化展示", note: "用直观立体模型向外国业主讲解大型工程方案的利器" },
      { en: "Bilingual Manual", cn: "双语操作与安全手册", note: "跨国项目现场必不可少的图文并茂多语种指导文档" }
    ]
  }
};

window.detectMajorFromClass = function (className, majorText) {
  const s = `${className || ""} ${majorText || ""}`;
  if (/(电气|电网|储能|能源|能动|应物|光伏)/.test(s)) return "energy";
  if (/(机|智造|车辆|仪|测控|力学)/.test(s)) return "mech";
  if (/(土木|智建|建筑|城地|水文|工管|工卓|工程)/.test(s)) return "civil";
  if (/(环|给|化|制药)/.test(s)) return "chem";
  if (/(印|包|媒体)/.test(s)) return "media";
  return "energy";
};
