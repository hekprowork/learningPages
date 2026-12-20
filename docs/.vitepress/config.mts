import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type MarkdownIt from 'markdown-it'
import katex from 'katex'
import { defineConfig } from 'vitepress'
import { publishReaderNavigation } from '../../scripts/question-readers.js'
import { publishQuestionIndex } from '../../scripts/public-question-index.js'
import { publishAgentContext } from '../../scripts/agent-context.js'

const projectRoot = resolve(process.cwd())
publishQuestionIndex(projectRoot)
const readerCatalog = publishReaderNavigation(projectRoot)
publishAgentContext(projectRoot, readerCatalog)
const workbookIncludePattern = /<!--\s*workbook-include:\s*cards\s+([^>\s]+)\s*-->/g

const readWorkbookCards = (relativePath: string): string => {
  const absolutePath = resolve(projectRoot, relativePath)
  const normalizedRoot = `${projectRoot}/`

  if (!absolutePath.startsWith(normalizedRoot)) {
    throw new Error(`Workbook include must stay inside the project: ${relativePath}`)
  }

  const source = readFileSync(absolutePath, 'utf8')
  const cards = source.match(/<PracticeCard\b[\s\S]*?<\/PracticeCard>/g) ?? []

  if (!cards.length) {
    throw new Error(`Workbook include contains no PracticeCard blocks: ${relativePath}`)
  }

  return cards.join('\n\n')
}

const workbookIncludePlugin = (markdown: MarkdownIt) => {
  markdown.core.ruler.before('block', 'workbook-includes', (state: { src: string }) => {
    state.src = state.src.replace(workbookIncludePattern, (_match, relativePath: string) =>
      readWorkbookCards(relativePath)
    )
  })
}

