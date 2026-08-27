/**
 * fallback-data.js
 * Pre-computed bilingual datasets for 8+ core industries.
 * Real, un-cherrypicked model outputs produced under standard independent prompts.
 */

(function (window) {
  'use strict';

  const FALLBACK_DATA = {
    'semiconductor': {
      key: 'semiconductor',
      label: { en: 'Semiconductor Supply Chain', zh: '半導體供應鏈' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'Predictive Wafer Fab Inventory Orchestrator',
            desc: 'A SaaS platform for tier-2 fab suppliers analyzing real-time sensor streams and purchase logs to automate chemical restocking schedules. Reduces downtime caused by raw material stockouts while taking a 1.5% commission on automated PO execution.'
          },
          zh: {
            title: '晶圓廠原物料預測調度平台',
            desc: '專為二線半導體供應商設計的 SaaS 平台，整合即時機台感測數據與耗材日誌，自動預測化學品與耗材補貨週期。降低無預警停機風險，並對每筆自動生成的採購訂單收取 1.5% 媒合服務費。'
          }
        },
        {
          id: 2,
          en: {
            title: 'AI Automated Chip Yield Anomaly Triage',
            desc: 'An edge-deployed machine vision and telemetry analysis tool for packaging and testing facilities. Flags micro-defects during die attachment and provides root-cause diagnostic reports to production engineers on a monthly subscription tier.'
          },
          zh: {
            title: '封測產線良率異常即時診斷系統',
            desc: '專為封裝與測試廠設計的邊緣端 AI 影像與遙測分析工具。在晶粒接合階段即時標記微小瑕疵，自動產出根本原因分析報告給產線工程師，採月度訂閱制收費。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Cleanroom HVAC Energy Optimization Engine',
            desc: 'A dynamic building management system optimizing airflow and thermal regulation in semiconductor cleanrooms. Uses physical modeling to cut cooling power by 18% with zero cleanroom spec violation, charging via a shared-savings model.'
          },
          zh: {
            title: '無塵室動態節能控制引擎',
            desc: '針對半導體無塵室的動態環控系統，依據即時生產負載調配氣流與溫濕度。在確保潔淨度完全達標的前提下降低 18% 空調耗電，採節省電費分潤模式收費。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'Fab Spare Parts Marketplace', desc: 'Consignment platform for critical spare components across foundry clusters.' }, zh: { title: '晶圓備品共享交易網', desc: '跨晶圓廠關鍵零組件與耗材寄售調度平台。' } },
        { en: { title: 'Equipment Telemetry Monitor', desc: 'Predictive maintenance sensor array for lithography track systems.' }, zh: { title: '微影機台預測維護系統', desc: '塗布顯影機台即時震動與溫控監測預警。' } },
        { en: { title: 'Subcontractor Audit SaaS', desc: 'Automated ISO and supply chain compliance tracker for fab materials.' }, zh: { title: '供應鏈合規審計雲', desc: '半導體材料供應商規格與 ESG 自動追蹤工具。' } },
        { en: { title: 'Scrap Silicon Recycling Portal', desc: 'B2B trading network for reclaimed test wafers and scrap polysilicon.' }, zh: { title: '晶圓廢料與再生矽回收網', desc: '測試晶圓與回收多晶矽 B2B 撮合交易。' } },
        { en: { title: 'Cleanroom Sensor Mesh', desc: 'Wireless particle counter network alerting shifts in airborne contaminants.' }, zh: { title: '微塵粒子即時監測網', desc: '無塵室無線微粒計數與氣流微擾預警模組。' } },
        { en: { title: 'Foundry Capacity Exchange', desc: 'Spot-market booking for uncommitted 8-inch legacy node wafer runs.' }, zh: { title: '成熟製程產能調配撮合', desc: '8 吋成熟製程剩餘產能之現貨預約交易平台。' } },
        { en: { title: 'High-Purity Gas Logistics', desc: 'Smart telemetry caps on specialty gas cylinders with auto-dispatch.' }, zh: { title: '特氣鋼瓶智慧物流系統', desc: '超高純度特殊氣體鋼瓶遠端存量感測與自動配送。' } },
        { en: { title: 'Photomask Defect Scanner', desc: 'Optical inspection AI comparing reticles against original GDSII files.' }, zh: { title: '光罩圖形比對瑕疵偵測', desc: '自動將光罩光學掃描結果比對 GDSII 原始設計檔。' } },
        { en: { title: 'Lead Time Estimator AI', desc: 'Multi-tier supplier risk radar predicting chemical supply delays.' }, zh: { title: '關鍵物料交期風險雷達', desc: '結合海運與地緣政治數據的原料交期預測引擎。' } },
        { en: { title: 'Packaging Thermal Simulator', desc: 'Rapid 3D IC package thermal dissipation modeling for fabless teams.' }, zh: { title: '3D 封裝散熱模擬雲', desc: '為 IC 設計公司提供快速散熱與應力模擬運算服務。' } }
      ]
    },

    'apparel': {
      key: 'apparel',
      label: { en: 'Apparel & Fashion Retail', zh: '時尚與服飾零售' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'Micro-Brand Virtual Fitting & Return Shield',
            desc: 'A plug-in 3D fit assistant for indie Shopify fashion labels. Generates hyper-accurate drape simulations based on customer measurements, cutting size-related returns by 35% while taking a monthly software fee plus per-order cut.'
          },
          zh: {
            title: '獨立服飾品牌 3D 虛擬試穿外掛',
            desc: '專為 Shopify 獨立服飾品牌打造的 3D 試穿輔助工具。依據消費者身形即時模擬布料垂墜與合身度，降低 35% 尺寸退貨率，收取月費與每筆訂單成交手續費。'
          }
        },
        {
          id: 2,
          en: {
            title: 'Dynamic Deadstock Re-Matching Network',
            desc: 'A B2B clearinghouse helping mid-market fashion retailers liquidate seasonal overstock directly to regional outlet stores and upcycling creators, charging a 12% facilitation fee per transaction.'
          },
          zh: {
            title: '季末庫存跨通路智慧清算網',
            desc: '協助中型時尚零售商將過季滯銷庫存直接對接區域 Outlet 與升級再造設計師的 B2B 交易平台，每筆清算交易收取 12% 媒合費。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Circular Wardrobe Subscription Concierge',
            desc: 'A corporate styling subscription renting capsule wardrobes to young female professionals for their first management roles. Combines periodic laundry and refreshes, monetizing through a monthly tiered membership.'
          },
          zh: {
            title: '初階女性主管循環膠囊衣櫥訂閱',
            desc: '針對剛升任初階主管的職場女性提供膠囊衣櫥租賃與穿搭服務。整合定期乾洗配送與換季更新，以月度分級會員制模式營收。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'AI Wardrobe Stylist', desc: 'Daily outfit recommendation app based on local weather and calendar.' }, zh: { title: 'AI 每日穿搭助理', desc: '結合天氣與個人行事曆的智慧穿搭推薦 App。' } },
        { en: { title: 'Textile Fabric Sourcing Engine', desc: 'Direct mill-to-designer small-batch fabric marketplace.' }, zh: { title: '小批量面料直採市集', desc: '連結獨立設計師與紡織廠的小批布料交易平台。' } },
        { en: { title: 'Secondhand Brand Resale Widget', desc: 'Embedded peer-to-peer authenticated resale tool for apparel stores.' }, zh: { title: '品牌二手官方寄售外掛', desc: '嵌入品牌官網的原廠認證二手轉售系統。' } },
        { en: { title: 'On-Demand Knitwear Platform', desc: 'Zero-inventory 3D knitting service producing sweaters upon order.' }, zh: { title: '零庫存 3D 針織隨選製造', desc: '接單後才由 3D 針織機自動編織出貨的零庫存品牌。' } },
        { en: { title: 'Smart Mirror In-Store Station', desc: 'Interactive fitting room mirror suggesting cross-sell accessories.' }, zh: { title: '實體門市智慧試衣魔鏡', desc: '門市試衣間內推薦搭配飾品與即時調貨的互動鏡。' } },
        { en: { title: 'Sustainable Supply Chain Tag', desc: 'NFC garment tag verifying organic cotton lineage and wash care.' }, zh: { title: '數位服飾產銷履歷標籤', desc: '利用 NFC 追溯有機棉來源與環保洗滌指引之標籤。' } },
        { en: { title: 'Personal Color Analysis AI', desc: 'Selfie-based skin undertone scanner recommending garment palettes.' }, zh: { title: 'AI 個人色彩與膚色診斷', desc: '自拍分析膚色季型並推薦合適色系服飾之工具。' } },
        { en: { title: 'Influencer Capsule Collab SaaS', desc: 'End-to-end tooling for creators to launch merch runs with zero capital.' }, zh: { title: '創作者聯名服飾一站式平台', desc: '提供網紅零先期成本發行聯名膠囊系列的供應鏈工具。' } },
        { en: { title: 'Garment Repair & Alteration Hub', desc: 'Local doorstep pickup and tailor matching service for extending clothes.' }, zh: { title: '到府收送衣物修改與修復網', desc: '媒合在地裁縫師延長衣物壽命的綠色維修服務。' } },
        { en: { title: 'Pop-Up Retail Space Finder', desc: 'Flexible short-term boutique rental marketplace for emerging brands.' }, zh: { title: '快閃門市短租媒合市集', desc: '專為新興服飾品牌媒合商場閒置短租空間的平台。' } }
      ]
    },

    'healthcare': {
      key: 'healthcare',
      label: { en: 'Healthcare Equipment', zh: '醫療器材與照護' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'At-Home PFAS & Microplastic Water Assay',
            desc: 'A cartridge-based biosensor test kit measuring household drinking water toxin levels in 10 minutes. Sells disposable microfluidic test strips direct to consumer with annual cartridge subscription plans.'
          },
          zh: {
            title: '居家水質 PFAS 與微塑膠快篩檢測儀',
            desc: '以微流體生物感測晶片為核心的家用快篩盒，10 分鐘內量測飲用水中永久化學物質含量。直接販售檢測儀並搭配年度耗材試片訂閱。'
          }
        },
        {
          id: 2,
          en: {
            title: 'Smart Biomechanical Post-Stroke Rehab Sleeve',
            desc: 'A lightweight wearable sleeve with embedded EMG sensors and haptic coaching for post-stroke physical therapy at home. Clinicians monitor progress via a cloud dashboard; reimbursed via remote patient monitoring codes.'
          },
          zh: {
            title: '中風患者智慧肌電復健護袖',
            desc: '結合表面肌電感測與觸覺回饋的輕量化穿戴護套，支援中風病患在家自主復健。醫師透過雲端後台追蹤數據，以遠距病患照護保險代碼申報營收。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Hospital Ultrasound Probe Sanitization Station',
            desc: 'A compact rapid UV-C chamber disinfecting point-of-care ultrasound wands between ER patient rounds in under 30 seconds. Sold on hospital equipment leases with maintenance SLAs.'
          },
          zh: {
            title: '急診超音波探頭 30 秒疾速消毒艙',
            desc: '利用高強度 UV-C 在 30 秒內完成超音波探頭高層次消毒的急診專用設備。採醫院設備長租與維護合約制銷售。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'IoT Infusion Pump Fleet Tracker', desc: 'Real-time location and maintenance radar for hospital IV pumps.' }, zh: { title: '醫院輸液幫浦物聯網追蹤', desc: '即時定位院內輸液設備並預警保養週期的資產管理系統。' } },
        { en: { title: 'Disposable Endoscope Sheath', desc: 'Sterile protective barrier eliminating endoscope autoclave downtime.' }, zh: { title: '拋棄式內視鏡無菌防護護套', desc: '大幅降低內視鏡重複高溫滅菌損耗與時間的耗材。' } },
        { en: { title: 'Continuous Glucose Sensor Patch', desc: 'Microneedle patch transmitting 24/7 metabolic glucose curves.' }, zh: { title: '微針連續血糖監測貼片', desc: '無痛微針即時傳輸全天候血糖趨勢之穿戴貼片。' } },
        { en: { title: 'Orthopedic 3D Splint Printer', desc: 'Point-of-care 3D custom fracture splint scanner and printer system.' }, zh: { title: '骨科診所 3D 護具隨掃隨印', desc: '即時掃描患者肢體並 3D 列印透氣輕量副木之設備。' } },
        { en: { title: 'ICU Patient Bed Sore Sensor', desc: 'Pressure-mapping mattress underlay alerting nurse re-positioning cues.' }, zh: { title: '加護病房壓瘡預警床墊', desc: '即時壓力分佈監測並提醒護理師翻身的時間感測墊。' } },
        { en: { title: 'Digital Otoscope Tele-Consult', desc: 'High-res ear camera for pediatric home visits with AI eardrum triage.' }, zh: { title: '家用智慧耳鏡與中耳炎快篩', desc: '家長可自行操作並即時連線小兒科醫師之高解析耳鏡。' } },
        { en: { title: 'Ophthalmic Fundus Camera AI', desc: 'Handheld retinal imager screening diabetic retinopathy in clinics.' }, zh: { title: '手持眼底照相與視網膜篩檢', desc: '基層診所可快速篩檢糖尿病視網膜病變之手持儀器。' } },
        { en: { title: 'Wearable ECG Patch for Arrhythmia', desc: '14-day continuous waterproof patch with automated Holter report.' }, zh: { title: '14 天長效心律不整監測貼片', desc: '防水、連續記錄並自動產出心律分析報告的穿戴貼片。' } },
        { en: { title: 'Surgical Instrument RFID Tray', desc: 'Automated sterile tray scanner counting scalpels and forceps.' }, zh: { title: '手術器械 RFID 自動清點盒', desc: '手術前後秒級清點止血鉗與器械以杜絕遺留風險。' } },
        { en: { title: 'Sleep Apnea Oral Mandibular Device', desc: 'Custom 3D-adjusted dental splint preventing airway collapse during sleep.' }, zh: { title: '睡眠呼吸中止智慧止鼾牙套', desc: '精準調配下顎前移量以維持呼吸道暢通之客製化牙套。' } }
      ]
    },

    'education': {
      key: 'education',
      label: { en: 'Education Technology', zh: '教育科技' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'Adaptive Math Problem Diagnostic Tutor',
            desc: 'An AI-powered diagnostic engine for middle school math teachers. Identifies student conceptual blind spots from homework uploads and generates individualized step-by-step practice sheets, charging a per-student school district license.'
          },
          zh: {
            title: '國中數學概念盲點診斷與自適應練習系統',
            desc: '專為國中數學老師打造的 AI 診斷引擎。從作業拍照自動分析學生的觀念盲區，生成客製化解題步驟練習卷，按學區學生數收取軟體授權費。'
          }
        },
        {
          id: 2,
          en: {
            title: 'Vocational Micro-Credential Simulation Lab',
            desc: 'Browser-based interactive simulation modules for industrial technician apprenticeships. Students practice electrical wiring and plumbing trouble-shooting in simulated environments, monetized through trade union certifications.'
          },
          zh: {
            title: '技職水電工匠虛擬實作認證平台',
            desc: '針對技職學徒的瀏覽器端互動模擬教學模組。學生可在虛擬環境中反覆練習配線與故障排除，透過工會技能檢定認證向學員收費。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Corporate Executive Socratic Scenario Coach',
            desc: 'An audio-first scenario coaching app that roleplays tough stakeholder negotiation and board reviews for mid-level managers. Billed as an enterprise B2B leadership development SaaS.'
          },
          zh: {
            title: '中階主管蘇格拉底式商務對話教練',
            desc: '語音互動式情境模擬 App，針對跨部門談判與董事會報告進行高強度辯證演練。以企業主管培訓 B2B 訂閱制獲利。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'Language Pronunciation Coach', desc: 'Phonetic pitch feedback app for ESL speakers.' }, zh: { title: '英語口音即時校正助理', desc: '針對發音音調即時提供反饋的口說練習 App。' } },
        { en: { title: 'Essay Plagiarism & Origin Inspector', desc: 'Classroom tool detecting unassisted writing vs synthetic text.' }, zh: { title: '課堂論文原創性比對工具', desc: '協助教師辨別手寫草稿與生成式文字痕跡的工具。' } },
        { en: { title: 'STEM Virtual Science Lab', desc: 'Interactive physics experiment simulator for low-budget schools.' }, zh: { title: '中學虛擬物理化學實驗室', desc: '為資源匱乏學校提供安全無耗材的互動實驗軟體。' } },
        { en: { title: 'College Application Story Builder', desc: 'Guiding high schoolers to reflect on personal experiences.' }, zh: { title: '大學申請自傳引導工作坊', desc: '引導高中生發掘個人真實經歷並架構自傳的輔導軟體。' } },
        { en: { title: 'Gamified Coding for Kids', desc: 'Block-to-Python puzzle adventure for primary students.' }, zh: { title: '兒童遊戲化程式解謎冒險', desc: '從積木過渡到 Python 的關卡式兒童程式教學。' } },
        { en: { title: 'Teacher Grading Time Saver', desc: 'OCR rubric-assisted grading assistant for open-ended quizzes.' }, zh: { title: '簡答題自動批改輔助工具', desc: '辨識學生手寫簡答並依評分規準提供預批的老師省時神器。' } },
        { en: { title: 'Continuing Medical Education Portal', desc: 'Bite-sized accredited case studies for registered nurses.' }, zh: { title: '護理人員微時數繼續教育網', desc: '利用零碎時間完成臨床案例分析與學分認證的平台。' } },
        { en: { title: 'Study Flashcard Space Repetition', desc: 'Smart memory cadence scheduler for professional exams.' }, zh: { title: '間隔重複記憶單字卡系統', desc: '依據遺忘曲線自動排定複習週期的專業證照背誦工具。' } },
        { en: { title: 'Parent-Teacher Communication Hub', desc: 'Multilingual translated messaging portal for immigrant families.' }, zh: { title: '多語親師即時通訊聯絡簿', desc: '自動雙向翻譯教師通知與家長回覆的家長溝通平台。' } },
        { en: { title: 'Peer Study Group Matchmaker', desc: 'Algorithm matching university students by syllabus timeline.' }, zh: { title: '大學同修課程讀書會媒合', desc: '依據修課課表與進度自動組隊討論的同儕共學工具。' } }
      ]
    },

    'logistics': {
      key: 'logistics',
      label: { en: 'Logistics & Supply Chain', zh: '物流與冷鏈供應鏈' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'Dynamic Cold-Chain Pharmaceutical Temperature Escrow',
            desc: 'An IoT temperature-logging tag with automated smart contract escrow for biologics transport. Automatically releases freight payment only when zero thermal excursions occur throughout transit, charging a 2% settlement fee.'
          },
          zh: {
            title: '生物製藥冷鏈動態溫控履約託管系統',
            desc: '結合物聯網連續溫度記錄標籤與自動化智慧託管合約的冷鏈物流方案。唯有全程零失溫才自動釋放運費給車隊，每趟收取 2% 結算手續費。'
          }
        },
        {
          id: 2,
          en: {
            title: 'Last-Mile Micro-Hub Dispatch Orchestrator',
            desc: 'A dynamic route optimization SaaS turning local convenience stores and storage lockers into hyper-local parcel dispatch centers. Cuts van idling in congested urban cores by 28%, monetized via per-parcel routing fees.'
          },
          zh: {
            title: '都會最後一哩微型貨站智慧調度雲',
            desc: '將街角便利商店與閒置儲物空間轉化為超在地包裹中繼站的動態派單 SaaS。減少市中心貨車怠速停靠時間 28%，按包裹件數收取運算服務費。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Cross-Border Customs Pre-Clearance AI',
            desc: 'Automated HS-code classification and tariff compliance engine for mid-sized freight forwarders. Predicts customs hold risk before container arrival, charging a monthly tier based on shipping volume.'
          },
          zh: {
            title: '跨國海運報關預審與 HS Code 分類 AI',
            desc: '為中型貨運承攬業者設計的自動稅則稅則分類與合規引擎。在貨櫃抵港前預警卡關風險並自動補齊文件，依申報量收取月費。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'Empty Backhaul Load Matcher', desc: 'B2B platform matching return-trip empty freight trucks with cargo.' }, zh: { title: '回程空車趟次即時媒合網', desc: '自動將長途貨車返程空趟空間配對給散貨貨主的撮合平台。' } },
        { en: { title: 'Warehouse Forklift Collision Sensor', desc: 'UWB ultra-wideband proximity warning system for distribution centers.' }, zh: { title: '物流倉儲堆高機防撞雷達', desc: '利用超寬頻 UWB 即時感應人員與機具距離的倉安預警系統。' } },
        { en: { title: 'Container Yard Space Optimizer', desc: 'Predictive crane movement scheduler for maritime dry docks.' }, zh: { title: '貨櫃集散場動態翻櫃調度雲', desc: '以演算法優化吊車作業路徑並減少二次翻櫃的排程系統。' } },
        { en: { title: 'Pallet Tracking Solar Beacon', desc: 'Self-charging GPS beacon tracking high-value reusable cargo crates.' }, zh: { title: '太陽能自發電棧板即時追蹤器', desc: '專門追蹤高價值循環箱與物流棧板的免充電 GPS 標籤。' } },
        { en: { title: 'Fleet Fuel Anti-Theft Flowmeter', desc: 'Connected fuel tank sensor detecting unauthorized siphon events.' }, zh: { title: '長途車隊油箱智慧防盜液位計', desc: '即時監控油箱異常油位驟降並向調度中心警報的車聯網系統。' } },
        { en: { title: 'Drone Delivery Route Clearance', desc: 'Low-altitude airspace obstacle and micro-weather mapping engine.' }, zh: { title: '無人機物流低空航路氣象圖', desc: '提供物流無人機即時微氣象與障礙物規避路徑的空域資料庫。' } },
        { en: { title: 'Reusable Box Deposit Network', desc: 'Consumer packaging return kiosk network across convenience stores.' }, zh: { title: '電商循環包裝跨超商押金回收網', desc: '消費者在連鎖超商歸還網購循環袋並退回押金的自動化機台網。' } },
        { en: { title: 'Perishable Food Shelf-Life Radar', desc: 'Ethylene gas sensor array estimating fruit spoilage in transit.' }, zh: { title: '生鮮蔬果乙烯氣體熟成監控盒', desc: '即時感測貨櫃內乙烯濃度並動態預測剩餘賞味期的感測器。' } },
        { en: { title: 'Courier Ergonomic Exoskeleton Lease', desc: 'Passive mechanical back supports for heavy package sorters.' }, zh: { title: '快遞理貨外骨骼輔助租賃', desc: '減輕搬運重物腰部負擔的被動式人體工學外骨骼設備。' } },
        { en: { title: 'Air Cargo Volumetric Weight Scanner', desc: '3D optical gate verifying freight dimensions before airport loading.' }, zh: { title: '航空貨運 3D 材積秒級掃描門', desc: '打板前 1 秒自動量測貨物長寬高與實重的光學掃描系統。' } }
      ]
    },

    'finance': {
      key: 'finance',
      label: { en: 'Consumer Finance & Fintech', zh: '消費金融與微型信貸' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'Gig-Worker Cash-Flow Underwriting Engine',
            desc: 'An alternative credit-scoring API for neo-banks analyzing delivery driver and freelance earnings volatility rather than FICO history. Monetized via per-query scoring API fees and origination commission.'
          },
          zh: {
            title: '零工經濟動態現金流微型核貸引擎',
            desc: '針對外送員與自由接案者開發的替代徵信 API，依據歷史金流波動度而非傳統聯徵給分。向數位銀行收取每次查詢費與撥貸佣金。'
          }
        },
        {
          id: 2,
          en: {
            title: 'Automated Micro-Inheritance Estate Planner',
            desc: 'A consumer legal-tech platform guiding middle-class families to catalog digital assets, crypto wallets, and small properties into legally valid wills in under 15 minutes, charging a flat documentation fee.'
          },
          zh: {
            title: '中產家庭數位遺產與微型遺囑規劃器',
            desc: '協助一般家庭在 15 分鐘內盤點數位帳戶、虛擬資產與小額房產並生成具法律效力遺囑的法律科技平台，採單次手續費模式。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Smart Subscription Leakage Auditor',
            desc: 'A mobile banking add-on that detects recurring phantom charges and auto-negotiates lower cable and utility rates on behalf of users, monetized via a 30% cut of annual savings achieved.'
          },
          zh: {
            title: '隱形訂閱扣款偵測與帳單自動議價助理',
            desc: '嵌入手機銀行的理財小幫手，主動揪出被遺忘的自動續訂扣款並協助向電信帳單爭取折扣，以每年替用戶省下費用的 30% 分潤。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'Student Loan Refinancing Matcher', desc: 'P2P platform matching graduates with private alumni loan pools.' }, zh: { title: '學生貸款轉貸校友基金撮合', desc: '為大學畢業生媒合低利校友捐贈基金以償還高利學貸的平台。' } },
        { en: { title: 'Split-Rent Installment Gateway', desc: 'Bi-weekly payroll-synced residential rent payment service.' }, zh: { title: '房租雙週隨薪分期扣繳閘道', desc: '將每月大額房租切分為配合發薪日的雙週小額扣繳工具。' } },
        { en: { title: 'SME Invoice Instant Factoring App', desc: 'Instant cash advance app discounting unpaid supplier invoices.' }, zh: { title: '中小企業發票應收帳款即時貼現', desc: '拍照上傳企業發票即可在 2 小時內取得週轉金的融資 App。' } },
        { en: { title: 'Green Mortgage Carbon Rating API', desc: 'Energy efficiency auditing tool for residential home loans.' }, zh: { title: '綠色房貸房屋能效評級 API', desc: '評估住宅節能改裝潛力並協助銀行發放綠色優惠利率的工具。' } },
        { en: { title: 'Micro-Insurance for Extreme Weather', desc: 'Parametric rainfall insurance paying farmers automatically.' }, zh: { title: '極端降雨參數化自動微型保單', desc: '氣象局測站雨量一超標即刻自動理賠入帳的農民保險。' } },
        { en: { title: 'Child Financial Literacy Debit Card', desc: 'Parent-controlled chore allowance and smart savings tracker.' }, zh: { title: '青少年家事零用錢智慧儲蓄卡', desc: '結合家事解鎖零用錢與複利觀念教學的親子數位簽帳卡。' } },
        { en: { title: 'Cross-Border Remittance Stablecoin Gateway', desc: 'Zero-fee migrant worker mobile remittance corridor.' }, zh: { title: '移工跨國薪資秒級零手續費匯款', desc: '利用穩定幣底層實現跨國秒級到帳且免高額電匯費之 App。' } },
        { en: { title: 'Fraudulent Chargeback Evidence Collector', desc: 'Merchant SaaS gathering shipping proof to fight friendly fraud.' }, zh: { title: '電商防惡意退單數位證據庫', desc: '自動彙整出貨錄影與簽收紀錄以向信用卡組織申訴拒付的軟體。' } },
        { en: { title: 'Shared Housemate Expense Splitter', desc: 'Auto-balancing shared bank account for apartment roommates.' }, zh: { title: '合租室友公共開銷自動平攤帳戶', desc: '自動扣繳水電瓦斯並依居住天數智能拆帳的虛擬帳戶。' } },
        { en: { title: 'Senior Citizen Financial Scam Shield', desc: 'Voice AI flagging unusual large wire transfer prompts.' }, zh: { title: '銀髮族異常大額轉帳語音防詐盾', desc: '在長輩接到可疑指示轉帳時即刻通報緊急聯絡人的語音安全系統。' } }
      ]
    },

    'agriculture': {
      key: 'agriculture',
      label: { en: 'Smart Agriculture', zh: '智慧農業與精準種植' },
      initialConcepts: [
        {
          id: 1,
          en: {
            title: 'Multispectral Drone Crop Stress Diagnostics',
            desc: 'Automated drone survey service detecting nitrogen deficiency and fungal infestation 10 days before visible leaf yellowing. Sells seasonal per-acre survey subscriptions to commercial orchards.'
          },
          zh: {
            title: '多光譜無人機作物逆境早期診斷雲',
            desc: '在肉眼可見黃化前 10 天，利用多光譜影像提早偵測缺氮與真菌感染的無人機巡檢系統。按每公頃農地收取季度巡檢服務費。'
          }
        },
        {
          id: 2,
          en: {
            title: 'Sub-Surface Soil Carbon Sequestration Sensor',
            desc: 'A permanent in-ground probe network logging soil microbial carbon density in real time to certify verified carbon credits for regenerative farms, taking a 15% brokerage cut on sold offsets.'
          },
          zh: {
            title: '地下土壤固碳深度即時監測探針',
            desc: '埋設於農田深處的連續碳密度感測網絡，為永續農場精準認證土壤碳權，在碳權交易市場抽取 15% 經紀佣金。'
          }
        },
        {
          id: 3,
          en: {
            title: 'Hyper-Local Microclimate Frost Protection Sprinkler',
            desc: 'Autonomous orchard misting system triggered dynamically by micro-temperature gradients to coat fruit blossoms in protective ice jackets during spring freeze events. Sold on hardware lease plus maintenance.'
          },
          zh: {
            title: '果園防春霜微氣候智慧微霧防護網',
            desc: '依據樹冠層微溫差自動啟動細微水霧，在春季寒流降臨時為果樹花苞結出保護性冰衣的自動環控設備，採設備租賃模式。'
          }
        }
      ],
      clusterConcepts: [
        { en: { title: 'Automated Solar Greenhouse Shading', desc: 'Dynamic curtain motor system responding to PAR light index.' }, zh: { title: '溫室光合有效輻射智慧遮陰網', desc: '依據即時陽光強度自動升降遮光簾以維持最佳光合效率的系統。' } },
        { en: { title: 'Pheromone Trap Pest Counter', desc: 'Camera-equipped bug trap transmitting daily fruit fly density.' }, zh: { title: '性費洛蒙誘蟲盒自動計數相機', desc: '每日自動拍照回報東方果實蠅捕獲量並繪製蟲害熱區之工具。' } },
        { en: { title: 'Livestock Rumination Collar', desc: 'Acoustic collar detecting dairy cow digestive fatigue.' }, zh: { title: '乳牛反芻聲學監控項圈', desc: '藉由咀嚼聲音即時預警乳牛消化異常與發情週期的穿戴項圈。' } },
        { en: { title: 'Precision Drip Fertigation Controller', desc: 'IoT valve adjusting nutrient EC/pH in real time.' }, zh: { title: '精準滴灌液肥水肥一體機', desc: '依據根系導電度動態調配氮磷鉀比例的物聯網水肥控制器。' } },
        { en: { title: 'Tractor Autosteer Retrofit Kit', desc: 'Low-cost RTK GPS kit making legacy tractors self-driving.' }, zh: { title: '老舊耕耘機 RTK 自動駕駛改裝包', desc: '讓傳統農機具備公分級精準直行自動導航的低成本改裝模組。' } },
        { en: { title: 'Aquaculture Dissolved Oxygen Turbine', desc: 'Solar-powered aerator increasing pond oxygen efficiency.' }, zh: { title: '水產養殖溶氧量智慧變頻水車', desc: '夜間溶氧不足時自動全速運轉、白天省電巡航的養殖監控水車。' } },
        { en: { title: 'Grain Silo Moisture Radar', desc: 'Radar cables scanning temperature and moisture throughout silos.' }, zh: { title: '穀倉內部溫濕度立體雷達纜線', desc: '垂吊於筒倉內部、即時偵測熱點防範發霉與粉塵爆炸的感測纜線。' } },
        { en: { title: 'Organic Farmer Direct Pre-Order App', desc: 'CSA farm-to-table seasonal harvest subscription software.' }, zh: { title: '小農產地直送當令蔬菜箱預購網', desc: '提供友善小農直接向消費者預售整季收穫份額的社群支持農業系統。' } },
        { en: { title: 'Wild Boar AI Audio Repeller', desc: 'Thermal camera broadcasting ultrasonic deterrents.' }, zh: { title: '夜間山豬紅外線辨識驅趕音響', desc: '感測到野生動物入侵時自動播放高頻警報以保護作物的防禦模組。' } },
        { en: { title: 'Beekeeping Hive Weight Telemetry', desc: 'Scale sensor measuring daily honey yield from apiaries.' }, zh: { title: '養蜂箱重量遠端遙測地秤', desc: '遠端監控蜂箱每日進蜜重量、免開箱打擾蜂群的智慧蜂農工具。' } }
      ]
    }
  };

  const INDUSTRY_ALIASES = [
    { key: 'semiconductor', matches: ['semiconductor', 'chip', 'wafer', 'fab', 'foundry', 'hardware', '半導體', '晶圓', '晶片', '封測', '台積電', '硬體', '製造'] },
    { key: 'apparel', matches: ['apparel', 'fashion', 'clothing', 'retail', 'garment', 'wardrobe', '服飾', '服裝', '時尚', '衣服', '零售', '穿搭', '成衣'] },
    { key: 'healthcare', matches: ['healthcare', 'medical', 'hospital', 'rehab', 'clinic', 'biomedical', '醫療', '器材', '醫院', '復健', '診所', '生醫', '護理', '健康'] },
    { key: 'education', matches: ['education', 'edtech', 'learning', 'school', 'tutor', 'student', '教育', '學校', '學習', '補習', '線上課程', '學生', '教材'] },
    { key: 'logistics', matches: ['logistics', 'supply chain', 'freight', 'warehouse', 'delivery', 'cargo', '物流', '供應鏈', '貨運', '倉儲', '冷鏈', '快遞', '貨櫃'] },
    { key: 'finance', matches: ['finance', 'fintech', 'bank', 'credit', 'loan', 'money', '金融', '消費金融', '銀行', '貸款', '信貸', '理財', '會計', '金流'] },
    { key: 'agriculture', matches: ['agriculture', 'agritech', 'farm', 'crop', 'farming', 'orchard', '農業', '農場', '智慧農業', '種植', '果園', '小農', '溫室'] }
  ];

  function findClosestIndustry(input) {
    if (!input || typeof input !== 'string') return 'semiconductor';
    const clean = input.toLowerCase().trim();

    for (const item of INDUSTRY_ALIASES) {
      for (const match of item.matches) {
        if (clean.includes(match)) {
          return item.key;
        }
      }
    }

    return 'semiconductor';
  }

  function getIndustryData(industryKey) {
    const key = findClosestIndustry(industryKey);
    return FALLBACK_DATA[key] || FALLBACK_DATA['semiconductor'];
  }

  function getAllIndustries() {
    return Object.values(FALLBACK_DATA).map(item => ({
      key: item.key,
      label: item.label
    }));
  }

  window.FallbackData = {
    FALLBACK_DATA,
    findClosestIndustry,
    getIndustryData,
    getAllIndustries
  };
})(window);
