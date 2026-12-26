// =========================================================================
// 5 Engineering Major Tracks (Based on 2027 Spring Engineering Group Schedule)
// Common Core (shared by all) + Major-Specific Track Customization
// =========================================================================

window.MAJOR_TRACKS = {
  energy: {
    id: "energy",
    icon: "⚡",
    shortName: "电气能源类",
    name: "电气与能源动力类",
    enName: "Electrical, Power & Energy Systems",
    classes: "电气 · 电网 · 储能 · 能源 · 能动 · 应物",
    targetRole: "Overseas PV, Grid & Energy Storage Engineer",
    cvSkills: "PVsyst (Advanced), ETAP, DIgSILENT PowerFactory, MATLAB/Simulink, Python · Standards: IEC 61215, IEEE 1547, GB/T 19964",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["DC/AC electrical architecture", "380 kV substation grid-connection layout", "BESS battery energy storage integration"],
          scale: ["a 500 kW campus rooftop PV system", "a 2.6 GW desert solar power plant", "a 100 MWh utility-scale storage station"],
          tool: ["PVsyst and AutoCAD Electrical", "ETAP and DIgSILENT PowerFactory", "MATLAB/Simulink and IEEE 1547 standards"],
          result: ["a simulated Performance Ratio (PR) of 84.5%", "module mismatch loss under 1.2%", "voltage deviation reduced from 8.2% to 4.1%"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 5-person electrical & power design team", "a 4-member grid-integration research group", "a student renewable energy commissioning squad"],
          deliverable: ["deliver full-cycle PV & inverter design", "optimize MV collection cable sizing", "complete IEC-compliant protection relay settings"],
          scope: ["from load-flow study to commissioning", "across 5 independent PV sub-arrays", "under 50°C desert derating constraints"],
          timeline: ["2 weeks ahead of schedule", "with 0.7% simulated-to-measured PR accuracy", "within existing capex budget"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a MATLAB desert-PV sizing optimization model", "a Simulink reactive power compensation controller", "a Python thermal-derating forecast script"],
          data: ["high-resolution irradiance and soiling curves", "15 grid-fault transient scenarios", "cell-temperature degradation profiles (75–85°C)"],
          benchmark: ["operational data from 3 Middle East desert plants", "conventional fixed-tilt sizing baselines", "Saudi Grid Code compliance thresholds"],
          improvement: ["a 6.2% reduction in annual yield prediction error", "50% lower bus-voltage fluctuation", "0.3% lower DC ohmic losses at GW scale"]
        }
      }
    },
    rewriteExercise: {
      title: "⚡ 电气/能源类专属改写：校园微电网与储能项目",
      weakDraft: "I joined a microgrid project at school. I used MATLAB to test some batteries and solar panels. It made the power more stable and saved electricity.",
      facts: "200 kW PV + 100 kWh BESS campus microgrid · team of 4 · power simulation lead · MATLAB/Simulink & ETAP · reduced peak grid load by 18.5% · IEEE 1547 compliant.",
      modelAnswer: "Modeled a 200 kW PV + 100 kWh BESS campus microgrid in MATLAB/Simulink and ETAP as simulation lead for a 4-person team, cutting peak grid load by 18.5% in full compliance with IEEE 1547."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "As an Electrical/Energy major, how would you minimize DC cabling losses and voltage drop across a 2.6 GW desert solar plant?",
        cnHint: "从“高压集电/组串配比 + 逆变器就近布置 + 极端温度载流量降额校核”三个角度作答。",
        keywords: ["string sizing", "DC loss", "central inverters", "temperature derating"],
        model: "First, I would optimize string sizing for 50-degree desert temperatures to avoid over-voltage tripping. Second, placing inverter stations close to array centroids minimizes DC cable length — at 2.6 GW scale, even a 0.1 percent DC loss reduction saves massive annual yield. Third, I would verify cable ampacity derating per IEC standards."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "During commissioning of the 380 kV substation in Saudi Arabia, what safety and grid-code checks will you prioritize?",
        cnHint: "强调挂牌上锁 (LOTO) 安全红线、沙特电网规范 (Saudi Grid Code) 与并网前绝缘/继保测试。",
        keywords: ["LOTO", "HSE", "grid code", "relay protection"],
        model: "Safety comes first — strict Lockout-Tagout (LOTO) and full PPE before any energization. Technically, I will verify insulation resistance, transformer tap settings, and relay protection coordination with Saudi Electricity Company to ensure full Saudi Grid Code compliance."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "How does your energy storage and grid-integration expertise help stabilize Saudi Arabia's renewable power grid under Vision 2030?",
        cnHint: "用“光伏+储能平抑波动 + 垂直整合供应 + 降低 LCOE”回应业主关切。",
        keywords: ["grid stability", "BESS", "LCOE", "Vision 2030"],
        model: "Pairing utility-scale PV with battery energy storage smooths midday peaks and supports frequency regulation. Combined with SinoPower's vertically integrated supply chain, we deliver both grid stability and a highly competitive LCOE aligned with Vision 2030."
      }
    },
    vocab: [
      { en: "Grid Integration", cn: "电网并网", note: "将新能源电站稳定接入国家主干电网的关键技术环节" },
      { en: "BESS (Battery Energy Storage System)", cn: "电池储能系统", note: "平抑光伏出力波动、削峰填谷的核心储能装置" },
      { en: "Load-Flow Analysis", cn: "潮流计算分析", note: "用 ETAP/DIgSILENT 校核电网电压与线路损耗的基础仿真" },
      { en: "Ampacity Derating", cn: "载流量降额", note: "沙特 50°C 高温环境下电缆允许电流的修正计算" }
    ]
  },

  mech: {
    id: "mech",
    icon: "⚙️",
    shortName: "机械智造仪器类",
    name: "机械、智造、车辆与仪器类",
    enName: "Mechanical, Smart Mfg, Automotive & Instrumentation",
    classes: "机械 · 机卓 · 智造 · 车辆 · 测控仪器 · 力学",
    targetRole: "Overseas Mechanical, Equipment & Instrumentation Engineer",
    cvSkills: "SolidWorks, AutoCAD, ANSYS FEA, LabVIEW, PLC, Python · Standards: ISO 9001, ASME, IEC 60068, GD&T",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a wind-resistant single-axis solar tracker torque tube", "an automated PV module cleaning robot chassis", "a precision vibration-monitoring sensor rig"],
          scale: ["utility-scale desert solar arrays (45 m/s gust)", "a 350 km/h high-speed EMU bogie testbench", "an automated smart-manufacturing assembly line"],
          tool: ["SolidWorks and ANSYS structural FEA", "AutoCAD Mechanical and GD&T tolerances", "LabVIEW and industrial PLC controllers"],
          result: ["a 14% steel weight reduction with 1.8x safety factor", "±0.05 mm positioning repeatability", "30% faster preventive maintenance diagnostics"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person mechanical & mechatronics design team", "a 5-member instrumentation calibration squad", "an interdisciplinary vehicle-dynamics project team"],
          deliverable: ["optimize tracker tilt-angle structural loads", "commission automated sensor calibration fixtures", "redesign high-dust bearing seal assemblies"],
          scope: ["from CAD modeling to prototype fatigue testing", "within existing steel & actuator budget", "under 55°C sandstorm operating conditions"],
          timeline: ["2 weeks ahead of milestone", "with zero structural failure across 10,000 cycles", "cutting unit fabrication cost by 11%"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["an ANSYS finite-element wind-load model", "a LabVIEW real-time fault-detection algorithm", "a multi-body dynamics bogie wear simulation"],
          data: ["desert sandstorm wind-tunnel pressure profiles", "high-frequency accelerometer & thermal sensor streams", "350 km/h track-irregularity vibration data"],
          benchmark: ["ASME and ISO 9001 fatigue standards", "conventional manual inspection baselines", "field telemetry from 2 operating plants"],
          improvement: ["a 22% reduction in peak structural stress", "98.4% sensor anomaly detection accuracy", "15% longer bearing service life in dusty climates"]
        }
      }
    },
    rewriteExercise: {
      title: "⚙️ 机械/智造/仪器类专属改写：沙漠支架与测控项目",
      weakDraft: "I designed a mechanical bracket for solar panels in SolidWorks. We also tested some sensors in the lab and made the machine more accurate and lighter.",
      facts: "Single-axis solar tracker drive bracket · SolidWorks + ANSYS FEA · team of 4 · reduced steel weight by 12% while withstanding 42 m/s wind gust · LabVIEW sensor rig achieved ±0.1° tracking accuracy.",
      modelAnswer: "Designed a wind-resistant single-axis solar tracker bracket in SolidWorks and ANSYS FEA for a 4-person team, reducing steel weight by 12% under 42 m/s gust loads while calibrating a LabVIEW sensor rig to ±0.1° tracking accuracy."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "In Saudi Arabia's desert sandstorms, dust and 50°C heat severely challenge mechanical trackers and sensors. How would you improve equipment reliability?",
        cnHint: "结合机械密封 (IP65/IP67)、抗风振有限元校核 (FEA) 以及免润滑轴承或传感器定期标定作答。",
        keywords: ["IP65 sealing", "ANSYS FEA", "thermal expansion", "calibration"],
        model: "First, I would specify IP65-rated dust sealing and dry-lubricated bearings to prevent sand abrasion. Second, I would run ANSYS thermal-structural analysis to account for 50-degree thermal expansion and high wind gusts. Third, I would schedule automated sensor calibration checks to keep tracking accuracy within 0.5 degrees."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "When heavy equipment and cranes arrive at the Gulf Horizon camp, what mechanical QA and HSE checks must you perform before installation?",
        cnHint: "核查出厂质检单 (FAT)、起重机吊装认证、力矩扳手校准以及现场防高温防夹伤安全交底。",
        keywords: ["FAT report", "torque calibration", "lifting permit", "HSE"],
        model: "Before installation, I verify Factory Acceptance Test (FAT) certificates and inspect components for sea-freight transit damage. On site, I ensure all torque wrenches are calibrated and that every crane lift follows an approved HSE lifting permit with certified riggers."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "For both Saudi solar manufacturing and Indonesia's 350 km/h high-speed rail, how does SinoPower ensure mechanical precision and local tech transfer?",
        cnHint: "强调“全产业链制造质控 + 国际标准 (ISO/EN) + 联合调试培训本地机械技师”。",
        keywords: ["precision manufacturing", "ISO standards", "tech transfer", "local technicians"],
        model: "We combine ISO-certified precision manufacturing with rigorous factory and site acceptance testing. Equally important, we train local mechanical and instrumentation technicians side by side during assembly and commissioning, building lasting industrial capability."
      }
    },
    vocab: [
      { en: "FEA (Finite Element Analysis)", cn: "有限元分析", note: "校核支架、桥梁与机械结构应力与抗风振的核心仿真手段" },
      { en: "IP65 Ingress Protection", cn: "IP65 防尘防水等级", note: "沙特沙漠沙尘暴环境下电机与传感器必备的密封标准" },
      { en: "FAT / SAT (Acceptance Test)", cn: "出厂验收 / 现场验收测试", note: "海外大型机电设备发货前与安装后的强制质量把关" },
      { en: "Preventive Maintenance", cn: "预防性维护", note: "通过传感监测提前保养，避免海外现场突发停机" }
    ]
  },

  civil: {
    id: "civil",
    icon: "🏗️",
    shortName: "土木建造工管类",
    name: "土木、建造、水利与工程管理类",
    enName: "Civil, Smart Construction, Hydrology & Project Mgmt",
    classes: "土木 · 智建 · 建筑 · 城地 · 水文 · 工管 · 工卓 · 工程",
    targetRole: "Overseas Site Civil, BIM & EPC Project Management Engineer",
    cvSkills: "Revit BIM, AutoCAD Civil 3D, Primavera P6, SAP2000, HEC-RAS · Standards: FIDIC, Eurocode, ACI 318, ISO 19650",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a seismic pile-foundation & viaduct pier layout", "a desert flash-flood drainage & culvert network", "a 4D BIM construction sequencing model"],
          scale: ["a 2.6 GW desert solar plant civil foundation", "a 12 km soft-soil high-speed rail corridor", "a 500-person overseas EPC project camp"],
          tool: ["Revit BIM and AutoCAD Civil 3D", "SAP2000 and ACI 318 seismic codes", "Primavera P6 and HEC-RAS hydrology tools"],
          result: ["a 15% reduction in concrete rework clashes", "zero settlement risk across compressible clay", "delivery 3 weeks ahead of baseline schedule"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 5-person civil & BIM coordination team", "a 4-member cost-control & scheduling squad", "a cross-cultural site inspection group"],
          deliverable: ["resolve 48 MEP-structural clashes prior to pouring", "prepare a FIDIC-compliant milestone schedule", "complete geotechnical & drainage risk reviews"],
          scope: ["from topographic survey to foundation handover", "across 3 construction packages simultaneously", "under strict zero-incident HSE standards"],
          timeline: ["2 weeks ahead of critical-path milestone", "saving RMB 450,000 in potential rework", "with 100% third-party QA sign-off"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a Primavera P6 critical-path recovery plan", "a HEC-RAS desert flash-flood runoff simulation", "a BIM quantity-takeoff & cost dashboard"],
          data: ["geotechnical borehole and soft-soil settlement logs", "50-year storm return-period hydrological data", "daily manpower and concrete batching records"],
          benchmark: ["FIDIC Silver Book EPC delivery milestones", "Saudi & Indonesian seismic design codes", "historical EPC site productivity benchmarks"],
          improvement: ["a 12% compression in foundation cycle time", "99% material quantity estimation accuracy", "zero flood damage during seasonal rains"]
        }
      }
    },
    rewriteExercise: {
      title: "🏗️ 土木/智建/水利/工管类专属改写：BIM 与基建进度项目",
      weakDraft: "I used Revit to draw a building model in a university competition. I also helped make a construction schedule in Excel and checked some soil data so the project wouldn't be late.",
      facts: "3D/4D BIM bridge & drainage model · Revit + Primavera P6 · team of 5 · detected 36 structural-piping clashes early · cut simulated construction duration by 14 days · won 2nd Prize in National BIM Competition.",
      modelAnswer: "Led 4D BIM modeling and scheduling in Revit and Primavera P6 for a 5-person team, identifying 36 structural-drainage clashes prior to construction and compressing simulated duration by 14 days (2nd Prize, National BIM Competition)."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "In Indonesia's Terra Arc High-Speed Corridor, soft volcanic soil and seismic activity are major civil risks. How would you control foundation settlement and schedule?",
        cnHint: "结合地基加固（桩基/预压）、抗震规范、BIM 碰撞检查以及 Primavera P6 关键路径缓冲作答。",
        keywords: ["soft soil", "pile foundation", "seismic code", "critical path"],
        model: "For compressible volcanic soils, I would prioritize deep pile foundations or vacuum preloading verified by real-time settlement monitoring. On the management side, I would use 4D BIM clash detection and build weather/geotechnical buffers into our Primavera P6 critical path so schedule risks are caught early."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "On a Saudi site where 120 Chinese engineers work with 300 local subcontractors in 50°C heat, how do you manage daily site progress and HSE compliance?",
        cnHint: "夏季错峰施工（5:30–13:00）、班前安全会 (Toolbox Talk)、清晰的图纸交底与尊重当地作息。",
        keywords: ["toolbox talk", "summer shift", "subcontractors", "HSE compliance"],
        model: "We adapt shifts to 5:30 a.m. to 1:00 p.m. to avoid midday heat stress and hold short bilingual toolbox talks every morning. Clear visual work packages and respectful coordination with local foremen keep both productivity and zero-incident HSE standards on track."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "How does SinoPower guarantee on-time EPC delivery on a 2.6 GW mega-project without compromising civil quality?",
        cnHint: "强调“三重质检合规（当地规范+国际标准+第三方监理）+ 模块化施工 + 供应链保障”。",
        keywords: ["triple-compliance", "third-party QA", "FIDIC", "milestone"],
        model: "We operate under triple-compliance — Saudi regulations, international Eurocode/ACI standards, and internal QA — with independent third-party inspectors verifying every civil milestone. Pre-fabricated modular foundations further accelerate our FIDIC delivery schedule."
      }
    },
    vocab: [
      { en: "FIDIC Contract", cn: "菲迪克国际工程合同", note: "国际 EPC 基建项目通用的标准合同范本（如银皮书）" },
      { en: "Critical Path (CPM)", cn: "关键路径法", note: "决定海外工程总工期的核心工序链路，常用 Primavera P6 管控" },
      { en: "Geotechnical Survey", cn: "岩土工程勘察", note: "沙漠沙土或印尼火山软土施工前必须完成的地质承载力勘测" },
      { en: "BIM Clash Detection", cn: "BIM 碰撞检查", note: "在施工前通过三维建模提前发现结构与管线冲突，大幅减少返工" }
    ]
  },

  chem: {
    id: "chem",
    icon: "🧪",
    shortName: "环境化工制药类",
    name: "环境、化工与制药工程类",
    enName: "Environmental, Water, Chemical & Pharmaceutical Eng.",
    classes: "环境 · 给排水 · 化工 · 制药",
    targetRole: "Overseas HSE, Environmental & Process/Water Treatment Engineer",
    cvSkills: "Aspen Plus, AutoCAD P&ID, WaterCAD, Origin, Python · Standards: ISO 14001, ISO 45001, GMP, WHO Water Guidelines",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["a closed-loop RO camp wastewater recycling unit", "a low-water desert PV cleaning & dust-control scheme", "a HAZOP process-safety & emissions monitoring plan"],
          scale: ["a 500-person remote Saudi desert project camp", "a 2.6 GW arid-region solar construction site", "a pilot-scale pharmaceutical cleanroom process"],
          tool: ["Aspen Plus and AutoCAD P&ID", "WaterCAD and ISO 14001 environmental protocols", "GMP & ISO 45001 HSE risk matrices"],
          result: ["a 65% reduction in fresh water consumption", "99.2% effluent compliance with local discharge limits", "zero environmental or chemical-handling incidents"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person environmental & water-treatment team", "a 5-member process-safety & HSE audit group", "a lab analytical testing squad"],
          deliverable: ["deliver an EIA environmental impact assessment", "optimize camp potable-water filtration dosing", "establish hazardous-waste & chemical MSDS logs"],
          scope: ["from water-quality sampling to full compliance report", "across 3 camp utility zones", "under strict Saudi NCEC environmental rules"],
          timeline: ["10 days ahead of permit deadline", "cutting chemical reagent costs by 18%", "passing 100% third-party HSE inspection"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["an Aspen Plus water-recovery process simulation", "a Python air-quality & dust-suppression tracker", "a GMP batch-yield optimization protocol"],
          data: ["high-salinity groundwater & COD/BOD lab assays", "seasonal desert PM10 sandstorm monitoring data", "temperature-sensitive reaction kinetics logs"],
          benchmark: ["WHO drinking-water and ISO 14001 standards", "conventional single-pass camp water usage", "baseline pilot-plant yield metrics"],
          improvement: ["a 42% higher greywater reuse rate", "25% lower dust-suppression water demand", "a 4.8% increase in target product purity"]
        }
      }
    },
    rewriteExercise: {
      title: "🧪 环境/给排水/化工/制药类专属改写：水处理与安全合规项目",
      weakDraft: "I did a lab project about cleaning dirty water in university. I tested pH and some chemicals and used software to simulate the pipes. The water got much cleaner.",
      facts: "Camp greywater RO + UF recycling system · WaterCAD & Aspen Plus · team of 4 · reduced COD by 94% and cut freshwater demand by 55% · compliant with ISO 14001 & WHO reuse standards.",
      modelAnswer: "Designed a camp greywater UF/RO recycling process in Aspen Plus and WaterCAD for a 4-person team, reducing COD by 94% and cutting freshwater demand by 55% in full compliance with ISO 14001 reuse standards."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "Saudi Arabia is extremely water-scarce. As an Environmental/Chemical major, how would you balance solar-panel dust cleaning and camp water supply sustainably?",
        cnHint: "从“干式机器人清洗/节水雾化 + 营地灰水回用 (RO/UF) + ISO 14001 环保监测”作答。",
        keywords: ["dry cleaning", "water recycling", "ISO 14001", "sustainability"],
        model: "First, I would advocate automated dry-brush cleaning robots for PV modules to cut water usage by over 70 percent. Second, for the 500-person camp, a closed-loop UF/RO greywater treatment unit recycles water for dust suppression and landscaping under ISO 14001 standards."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "You will support our full-time HSE team at the desert site. How do you prevent heat-related illness and chemical/waste compliance issues on site?",
        cnHint: "强调高温指数 (WBGT) 预警与补液制度、危废分类与 MSDS 安全数据单管理、零妥协上报。",
        keywords: ["heat stress", "MSDS", "EIA compliance", "zero incidents"],
        model: "For 50-degree heat, we monitor WBGT heat-stress levels, enforce mandatory hydration breaks, and shift heavy work to early mornings. For environmental safety, every chemical has bilingual MSDS sheets and strict secondary containment so we maintain zero environmental incidents."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "The Saudi Green Initiative places strict environmental requirements on mega-projects. How does SinoPower ensure full ecological compliance?",
        cnHint: "强调“前期环评 (EIA) + 全周期节水降碳 + 第三方独立环保审计”，契合沙特绿色倡议。",
        keywords: ["Saudi Green Initiative", "EIA", "ISO 14001", "water efficiency"],
        model: "We embed ISO 14001 environmental management from day one — conducting thorough EIAs, deploying water-efficient desert cleaning technologies, and inviting independent auditors to verify emissions and waste compliance in support of the Saudi Green Initiative."
      }
    },
    vocab: [
      { en: "EIA (Environmental Impact Assessment)", cn: "环境影响评价", note: "海外大型基建项目获批开工前必须通过的法定环评报告" },
      { en: "ISO 14001 / ISO 45001", cn: "环境 / 职业健康安全管理体系", note: "国际 EPC 工程招标中衡量环保与安全合规的核心国际认证" },
      { en: "MSDS (Material Safety Data Sheet)", cn: "化学品安全技术说明书", note: "海外施工现场与实验室所有化学试剂必备的双语安全档案" },
      { en: "Effluent & Greywater Reuse", cn: "达标排放与中水回用", note: "沙特等干旱地区工程营地水资源循环利用的关键指标" }
    ]
  },

  media: {
    id: "media",
    icon: "📦",
    shortName: "印包数媒工程类",
    name: "印刷、包装与数字媒体工程类",
    enName: "Printing, Export Packaging & Digital Media Eng.",
    classes: "印卓 · 包装 · 数字媒体",
    targetRole: "Overseas Export Packaging, Supply Chain & Technical Visualization Engineer",
    cvSkills: "AutoCAD, ArtiosCAD, Unity/Unreal 3D, Adobe Creative Suite, Blender, Python · Standards: ISTA 3A, ISPM-15, ISO 12647",
    starBuilder: {
      Design: {
        formula: "Designed [system] for [scale] using [tool], achieving [result].",
        slots: {
          system: ["shock-proof sea-freight export packaging for bifacial PV glass", "an interactive 3D digital-twin showcase", "a bilingual Arabic-English EPC bid & safety manual system"],
          scale: ["10,000+ cross-border solar module containers", "a 2.6 GW Saudi desert solar park tender", "multi-language site HSE & O&M documentation"],
          tool: ["ArtiosCAD and ISTA 3A drop/vibration protocols", "Blender, Unity 3D, and WebGL visualization", "Adobe InDesign and ISO 12647 color standards"],
          result: ["reducing transit breakage rate from 1.8% to 0.2%", "14% higher 40-ft container space utilization", "cutting tender review & onboarding time by 35%"]
        }
      },
      Lead: {
        formula: "Led [team] to [deliverable], completing [scope] [timeline].",
        slots: {
          team: ["a 4-person packaging & logistics optimization team", "a 5-member digital-twin & visual communication squad", "a cross-disciplinary technical documentation team"],
          deliverable: ["redesign moisture-resistant desert export crates", "produce an executive 3D fly-through for GHEDC", "standardize bilingual site safety signage & manuals"],
          scope: ["from cushioning simulation to ISTA 3A lab validation", "covering 6 key EPC project phases", "in full compliance with ISPM-15 customs rules"],
          timeline: ["10 days ahead of Riyadh courtesy visit", "saving RMB 380,000 in annual freight & damage loss", "achieving 100% customs clearance pass rate"]
        }
      },
      Develop: {
        formula: "Developed [model] integrating [data], validated against [benchmark], demonstrating [improvement].",
        slots: {
          model: ["a container-loading & cushioning optimization model", "a WebGL interactive site-safety training platform", "an automated multilingual technical-manual workflow"],
          data: ["Red Sea humidity & road-vibration telemetry", "3D CAD solar-park layouts and GIS terrain maps", "standardized Chinese-English-Arabic engineering glossaries"],
          benchmark: ["ISTA 3A and ISPM-15 export shipping standards", "traditional static 2D PDF tender presentations", "previous overseas EPC documentation cycles"],
          improvement: ["a 16% reduction in packaging material cost", "2x faster client comprehension during bid pitches", "zero customs delays across 40+ shipments"]
        }
      }
    },
    rewriteExercise: {
      title: "📦 印包/数媒类专属改写：出口包装防损与三维可视化项目",
      weakDraft: "I designed a box for fragile glass products in class and tested it so it wouldn't break. I also made a 3D video for a project presentation and everyone liked it.",
      facts: "Shock-proof export pallet & corrugated cushioning for 550 W bifacial PV modules · ArtiosCAD + ISTA 3A testing · reduced simulated breakage by 82% and improved 40-ft container load by 11% · Blender 3D animation for bid demo.",
      modelAnswer: "Engineered shock-proof export packaging for 550 W bifacial PV modules in ArtiosCAD validated per ISTA 3A protocols, cutting simulated transit breakage by 82% and raising 40-ft container utilization by 11%, supported by a Blender 3D bid visualization."
    },
    oralFollowUp: {
      ch1: {
        interviewer: "dr_zhang",
        question: "Shipping millions of fragile bifacial solar glass panels from China to Jeddah by sea faces high humidity and vibration. How does your Packaging/Digital Media background add value to an EPC project?",
        cnHint: "包装方向讲 ISTA 3A 抗震防潮、ISPM-15 熏蒸合规与集装箱装载率；数媒方向讲三维可视化标书、VR 安全培训与中阿英技术文档。",
        keywords: ["ISTA 3A", "ISPM-15", "breakage rate", "3D visualization"],
        model: "At 2.6 GW scale, even a 1 percent transit breakage rate costs millions. I apply ISTA 3A vibration testing, moisture-barrier cushioning, and ISPM-15 wood compliance to protect shipments — while using 3D digital-twin visualizations and clear multilingual safety manuals to accelerate client approvals and on-site HSE training."
      },
      ch2: {
        interviewer: "mr_liu",
        question: "In Chapter 2 we have a 1-cubic-meter sea freight package and strict Saudi customs rules. What practical packaging and documentation checks would you recommend?",
        cnHint: "防潮干燥剂、防撞缓冲、中英文装箱单 (Packing List) 与 HS 编码合规、杜绝违禁品。",
        keywords: ["moisture barrier", "packing list", "customs clearance", "ISPM-15"],
        model: "Sea freight to Jeddah takes six to eight weeks through high-humidity zones, so I recommend vacuum moisture barriers with desiccant packs, corner shock protection, and an accurate English-Chinese packing list with compliant ISPM-15 pallets for smooth Saudi customs clearance."
      },
      ch3: {
        interviewer: "mr_al_rashid",
        question: "During our Riyadh courtesy visit, what makes SinoPower's bilingual company credentials and visual project presentation stand out to Saudi decision-makers?",
        cnHint: "强调“阿英双语专业排版 + 3D 沙盘可视化呈现 2.6 GW 电站全貌 + 清晰直观的供应链数据图表”。",
        keywords: ["bilingual credentials", "3D digital twin", "visual clarity", "cultural respect"],
        model: "High-level decision-makers value clarity and cultural respect. Professionally designed Arabic-English credentials paired with an interactive 3D visual walkthrough of the 2.6 GW plant immediately communicate SinoPower's scale, technical rigor, and long-term commitment."
      }
    },
    vocab: [
      { en: "ISTA 3A / Transit Testing", cn: "国际安全运输协会包装测试", note: "验证光伏组件与精密仪器跨境海运抗跌落与抗震性能的权威标准" },
      { en: "ISPM-15 Compliance", cn: "国际木质包装检疫标准", note: "出口沙特、印尼等国木托盘/木箱清关必备的熏蒸与标识规范" },
      { en: "Digital Twin Visualization", cn: "数字孪生三维可视化", note: "用于国际工程投标展示与海外施工进度模拟的前沿数媒技术" },
      { en: "Technical Documentation", cn: "工程技术手册与双语标书", note: "涵盖中英阿多语种资质手册、安全标识与运维说明书的专业设计" }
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