export default defineConfig({
  title: '學習筆記庫',
  description: 'Multi-Subject Engineering & Science Learning Portal',
  base: '/learningPages/',
  srcExclude: ['electronics/practice-source/**'],
  head: [
    ['meta', { name: 'theme-color', content: '#3b82f6' }]
  ],
  markdown: {
    math: true,
    config(markdown) {
      workbookIncludePlugin(markdown)
      const escapeHtmlAttr = (value: string) =>
        value
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/\r?\n/g, '&#10;')

      for (const displayMode of [false, true]) {
        const rule = displayMode ? 'math_block' : 'math_inline'
        const renderMathJax = markdown.renderer.rules[rule]
        markdown.renderer.rules[rule] = (tokens, index, ...args) => {
          const content = tokens[index].content
          try {
            // Validate at build time with KaTeX while deferring DOM expansion to <InlineMath>
            katex.renderToString(content, { displayMode, strict: 'ignore' })
            const texAttr = escapeHtmlAttr(content)
            return displayMode
              ? `<span class="katex-display" tabindex="0" style="overflow-x:auto;padding:.2em 0"><InlineMath :display="true" tex="${texAttr}" /></span>`
              : `<InlineMath tex="${texAttr}" />`
          } catch (error) {
            if (!(error instanceof katex.ParseError) || !renderMathJax) throw error
            return renderMathJax(tokens, index, ...args)
          }
        }
      }
    }
  },
  themeConfig: {
    siteTitle: 'Library 學習筆記庫',
    nav: [
      { text: '首頁', link: '/' },
      { text: '讓我的 Agent 找相似練習', link: '/agent-exam' },
      {
        text: 'Library 選擇科目',
        items: [
          { text: 'Solid-State 固態電子導論 (Solid-State)', link: '/solid-state/' },
          { text: 'Electronics 電子學 (Electronics)', link: '/electronics/' },
          { text: 'Circuits 電路學 (Circuits)', link: '/circuits/' },
          { text: 'Math 工程數學 (Engineering Math)', link: '/engineering-math/' }
        ]
      },
      { text: 'GitHub', link: 'https://github.com/hekprowork/learningPages' }
    ],
    sidebar: {
      '/solid-state/': [
        {
          text: 'Chapter 1: 結晶學與材料基礎 (Crystallography)',
          collapsed: false,
          items: [
            { text: '0001: 密勒指數與晶格幾何', link: '/solid-state/chapter1/0001-miller-indices' },
            { text: '0002: 鑽石結構與矽原子密度推導', link: '/solid-state/chapter1/0002-diamond-lattice-density' },
            { text: '0003: 塊狀晶體生長與矽晶圓製備', link: '/solid-state/chapter1/0003-bulk-crystal-growth' },
            { text: '0004: 半導體材料、晶格與晶胞', link: '/solid-state/chapter1/0004-materials-and-lattices' },
            { text: '0005: 磊晶生長、晶格匹配與缺陷', link: '/solid-state/chapter1/0005-epitaxial-growth' },
            { text: '0006: 週期晶體中的波與布里淵區', link: '/solid-state/chapter1/0006-waves-in-crystals' }
          ]
        },
        {
          text: 'Chapter 2: 原子與電子 (Atoms and Electrons)',
          collapsed: false,
          items: [
            { text: '章節導讀與目錄', link: '/solid-state/chapter2/' },
            { text: '0001: 物理模型與量子觀念的起點', link: '/solid-state/chapter2/0001-physical-models' },
            { text: '0002: 光電效應與光子的能量', link: '/solid-state/chapter2/0002-photoelectric-effect' },
            { text: '0003: 原子光譜與能階指紋', link: '/solid-state/chapter2/0003-atomic-spectra' },
            { text: '0004: 波耳氫原子模型', link: '/solid-state/chapter2/0004-bohr-model' },
            { text: '0005: 機率詮釋與不確定原理', link: '/solid-state/chapter2/0005-probability-and-uncertainty' },
            { text: '0006: 薛丁格波動方程式', link: '/solid-state/chapter2/0006-schrodinger-equation' },
            { text: '0007: 一維無限深位能井', link: '/solid-state/chapter2/0007-potential-well' },
            { text: '0008: 量子穿隧效應', link: '/solid-state/chapter2/0008-quantum-tunneling' },
            { text: '0009: 氫原子與四個量子數', link: '/solid-state/chapter2/0009-hydrogen-atom' },
            { text: '0010: 週期表、電子組態與半導體鍵結', link: '/solid-state/chapter2/0010-periodic-table' }
          ]
        },
        {
          text: 'Chapter 3: 半導體能帶與載子',
          collapsed: false,
          items: [
            { text: '章節導讀與目錄', link: '/solid-state/chapter3/' },
            { text: '0001: 鍵結、能帶與能隙', link: '/solid-state/chapter3/0001-energy-bands' },
            { text: '0002: 電子、電洞、摻雜與有效質量', link: '/solid-state/chapter3/0002-carriers-and-effective-mass' },
            { text: '0003: 費米分布與平衡載子濃度', link: '/solid-state/chapter3/0003-carrier-concentrations' },
            { text: '0004: 漂移、遷移率、電阻與霍爾效應', link: '/solid-state/chapter3/0004-drift-and-hall' },
            { text: '0005: 熱平衡下費米能階不變', link: '/solid-state/chapter3/0005-equilibrium-fermi-level' }
          ]
        },
        {
          text: '學習紀錄與延伸筆記 (Learning Records)',
          collapsed: true,
          items: [
            { text: '0001: 基礎半導體材料分類與價電子結構', link: '/solid-state/learning-records/0001-bandgap-and-valence-electrons' },
            { text: '0002: 密勒指數晶面求法與面間距幾何', link: '/solid-state/learning-records/0002-interplanar-spacing-definition' },
            { text: '0003: 塊狀晶體生長與偏析效應', link: '/solid-state/learning-records/0003-bulk-crystal-growth' }
          ]
        },
        {
          text: '核心公式速查表 (Reference Cheatsheets)',
          collapsed: false,
          items: [
            { text: '001: 密勒指數快速速查表', link: '/solid-state/reference/001-miller-indices-cheatsheet' },
            { text: '002: 鑽石與閃鋅礦結構幾何速查表', link: '/solid-state/reference/002-diamond-lattice-cheatsheet' },
            { text: '003: 塊狀晶體生長與晶圓製程速查表', link: '/solid-state/reference/003-bulk-crystal-growth-cheatsheet' }
          ]
        },
        {
          text: '教材題庫 (Textbook Problems)',
          collapsed: false,
          items: [
            { text: 'Chapter 1 Problems & Self Quiz（25 題）', link: '/solid-state/practice/0001-textbook-problems' },
            { text: 'Chapter 2 Problems & Self Quiz（19 題）', link: '/solid-state/practice/0003-chapter2-problems' },
            { text: 'Chapter 3 Problems & Self Quiz（34 題）', link: '/solid-state/practice/0004-chapter3-problems' },
            { text: 'Chapter 4 Examples, Problems & Self Quiz（36 題）', link: '/solid-state/practice/0005-chapter4-problems' },
            { text: 'Chapter 5 Examples, Problems & Self Quiz（62 題）', link: '/solid-state/practice/0006-chapter5-problems' },
            { text: 'Chapter 6 Examples, Problems & Self Quiz（47 題）', link: '/solid-state/practice/0007-chapter6-problems' },
            { text: 'Chapter 7 Examples, Problems & Self Quiz（35 題）', link: '/solid-state/practice/0008-chapter7-problems' },
            { text: 'Chapter 8 Examples, Problems & Self Quiz（26 題）', link: '/solid-state/practice/0009-chapter8-problems' },
            { text: '第 1–3 章考前概念總檢核', link: '/solid-state/practice/0002-chapter1-3-exam-review' }
          ]
        }
      ],
      '/electronics/': [
        {
          text: 'Chapter 1: 訊號與放大器基礎 (Signals & Amplifiers)',
          collapsed: false,
          items: [
            { text: '0002: 訊號 (Signals)', link: '/electronics/chapter1/0002-signals' },
            { text: '0003: 訊號的頻譜 (Frequency Spectrum of Signals)', link: '/electronics/chapter1/0003-frequency-spectrum-of-signals' },
            { text: '0004: 類比與數位訊號 (Analog and Digital Signals)', link: '/electronics/chapter1/0004-analog-and-digital-signals' },
            { text: '0005: 放大器 (Amplifiers)', link: '/electronics/chapter1/0005-amplifiers' },
            { text: '0006: 放大器的電路模型 (Circuit Models for Amplifiers)', link: '/electronics/chapter1/0006-circuit-models-for-amplifiers' },
            { text: '0007: 放大器的頻率響應 (Frequency Response of Amplifiers)', link: '/electronics/chapter1/0007-frequency-response-of-amplifiers' }
          ]
        },
        {
          text: 'Chapter 2: 運算放大器 (Operational Amplifiers)',
          collapsed: false,
          items: [
            { text: '0001: 理想運算放大器', link: '/electronics/chapter2/0001-ideal-op-amp' },
            { text: '0002: 反相組態', link: '/electronics/chapter2/0002-inverting-configuration' },
            { text: '0003: 非反相組態', link: '/electronics/chapter2/0003-noninverting-configuration' },
            { text: '0004: 差動放大器', link: '/electronics/chapter2/0004-difference-amplifiers' },
            { text: '0005: 積分器與微分器', link: '/electronics/chapter2/0005-integrators-and-differentiators' },
            { text: '0006: 直流非理想效應', link: '/electronics/chapter2/0006-dc-imperfections' },
            { text: '0007: 有限開迴路增益與頻寬', link: '/electronics/chapter2/0007-finite-gain-and-bandwidth' },
            { text: '0008: 大訊號操作限制', link: '/electronics/chapter2/0008-large-signal-operation' }
          ]
        },
        {
          text: '觀念筆記與電路推導 (Learning Records)',
          collapsed: false,
          items: [
            { text: '0001: 訊號模型與四大放大器等效電路核心思維', link: '/electronics/learning-records/0001-signals-and-amplifiers-foundations' }
          ]
        },
        {
          text: '核心公式速查表 (Reference Cheatsheets)',
          collapsed: false,
          items: [
            { text: '001: 放大器模型、增益計算與頻率響應速查手冊', link: '/electronics/reference/001-amplifier-models-and-frequency-response' }
          ]
        },
        {
          text: '互動式題庫練習系統 (Interactive Practice Workbooks)',
          collapsed: false,
          items: [
            { text: 'Chapter 1 統一題庫（112 題）', link: '/electronics/practice/0001-chapter1-workbook' },
            { text: 'Chapter 2 統一題庫（162 題）', link: '/electronics/practice/0002-chapter2-workbook' },
            { text: 'Chapter 3 半導體題庫（47 題）', link: '/electronics/practice/0004-chapter3-workbook' },
            { text: 'Chapter 4 二極體題庫（137 題）', link: '/electronics/practice/0005-chapter4-workbook' },
            { text: 'Chapter 5 MOSFET 題庫（56 題）', link: '/electronics/practice/0006-chapter5-workbook' },
            { text: 'Chapter 6 BJT 題庫（56 題）', link: '/electronics/practice/0007-chapter6-workbook' },
            { text: 'Chapter 7 電晶體放大器題庫（56 題）', link: '/electronics/practice/0008-chapter7-workbook' },
            { text: 'Chapter 8 積體電路放大器建構單元題庫（119 題）', link: '/electronics/practice/0009-chapter8-workbook' },
            { text: 'Chapter 9 差動與多級放大器題庫（140 題）', link: '/electronics/practice/0010-chapter9-workbook' },
            { text: 'Chapter 10 頻率響應題庫（133 題）', link: '/electronics/practice/0011-chapter10-workbook' },
            { text: 'Chapter 11 回授題庫（130 題）', link: '/electronics/practice/0012-chapter11-workbook' },
            { text: 'Chapter 12 輸出級與功率放大器題庫（72 題）', link: '/electronics/practice/0013-chapter12-workbook' },
            { text: 'Chapter 13 運算放大器電路題庫（91 題）', link: '/electronics/practice/0014-chapter13-workbook' },
            { text: 'Chapter 14 濾波器題庫（96 題）', link: '/electronics/practice/0015-chapter14-workbook' },
            { text: 'Chapter 15 振盪器題庫（64 題）', link: '/electronics/practice/0016-chapter15-workbook' },
            { text: 'Chapter 16 CMOS 數位邏輯電路題庫（42 題）', link: '/electronics/practice/0017-chapter16-workbook' },
            { text: 'Chapter 17 數位設計：功率、速度與面積題庫（56 題）', link: '/electronics/practice/0018-chapter17-workbook' },
            { text: 'Chapter 1/2: 教材題卡完整盤點', link: '/electronics/practice/0003-textbook-missing' }
          ]
        }
      ],
      '/circuits/': [
        {
          text: 'Chapter 2: 基本定律 (Basic Laws)',
          collapsed: false,
          items: [
            { text: '0001: 星形 (Y) 與等效三角形 (Δ) 網路互換原理與推導', link: '/circuits/chapter2/0001-wye-delta-transformation' }
          ]
        },
        {
          text: 'Chapter 3: 分析方法 (Methods of Analysis)',
          collapsed: false,
          items: [
            { text: '0001: 超節點分析法 (Supernode Analysis) 的原理與實戰破解', link: '/circuits/chapter3/0001-supernode-analysis' },
            { text: '0002: 網孔分析法 (Mesh Analysis) 與超網孔的原理與實戰破解', link: '/circuits/chapter3/0002-mesh-analysis' },
            { text: '0003: 觀察法分析 (Nodal and Mesh Analysis by Inspection) 的原理與實戰破解', link: '/circuits/chapter3/0003-inspection-analysis' }
          ]
        },
        {
          text: '觀念筆記與定理推導 (Learning Records)',
          collapsed: false,
          items: [
            { text: '0001: 星形與三角形網路等效互換原理與幾何對偶', link: '/circuits/learning-records/0001-wye-delta-transformation-principle' },
            { text: '0002: 開路測試在三端網路等效推導中的數學與物理合法性', link: '/circuits/learning-records/0002-open-circuit-terminal-equivalence-validity' },
            { text: '0003: 超節點分析法的物理包絡原理與拘束方程式架構', link: '/circuits/learning-records/0003-supernode-nodal-analysis-principle' },
            { text: '0004: 網孔電流法的平面拓撲本質與超網孔迴路獨立性推導', link: '/circuits/learning-records/0004-mesh-supermesh-principle' }
          ]
        },
        {
          text: '核心公式速查表 (Reference Cheatsheets)',
          collapsed: false,
          items: [
            { text: '001: 星形 (Y) 與三角形 (Δ) 網路等效互換速查手冊', link: '/circuits/reference/001-wye-delta-reference' },
            { text: '002: 超節點分析法 (Supernode Analysis) 核心速查手冊', link: '/circuits/reference/002-supernode-reference' },
            { text: '003: 網孔分析法 (Mesh Analysis) 與超網孔核心速查手冊', link: '/circuits/reference/003-mesh-reference' },
            { text: '004: 觀察法分析 (Inspection Analysis) 核心速查手冊', link: '/circuits/reference/004-inspection-reference' }
          ]
        },
        {
          text: '互動式題庫練習系統 (Interactive Practice Workbooks)',
          collapsed: false,
          items: [
            { text: 'Chapter 1: 互動式範例與練習題庫（59 題）', link: '/circuits/practice/0001-chapter1-examples' },
            { text: 'Chapter 2: 互動式範例與練習題庫（117 題）', link: '/circuits/practice/0002-chapter2-examples' },
            { text: 'Chapter 3: 互動式範例與練習題庫（119 題）', link: '/circuits/practice/0003-chapter3-examples' },
            { text: 'Chapter 4: 互動式範例與練習題庫（134 題，電路定理）', link: '/circuits/practice/0004-chapter4-examples' },
            { text: 'Chapter 5: 完整題庫（119 題，運算放大器）', link: '/circuits/practice/0005-chapter5-examples' },
            { text: 'Chapter 6: 完整題庫（108 題，電容與電感）', link: '/circuits/practice/0006-chapter6-examples' },
            { text: 'Chapter 7: 互動式題庫（123 題，一階電路）', link: '/circuits/practice/0007-chapter7-examples' },
            { text: 'Chapter 8: 互動式題庫（111 題，二階電路）', link: '/circuits/practice/0008-chapter8-examples' }
          ]
        }
      ],
      '/engineering-math/': [
        {
          text: 'Chapter 1: 一階常微分方程式 (First-Order ODEs)',
          collapsed: false,
          items: [
            { text: '0001: 一階常微分方程基本概念與分類', link: '/engineering-math/chapter1/0001-ode-fundamentals' },
            { text: '0002: 解的本質、初值問題與存在唯一性', link: '/engineering-math/chapter1/0002-types-of-solutions' },
            { text: '0003: 可分離變數方程式 (Separable ODEs)', link: '/engineering-math/chapter1/0003-separable-equations' },
            { text: '0004: 一階線性常微分方程式 (Linear ODEs)', link: '/engineering-math/chapter1/0004-first-order-linear-odes' },
            { text: '0005: 正合微分方程式與位勢函數 (Exact ODEs)', link: '/engineering-math/chapter1/0005-exact-differential-equations' },
            { text: '0006: 積分因子法（非正合轉正合方程式）', link: '/engineering-math/chapter1/0006-integrating-factor-methods' },
            { text: '0007: 特殊非線性 ODE（齊次、白努利與黎卡提）', link: '/engineering-math/chapter1/0007-nonlinear-odes-bernoulli-riccati' },
            { text: '0008: 工程應用：RL 與 RC 電路暫態分析', link: '/engineering-math/chapter1/0008-engineering-applications-circuits' },
            { text: '觀念推導: 積分因子法學習基線與幾何架構', link: '/engineering-math/chapter2/0001-integrating-factors' },
            { text: '核心速查: 一階 ODE 積分因子與正合法速查卡', link: '/engineering-math/chapter3/001-integrating-factors-cheatsheet' },
            { text: '實戰題庫: Chapter 1 互動式範例與精選題庫 (56 題)', link: '/engineering-math/practice/0001-chapter1-examples' },
            { text: '教材補齊: Chapter 1–2（35 題）', link: '/engineering-math/practice/0003-textbook-examples' }
          ]
        },
        {
          text: 'Chapter 2: 二階與高階常微分方程式 (Second-Order & Higher ODEs)',
          collapsed: false,
          items: [
            { text: '0001: 二階線性 ODE 基本概念、存在唯一性與疊加原理', link: '/engineering-math/second-order/0001-second-order-ode-concepts' },
            { text: '0002: 線性獨立、朗斯基行列式與齊次通解結構', link: '/engineering-math/second-order/0002-linear-independence-wronskian' },
            { text: '0003: 二階常係數齊次線性 ODE 與特徵方程式', link: '/engineering-math/second-order/0003-homogeneous-constant-coefficients' },
            { text: '0004: 高階常係數齊次線性 ODE (特徵根四大分類)', link: '/engineering-math/second-order/0004-higher-order-linear-odes' },
            { text: '0005: 待定係數法與共振修正規則 (Method of Undetermined Coefficients)', link: '/engineering-math/second-order/0005-undetermined-coefficients' },
            { text: '0006: 微分運算子法與逆運算子快速求特解 (Differential Operator Method)', link: '/engineering-math/second-order/0006-differential-operators' },
            { text: '0007: 參數變異法 (Variation of Parameters)', link: '/engineering-math/second-order/0007-variation-of-parameters' },
            { text: '0008: 柯西－尤拉方程式 (Euler-Cauchy Equations)', link: '/engineering-math/second-order/0008-euler-cauchy-equations' },
            { text: '0009: 降階法求第二個線性獨立解 (Reduction of Order)', link: '/engineering-math/second-order/0009-reduction-of-order' },
            { text: '實戰題庫: Chapter 2 互動式範例與精選題庫 (15 題)', link: '/engineering-math/practice/0002-chapter2-examples' },
            { text: '教材補齊: Chapter 1–2（35 題）', link: '/engineering-math/practice/0003-textbook-examples' }
          ]
        },
        {
          text: 'Chapter 3: 拉普拉斯轉換 (Laplace Transform)',
          collapsed: false,
          items: [
            { text: '0004: 拉普拉斯轉換教材範例題庫（18 題）', link: '/engineering-math/practice/0004-chapter3-examples' }
          ]
        },
        {
          text: 'Chapter 4: 級數解 (Series Solutions)',
          collapsed: false,
          items: [
            { text: '0005: 級數解教材範例題庫（22 題）', link: '/engineering-math/practice/0005-chapter4-examples' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hekprowork/learningPages' }
    ],
    footer: {
      message: '多科目學習知識庫 (Multi-Subject Learning Hub)',
      copyright: 'Copyright © 2026'
    }
  }
})
