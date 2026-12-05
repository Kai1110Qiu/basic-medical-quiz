// ═══════════════════════════════════════════
// 免疫学题库（1个题库，47题）— 由文档导入，无解析
// ═══════════════════════════════════════════
const BANKS_IMMUNOLOGY = [
  {
    "id": "immuno_all",
    "subject": "免疫学",
    "name": "免疫学全部题库（47题）",
    "questions": [
      {
        "type": "single",
        "stem": "机体抵抗病原微生物感染的功能称为",
        "options": [
          "免疫监视",
          "免疫自稳",
          "免疫耐受",
          "免疫防御",
          "免疫调节"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "关于细胞因子的叙述，下列哪项是错误的？",
        "options": [
          "一般是小分子蛋白质",
          "与CKR结合后才能发挥作用",
          "仅以内分泌方式发挥作用",
          "生物学效应具有拮抗性",
          "生物学效应具有重叠性"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "牛痘苗的发明者是",
        "options": [
          "德国Behring",
          "法国Pasteur",
          "德国Koch",
          "澳大利亚Burnet",
          "英国Jenner"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "免疫监视功能低下时易发生",
        "options": [
          "自身免疫病",
          "超敏反应",
          "肿瘤",
          "免疫缺陷病",
          "移植排斥反应"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "抗体对具有相同或相似决定簇的不同抗原的反应称为",
        "options": [
          "特异性反应",
          "交叉反应",
          "非特异性反应",
          "过敏反应",
          "以上都不是"
        ],
        "answer": 1,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "在种系发生过程中最早出现的Ig是",
        "options": [
          "IgG",
          "IgM",
          "IgE",
          "IgD",
          "IgA"
        ],
        "answer": 1,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "抗体与抗原结合的部位是",
        "options": [
          "CH区",
          "VH区",
          "CL区",
          "VL区",
          "VH与VL区"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "三条补体激活途径的共同点是",
        "options": [
          "参与的补体成分相同",
          "所需离子相同",
          "C3转化酶的组成相同",
          "激活物质相同",
          "膜攻击复合物的形成及其溶细胞效应相同"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "只具有与抗体结合能力，而单独不能诱导抗体产生的物质是",
        "options": [
          "自身抗原",
          "完全抗原",
          "半抗原",
          "胸腺依赖性抗原",
          "胸腺非依赖性抗原"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "能刺激红细胞前体细胞增殖分化为成熟红细胞的细胞因子是",
        "options": [
          "IL-1",
          "IL-2",
          "IL-4",
          "IFN",
          "EPO"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "细胞因子不包括",
        "options": [
          "淋巴毒素",
          "过敏毒素",
          "白细胞介素",
          "生长因子",
          "干扰素"
        ],
        "answer": 1,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "刺激B细胞产生抗体时需要Th细胞辅助的抗原是",
        "options": [
          "胸腺依赖性抗原",
          "胸腺非依赖性抗原",
          "异种抗原",
          "自身抗原",
          "半抗原"
        ],
        "answer": 0,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "与抗原结合后，激活补体能力最强的Ig是",
        "options": [
          "IgA",
          "IgD",
          "IgM",
          "IgG",
          "IgE"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "补体系统3种激活途径均必须有哪种成分参加？",
        "options": [
          "C1q",
          "C4和C2",
          "C3",
          "B因子",
          "D因子"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "免疫系统的组成是",
        "options": [
          "中枢免疫器官、周围免疫器官",
          "免疫细胞、粘附免疫系统、中枢免疫器官",
          "中枢免疫器官、免疫细胞、皮肤免疫系统",
          "免疫分子、粘附免疫系统、皮肤免疫系统",
          "免疫器官、免疫组织、免疫细胞、免疫分子"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "CD4分子与MHC-Ⅱ类分子结合的区域是",
        "options": [
          "α1功能区",
          "β1功能区",
          "α2功能区",
          "β2功能区",
          "α3功能区"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "与MHC-Ⅰ类分子结合增强T细胞和靶细胞之间的相互作用的CD分子是",
        "options": [
          "CD3",
          "CD4",
          "CD8",
          "CD28",
          "CD40"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "所有T细胞特征性标志是",
        "options": [
          "BCR",
          "CD2",
          "CD4",
          "CD8",
          "TCR"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "能显著刺激初始型T细胞的APC是",
        "options": [
          "单核/巨噬细胞",
          "B细胞",
          "DC（树突状细胞）",
          "TH细胞",
          "NK细胞"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "T细胞在胸腺发育过程中，通过阳性选择获得",
        "options": [
          "自身MHC限制性",
          "自身耐受",
          "TCR的表达",
          "TCRα链基因重排",
          "TCRβ链基因重排"
        ],
        "answer": 0,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "与mIg共同组成BCR复合物的是",
        "options": [
          "CD19和CD21",
          "CD28和CD152",
          "CD79a和CD79b",
          "CD80和CD86",
          "CD40和CD40L"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "与HLA-B27阳性关联的是",
        "options": [
          "类风湿性关节炎",
          "系统性红斑狼疮",
          "强直性脊柱炎",
          "肾小球性肾炎咯血综合症",
          "乳糜泻"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "DC成熟后",
        "options": [
          "其MHC分子、辅助刺激分子和粘附分子表达显著提高",
          "体外激发MLR能力很强",
          "摄取、加工Ag能力大大增强",
          "A和B两项",
          "A、B和C三项"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "HLA Ⅰ类分子的重链胞外段有",
        "options": [
          "α1结构域",
          "α2结构域",
          "α3结构域",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "未成熟DC摄取Ag的途径有",
        "options": [
          "巨吞饮",
          "receptor-mediated endocytosis（受体介导的内吞）",
          "吞噬",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "介导Th细胞向B细胞提供第二活化信号的是",
        "options": [
          "CD154-CD40",
          "CD28-B7",
          "CD4-MHCⅡ类分子",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 0,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "关于T细胞与APC的非特异结合描述错误的是",
        "options": [
          "T细胞利用表面粘附分子与APC表面相应配基结合",
          "这种结合是可逆而短暂的",
          "这种结合仅为TCR特异识别结合抗原肽提供机会",
          "未能识别相应抗原肽的T细胞随即与APC分离",
          "与APC分离的T细胞不再进入淋巴细胞循环"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "免疫突触的功能是",
        "options": [
          "增强TCR与MHC-抗原肽复合物的亲和力",
          "促进T细胞信号转导分子的相互作用",
          "参与T细胞激活和细胞效应有效发挥",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "B细胞内化抗原描述错误的是",
        "options": [
          "只有产生了第一信号，B细胞才能内化抗原",
          "第一信号是抗原与mIg结合触发",
          "内化的抗原被靶向MHCⅠ类分子的抗原加工提呈途径",
          "内化的抗原被靶向MHCⅡ类分子的抗原加工提呈途径",
          "从脂筏转导BCR信号后，结合抗原的BCR被内化"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "T细胞介导的免疫应答可人为分成的几个阶段是",
        "options": [
          "T细胞特异性识别抗原阶段",
          "T细胞活化、增殖和分化阶段",
          "效应T细胞的产生及效应阶段",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "关于T细胞CD28与APC B7结合描述正确的是",
        "options": [
          "是T细胞活化的第二信号的重要提供途径",
          "能促进IL-2基因转录和稳定IL-2 mRNA",
          "亲和力不及CTLA4与B7的结合",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "不成熟B细胞mIg表达模式是",
        "options": [
          "IgM",
          "IgM、IgD",
          "IgG",
          "IgA",
          "IgE"
        ],
        "answer": 0,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "位于免疫突触中心区的分子有",
        "options": [
          "TCR",
          "抗原肽-MHC复合物分子",
          "T细胞膜辅助分子(如CD4和CD28)和相应配体",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "T细胞表面TCR识别抗原的辅助受体(co-receptor)分子是",
        "options": [
          "CD4",
          "CD8",
          "CD3",
          "上列A和B两项",
          "上列A、B和C三项"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "关于TI抗原描述错误的是",
        "options": [
          "即胸腺非依赖性抗原",
          "如某些细菌多糖及脂多糖",
          "能在无胸腺鼠诱导强的Ab应答",
          "能刺激初始B细胞",
          "在正常个体可诱导Ab产生和T细胞应答"
        ],
        "answer": 4,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "AIDS属于哪种免疫缺陷病？",
        "options": [
          "原发性免疫缺陷病",
          "体液免疫缺陷病",
          "联合免疫缺陷病",
          "获得性免疫缺陷病",
          "以上都不是"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "下列哪一项疾病属于免疫复合物型超敏反应？",
        "options": [
          "过敏性休克",
          "特应性皮炎",
          "新生儿溶血症",
          "链球菌感染后肾小球肾炎",
          "肺出血肾炎综合征"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "青霉素可以引起哪些类型超敏反应？",
        "options": [
          "Ⅰ、Ⅱ型超敏反应",
          "Ⅰ、Ⅱ、Ⅲ型超敏反应",
          "Ⅱ、Ⅳ型超敏反应",
          "Ⅰ、Ⅱ、Ⅲ、Ⅳ型超敏反应",
          "Ⅰ、Ⅱ、Ⅳ型超敏反应"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "免疫缺陷病是指",
        "options": [
          "免疫系统先天发育不全或后天受损所致免疫功能降低或缺失的一组临床综合征",
          "应用免疫抑制剂导致的免疫无应答状态",
          "由于过度而持久的自身免疫反应导致组织器官损伤的一类疾病",
          "机体对某些抗原所产生的非正常生理性免疫应答",
          "机体经某种抗原诱导后形成的特异性免疫无应答状态"
        ],
        "answer": 0,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "介导Ⅰ型超敏反应的抗体主要是",
        "options": [
          "IgG",
          "IgD",
          "IgE",
          "IgM",
          "IgA"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "抗体介导的超敏反应有",
        "options": [
          "Ⅰ、Ⅱ、Ⅳ型超敏反应",
          "Ⅰ、Ⅱ、Ⅲ型超敏反应",
          "Ⅰ、Ⅲ、Ⅳ型超敏反应",
          "Ⅱ、Ⅲ、Ⅳ型超敏反应",
          "Ⅱ、Ⅲ型超敏反应"
        ],
        "answer": 1,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "机体的抗肿瘤免疫效应机制中起主导作用的是",
        "options": [
          "体液免疫",
          "细胞免疫",
          "巨噬细胞杀伤肿瘤",
          "NK细胞杀伤肿瘤",
          "细胞因子杀瘤作用"
        ],
        "answer": 1,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "能直接杀伤肿瘤细胞的细胞因子是",
        "options": [
          "INF",
          "TNF",
          "TGF",
          "IL-2",
          "CSF"
        ],
        "answer": 1,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "介导ADCC杀伤肿瘤细胞的抗体主要是",
        "options": [
          "IgA",
          "IgM",
          "IgE",
          "IgG",
          "IgD"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "下列哪一项属于Ⅳ型超敏反应？",
        "options": [
          "过敏性休克",
          "血清病",
          "类风湿性关节炎",
          "结核菌素皮肤试验阳性",
          "系统性红斑狼疮"
        ],
        "answer": 3,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "与宫颈癌发病有关的病原是",
        "options": [
          "EBV",
          "HTLV-1",
          "HPV",
          "HCV",
          "HIV"
        ],
        "answer": 2,
        "exp": ""
      },
      {
        "type": "single",
        "stem": "介导Ⅰ型超敏反应的生物活性物质主要由下列哪一种细胞释放的？",
        "options": [
          "巨噬细胞",
          "单核细胞",
          "肥大细胞",
          "B细胞",
          "中性粒细胞"
        ],
        "answer": 2,
        "exp": ""
      }
    ]
  }
];
