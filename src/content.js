// 普通脚本支持 file:// 直接打开。仅公开一个数据对象，供页面及后续静态生成共用。
window.LELEAP_CONTENT = (() => {
  'use strict';

  // 文案顺序始终为英文、香港繁体、简体。联系方式留空时显示占位文字。
  const t = (en, hk, cn) => ({ en, 'zh-HK': hk, 'zh-CN': cn });

  const company = {
    brand: 'LELEAP',
    name: t('[Registered name to be confirmed]', '樂樂成有限公司', '乐乐成有限公司'),
    location: t('Hong Kong', '香港', '香港'),
    slogan: t('A Leap Towards\nBetter Living.', '向美好生活，\n邁進一步。', '向美好生活，\n迈进一步。'),
    logo: t('src/assets/leleap-hk.svg', 'src/assets/leleap-hk.svg', 'src/assets/leleap-cn.svg'),
    contacts: [
      { type: 'email', label: t('Email', '電郵', '邮箱'), value: '' },
      { type: 'tel', label: t('Phone', '電話', '电话'), value: '' },
      { type: 'whatsapp', label: 'WhatsApp', value: '' },
      { type: 'text', label: t('Address', '地址', '地址'), value: '' }
    ]
  };

  const navigation = {
    home: t('Home', '首頁', '首页'),
    services: t('Services', '業務服務', '业务服务'),
    industries: t('Product Categories', '產品類別', '产品品类'),
    partnerships: t('Partnerships', '商務合作', '商务合作'),
    about: t('About Us', '關於我們', '关于我们'),
    contact: t('Contact Us', '聯絡我們', '联系我们')
  };

  const labels = {
    skip: t('Skip to main content', '跳至主要內容', '跳到正文'),
    primary: t('Main navigation', '主要導覽', '主导航'),
    menu: t('Menu', '選單', '菜单'),
    close: t('Close', '關閉', '关闭'),
    language: t('Language', '語言', '语言'),
    rights: t('All rights reserved.', '版權所有。', '版权所有。'),
    footer: t('Footer navigation', '頁尾導覽', '页脚导航'),
    placeholder: t('Image placeholder', '圖片佔位', '图片占位'),
    about: t('About LELEAP', '關於 LELEAP', '关于 LELEAP'),
    moreAbout: t('Our Story & Values', '故事與理念', '故事与理念'),
    services: t('Our Services', '業務服務', '业务服务'),
    serviceIntro: t('Trade Solutions for a Connected World.', '連繫全球市場的貿易方案。', '连接全球市场的贸易方案。'),
    scope: t('Scope of services', '服務範圍', '服务范围'),
    scenario: t('When to get in touch', '適用情況', '适用场景'),
    industries: navigation.industries,
    focusIntro: t('Products for a Better Everyday.', '讓日常生活更美好的產品。', '让日常生活更美好的产品。'),
    seeServices: t('Explore Our Services', '了解我們的業務', '了解我们的业务'),
    seeFocus: t('Explore Product Categories', '瀏覽產品類別', '浏览产品品类'),
    seePartners: t('Ways to Work Together', '了解合作方式', '了解合作方式'),
    process: t('How We Work Together', '合作流程', '合作流程'),
    partnerships: t('Let’s Grow Together.', '攜手成長。', '携手成长。'),
    faq: t('Frequently Asked Questions', '常見問題', '常见问题'),
    contact: t('Let’s Start a Conversation.', '與我們聯絡。', '与我们联系。'),
    pending: t('[To be confirmed]', '[待填寫]', '[待填写]')
  };

  const home = {
    eyebrow: t('Hong Kong · International Trade', '香港 · 國際貿易', '香港 · 国际贸易'),
    services: t('Global Sourcing, Product Development & Brand Distribution', '全球採購、產品開發與品牌分銷', '全球采购、产品开发与品牌分销'),
    intro: t('Based in Hong Kong, LELEAP connects international buyers with manufacturers and helps brands reach new markets.',
      '樂樂成立足香港，協助海外買家物色製造商，並與品牌夥伴開拓新市場。',
      '乐乐成立足香港，帮助国际买家寻找制造商，协助品牌开拓新市场。'),
    partner: t('Partner With Us', '與我們合作', '与我们合作'),
    image: {
      src: '', ratio: '4:3',
      title: t('Modern Living', '現代生活', '现代生活'),
      alt: t('Innovative consumer products, smart devices and home essentials in a contemporary living space.',
        '在現代家居空間中展示創新消費品、智能裝置及優質家居用品。',
        '在现代家居空间中展示创新消费品、智能设备及品质家居用品。')
    }
  };

  const about = [
    {
      id: 'company', name: t('Company Profile', '公司簡介', '公司介绍'),
      related: { path: 'services', label: labels.seeServices },
      title: t('From Hong Kong to Global Markets.', '立足香港，走向世界。', '立足香港，走向世界。'),
      paragraphs: [
        t('LELEAP is a Hong Kong-based international trading company focused on innovative consumer products, smart living and global sourcing.',
          '樂樂成有限公司是一家立足香港的國際貿易公司，專注於創新消費品、智能生活及環球採購。',
          '乐乐成有限公司是一家立足香港的国际贸易公司，专注于创新消费品、智能生活及全球采购。'),
        t('We aim to connect manufacturers, brands and international buyers by simplifying the way products are sourced, developed and distributed.',
          '我們希望簡化產品採購、開發及分銷流程，促進製造商、品牌與海外買家之間的合作。',
          '我们希望简化产品采购、开发和分销流程，促进制造商、品牌与国际买家之间的合作。'),
        t('Our goal is to build lasting partnerships through transparency, quality and shared growth.',
          '我們重視坦誠溝通與產品質素，期望與合作夥伴建立長久關係，共同成長。',
          '我们重视透明沟通和产品品质，希望与合作伙伴建立长久关系，共同成长。')
      ],
      image: {
        src: '', ratio: '16:9',
        alt: t('Victoria Harbour and Hong Kong’s skyline, with modern office towers along the waterfront.',
          '香港維多利亞港、沿岸商廈與城市天際線，展現香港的國際商業環境。',
          '香港维多利亚港、沿岸商业建筑与城市天际线，展现香港的国际商业环境。')
      }
    },
    {
      id: 'story', name: t('Brand Story', '品牌故事', '品牌故事'),
      related: { path: 'industries', label: labels.seeFocus },
      title: t('The Meaning Behind LELEAP.', 'LELEAP 的名字由來。', 'LELEAP 的名字由来。'),
      items: [
        ['LE', t('“LE” reflects the joy of everyday life and a positive outlook.', '「樂」代表快樂、美好生活與積極的態度。', '“乐”代表快乐、美好生活与积极的态度。')],
        ['LEAP', t('“LEAP” means taking a step forward, crossing boundaries and making progress.', '象徵飛躍、突破界限與持續進步。', '象征飞跃、突破界限与持续进步。')]
      ],
      paragraphs: [
        t('Through international trade and collaboration, we want to bring thoughtful, innovative products to people in different markets and make everyday life a little better.',
          '我們希望透過國際貿易與商業合作，讓各地消費者接觸到優質創新產品，為美好生活帶來更多可能。',
          '我们希望通过国际贸易与商业合作，让各地消费者接触到优质创新产品，为美好生活带来更多可能。'),
        t(company.slogan.en.replace('\n', ' '), company.slogan['zh-HK'].replace('\n', ''), company.slogan['zh-CN'].replace('\n', ''))
      ],
      image: {
        src: '', ratio: '16:9',
        alt: t('People using innovative products in a modern home as part of their daily routines.', '在現代家居生活中，人們使用創新產品的日常片段。', '在现代家居生活中，人们使用创新产品的日常场景。')
      }
    },
    {
      id: 'vision', name: t('Vision & Mission', '願景與使命', '愿景与使命'),
      related: { path: 'about/values', label: t('Discover Our Values', '了解核心價值觀', '了解核心价值观') },
      items: [
        [t('Vision', '願景', '愿景'), t('To become a trusted bridge between innovative products and global markets.', '成為連繫創新產品與全球市場、值得信賴的橋樑。', '成为连接创新产品与全球市场、值得信赖的桥梁。')],
        [t('Mission', '使命', '使命'), t('To connect businesses with thoughtfully selected products and collaborative trade solutions that improve everyday life.', '與企業攜手挑選合適產品，制定貿易方案，改善日常生活。', '与企业携手挑选合适的产品，制定贸易方案，改善日常生活。')]
      ],
      image: {
        src: '', ratio: '16:9',
        alt: t('International partners reviewing new products and shipping routes to global markets.', '國際商業夥伴一同研究創新產品及通往各地市場的物流路線。', '国际商业伙伴共同研究创新产品及通往各地市场的物流路线。')
      }
    },
    {
      id: 'values', name: t('Core Values', '核心價值觀', '核心价值观'),
      related: { path: 'about/why', label: t('Why LELEAP?', '為何選擇我們', '为什么选择我们') },
      items: [
        [t('Integrity', '誠信', '诚信'), t('We communicate openly about expectations and commitments.', '坦誠溝通，清楚交代雙方的期望與承諾。', '坦诚沟通，明确双方的期望和承诺。')],
        [t('Innovation', '創新', '创新'), t('We look for new ways to solve everyday problems.', '探索新方法，解決日常生活中的難題。', '探索新方法，解决日常生活中的难题。')],
        [t('Quality', '品質', '品质'), t('We consider how well a product works for the people who use it.', '從用家角度出發，重視產品的實用性與質素。', '从使用者的角度出发，重视产品的实用性与品质。')],
        [t('Collaboration', '合作', '合作'), t('We listen to buyers, brands and manufacturers to find common ground.', '聆聽買家、品牌與製造商的需要，尋找合作契機。', '倾听买家、品牌和制造商的需求，寻找合作机会。')],
        [t('Growth', '成長', '成长'), t('We learn from feedback and look for ways to grow with our partners.', '從意見中學習，與夥伴共同成長。', '从反馈中学习，与伙伴共同成长。')]
      ]
    },
    {
      id: 'why', name: t('Why LELEAP', '為何選擇我們', '为什么选择我们'),
      related: { path: 'partnerships', label: labels.seePartners },
      items: [
        [t('Based in Hong Kong', '立足香港', '立足香港'),
          t('From Hong Kong, we look at how a product fits its intended market, from local preferences to distribution options.',
            '我們立足香港，從各地消費習慣及分銷渠道出發，探討產品是否適合目標市場。',
            '我们立足香港，从各地消费习惯和分销渠道出发，探讨产品是否适合目标市场。')],
        [t('Products for Everyday Life', '關注日常所需', '关注日常所需'),
          t('We look for practical improvements to everyday tasks, from organising a small kitchen to caring for a pet.',
            '從小廚房的收納到照顧寵物，我們關注創新產品如何解決日常難題。',
            '从小厨房的收纳到照顾宠物，我们关注创新产品如何解决日常难题。')],
        [t('Flexible Ways to Work Together', '靈活的合作方式', '灵活的合作方式'),
          t('A conversation can start with a sourcing brief, a sample to refine or a brand looking for a new market.',
            '一份採購需求、一件有待改良的樣辦，或一個有意開拓新市場的品牌，都可以是合作的起點。',
            '一份采购需求、一件有待改进的样品，或一个希望拓展新市场的品牌，都可以是合作的起点。')],
        [t('Long-term Partnerships', '重視長遠合作', '重视长期合作'),
          t('We aim to agree on expectations early and use feedback from buyers and manufacturers to improve future projects.',
            '我們希望在合作初期釐清雙方期望，並參考買家與製造商的意見，改進日後的合作方式。',
            '我们希望在合作初期明确双方期望，并根据买家与制造商的反馈，持续改进合作方式。')]
      ]
    }
  ];

  const services = [
    {
      id: 'trading', type: 'trading', name: t('International Trading', '國際貿易', '国际贸易'),
      scenario: t('You have a product in mind and want to discuss cross-border transactions, import procedures or shipping.',
        '您已選定產品，想了解跨境交易、進出口手續或貨運安排。', '您已选定产品，想了解跨境交易、进出口手续或运输安排。'),
      action: t('Discuss International Trade', '洽談國際貿易', '洽谈国际贸易'),
      related: { path: 'services/sourcing', label: t('Still Looking for a Product?', '仍在物色產品？', '还在寻找产品？') },
      intro: t('Supporting international product trading, import and export coordination and cross-border business cooperation.', '支援國際商品貿易、進出口協調及跨境商務合作。', '支持国际商品贸易、进出口协调及跨境商务合作。'),
      scope: [
        t('Import & Export Coordination', '進出口協調', '进出口协调'),
        t('International Product Trading', '國際商品貿易', '国际商品贸易'),
        t('Cross-border Business Cooperation', '跨境商務合作', '跨境商务合作'),
        t('Shipping Coordination', '貨運協調', '运输协调')
      ],
      image: {
        src: '', ratio: '4:3',
        alt: t('A container port with cargo ships, freight containers and goods in transit across borders.', '國際貨櫃碼頭、貨輪裝卸及跨境貨運場景。', '国际贸易港口、集装箱装卸及跨境物流场景。')
      }
    },
    {
      id: 'sourcing', type: 'sourcing', name: t('Global Sourcing', '全球採購', '全球采购'),
      scenario: t('You need to find a product or supplier, compare quotes or review samples before deciding what to buy.',
        '您想物色產品或供應商，並在採購前比較報價或查看樣辦。', '您想寻找产品或供应商，并在采购前比较报价或查看样品。'),
      action: t('Discuss Sourcing Needs', '洽談採購需求', '洽谈采购需求'),
      related: { path: 'industries', label: labels.seeFocus },
      intro: t('Helping businesses explore suitable products, suppliers and international sourcing opportunities.', '協助企業物色合適的產品及供應商，探索海外採購機會。', '帮助企业寻找合适的产品及供应商，探索国际采购机会。'),
      scope: [
        t('Product Research', '產品研究', '产品调研'),
        t('Supplier Identification', '物色供應商', '供应商筛选'),
        t('Quotation Comparison', '報價比較', '报价对比'),
        t('Sample Coordination', '樣辦安排', '样品协调'),
        t('Product Specification Review', '核對產品規格', '产品规格核对')
      ],
      image: {
        src: '', ratio: '4:3',
        alt: t('Buyers comparing product samples and confirming specifications with a supplier.', '採購人員比較產品樣辦，與供應商核對規格。', '采购人员比较产品样品，与供应商确认规格。')
      }
    },
    {
      id: 'development', type: 'oem', name: t('Product Development', '產品開發', '产品开发'),
      scenario: t('You want to adapt an existing design, develop a private label product or customise packaging.',
        '您想改良現有設計、開發自有品牌產品，或訂製包裝。', '您希望改进现有设计、开发自有品牌产品，或定制包装。'),
      action: t('Enquire About OEM / ODM', '查詢 OEM / ODM 合作', '咨询 OEM / ODM 合作'),
      related: { path: 'industries', label: labels.seeFocus },
      intro: t('Exploring customized product development, private label and manufacturing partnerships.', '探討訂製產品開發、自有品牌及生產合作的可能。', '探索定制产品开发、自有品牌及生产合作的机会。'),
      scope: [
        t('OEM Cooperation', 'OEM 合作', 'OEM 合作'),
        t('ODM Cooperation', 'ODM 合作', 'ODM 合作'),
        t('Private Label', '自有品牌', '自有品牌'),
        t('Packaging Customization', '包裝訂製', '包装定制'),
        t('Product Improvement', '產品改良', '产品改进')
      ],
      image: {
        src: '', ratio: '4:3',
        alt: t('A design review with early samples, packaging concepts and production plans.', '產品設計與樣辦、包裝構思及生產方案討論場景。', '产品设计与样品、包装设计及生产方案讨论场景。')
      }
    },
    {
      id: 'distribution', type: 'brand', name: t('Brand Distribution', '品牌代理及分銷', '品牌代理及分销'),
      scenario: t('Your brand is exploring distribution channels in Hong Kong, across Asia or in other international markets.',
        '您的品牌正考慮在香港、亞洲其他地區或海外市場拓展分銷渠道。', '您的品牌正在探索香港、亚洲其他地区或海外市场的分销渠道。'),
      action: t('Discuss Distribution', '洽談品牌分銷', '洽谈品牌分销'),
      related: { path: 'partnerships?partner=brand', label: t('Explore Brand Partnerships', '了解品牌合作', '了解品牌合作') },
      intro: t('Exploring international brand partnerships, regional distribution and market development opportunities.', '探討國際品牌合作、地區分銷及市場拓展機會。', '探索国际品牌合作、区域分销及市场拓展机会。'),
      scope: [
        t('Brand Partnership', '品牌合作', '品牌合作'),
        t('Market Exploration', '市場探索', '市场探索'),
        t('Distribution Opportunities', '分銷機會', '分销机会'),
        t('Regional Cooperation', '地區合作', '区域合作'),
        t('Product Localization', '產品本地化', '产品本地化')
      ],
      image: {
        src: '', ratio: '4:3',
        alt: t('Branded products on display as business partners discuss expansion into new markets.', '品牌產品陳列及商業夥伴洽談海外市場拓展的場景。', '品牌产品陈列及商业伙伴洽谈海外市场拓展的场景。')
      }
    }
  ];

  // 每项商品方向仅代表关注领域。图片路径相对于 index.html，留空时显示 alt 占位说明。
  const industries = [
    {
      id: 'smart-living', name: t('Smart Living', '智能生活', '智能生活'),
      action: t('Discuss Smart Living Products', '洽談智能生活產品合作', '洽谈智能生活产品合作'),
      intro: t('We explore how smart technology can make everyday tasks simpler and devices easier to use.', '我們關注將智能科技融入日常生活的創新消費品，讓操作更簡單，生活更方便。', '我们关注将智能科技融入日常生活的创新消费品，让操作更简单，生活更便捷。'),
      products: [
        {
          name: t('Smart Home Accessories', '智能家居配件', '智能家居配件'),
          image: { src: '', ratio: '1:1', alt: t('Lighting controls in a living room', '客廳燈光控制裝置', '客厅灯光控制设备') }
        },
        {
          name: t('Consumer Electronics', '消費電子產品', '消费电子产品'),
          image: { src: '', ratio: '1:1', alt: t('Wireless earphones and charging case', '無線耳機與充電盒', '无线耳机与充电盒') }
        },
        {
          name: t('AI Device Accessories', 'AI 智能裝置配件', 'AI 智能设备配件'),
          image: { src: '', ratio: '1:1', alt: t('A desktop stand for an AI assistant', 'AI 助理的桌面支架', 'AI 助手的桌面支架') }
        },
        {
          name: t('Smart Office Products', '智能辦公產品', '智能办公产品'),
          image: { src: '', ratio: '1:1', alt: t('A smart meeting speaker on a desk', '辦公桌上的智能會議揚聲器', '办公桌上的智能会议音箱') }
        },
        {
          name: t('Intelligent Lifestyle Products', '智能生活用品', '智能生活用品'),
          image: { src: '', ratio: '1:1', alt: t('A bedside light with a wake-up timer', '具喚醒功能的床頭燈', '带唤醒功能的床头灯') }
        }
      ]
    },
    {
      id: 'home', name: t('Home & Lifestyle', '家居生活', '家居生活'),
      action: t('Discuss Home & Lifestyle Products', '洽談家居用品合作', '洽谈家居用品合作'),
      intro: t('We look for practical ways to make homes more comfortable, use space well and simplify daily routines.', '我們關注善用家居空間、方便日常起居及提升生活質素的實用產品。', '我们关注能提高空间利用率、简化家务并改善居家生活品质的实用产品。'),
      products: [
        {
          name: t('Home Organization', '家居收納', '家居收纳'),
          image: { src: '', ratio: '1:1', alt: t('Stackable boxes on a shelf', '層架上的可疊式收納盒', '置物架上的可叠放收纳盒') }
        },
        {
          name: t('Kitchen Accessories', '廚房用品', '厨房用品'),
          image: { src: '', ratio: '1:1', alt: t('Utensils beside a cutting board', '砧板旁的烹調用具', '砧板旁的烹饪工具') }
        },
        {
          name: t('Cleaning Tools', '清潔工具', '清洁工具'),
          image: { src: '', ratio: '1:1', alt: t('Brushes and cloths at the sink', '洗手盆旁的清潔刷與抹布', '水槽旁的清洁刷与抹布') }
        },
        {
          name: t('Everyday Essentials', '日常生活用品', '日常生活用品'),
          image: { src: '', ratio: '1:1', alt: t('Reusable containers in a pantry', '儲物櫃內的可重用容器', '储物柜内的可重复使用容器') }
        },
        {
          name: t('Independent Living Products', '獨立生活及長者用品', '独立生活及适老化用品'),
          image: { src: '', ratio: '1:1', alt: t('An easy-grip jar opener in use', '使用易握式開瓶器的情景', '使用易握式开罐器的场景') }
        }
      ]
    },
    {
      id: 'pet', name: t('Pet Care', '寵物生活', '宠物生活'),
      action: t('Discuss Pet Care Products', '洽談寵物用品合作', '洽谈宠物用品合作'),
      intro: t('We explore products that support pet wellbeing, simplify daily care and give people more ways to interact with their pets.', '我們關注寵物健康與日常護理，探索方便照顧寵物、增進人寵互動的用品。', '我们关注宠物健康和日常护理，探索方便照顾宠物、增进人宠互动的用品。'),
      products: [
        {
          name: t('Pet Accessories', '寵物用品', '宠物用品'),
          image: { src: '', ratio: '1:1', alt: t('A dog playing with a tug toy', '小狗與主人玩拉繩玩具', '小狗与主人玩拉绳玩具') }
        },
        {
          name: t('Pet Grooming', '寵物護理', '宠物护理'),
          image: { src: '', ratio: '1:1', alt: t('A grooming brush for cats', '貓用梳毛刷', '猫用梳毛刷') }
        },
        {
          name: t('Pet Feeding', '寵物餵飼', '宠物喂养'),
          image: { src: '', ratio: '1:1', alt: t('Food and water bowls on a mat', '餐墊上的食物碗與水碗', '餐垫上的食物碗与水碗') }
        },
        {
          name: t('Pet Travel', '寵物出行', '宠物出行'),
          image: { src: '', ratio: '1:1', alt: t('A travel carrier and portable bowl', '寵物外出袋與便攜水碗', '宠物出行包与便携水碗') }
        },
        {
          name: t('Smart Pet Products', '智能寵物用品', '智能宠物用品'),
          image: { src: '', ratio: '1:1', alt: t('An automatic feeder at home', '家中的自動餵食器', '家中的自动喂食器') }
        }
      ]
    },
    {
      id: 'travel', name: t('Travel & Outdoor', '旅行戶外', '旅行户外'),
      action: t('Discuss Travel & Outdoor Products', '洽談旅行戶外用品合作', '洽谈旅行户外用品合作'),
      intro: t('We focus on portable, practical products for travel, outdoor activities and everyday life on the move.', '我們關注輕便實用、適合旅行、戶外活動及日常外出的產品。', '我们关注便携实用、适合旅行、户外活动及日常出行的产品。'),
      products: [
        {
          name: t('Travel Accessories', '旅行配件', '旅行配件'),
          image: { src: '', ratio: '1:1', alt: t('Luggage tags and a passport holder', '行李牌與護照套', '行李牌与护照套') }
        },
        {
          name: t('Portable Lifestyle Products', '便攜生活用品', '便携生活用品'),
          image: { src: '', ratio: '1:1', alt: t('A folding cup beside a daypack', '背囊旁的摺疊杯', '背包旁的折叠杯') }
        },
        {
          name: t('Outdoor Essentials', '戶外用品', '户外用品'),
          image: { src: '', ratio: '1:1', alt: t('A camping lantern outside a tent', '帳篷外的露營燈', '帐篷外的露营灯') }
        },
        {
          name: t('Travel Organization', '旅行收納', '旅行收纳'),
          image: { src: '', ratio: '1:1', alt: t('Packing cubes inside a suitcase', '行李箱內的分類收納袋', '行李箱内的分类收纳袋') }
        },
        {
          name: t('Functional Accessories', '功能配件', '功能性配件'),
          image: { src: '', ratio: '1:1', alt: t('Waterproof pouches and clips', '防水袋與掛扣', '防水袋与挂扣') }
        }
      ]
    }
  ];

  const partnerships = [
    {
      type: 'sourcing', name: t('For Buyers', '採購商合作', '采购商合作'),
      shortcut: t('Buyers', '我是採購商', '我是采购商'),
      intro: t('Tell us what you need, whether you are looking for products, suppliers, custom designs or help with international sourcing.',
        '如需物色產品或供應商、訂製產品，或尋求國際採購支援，歡迎告訴我們您的需要。',
        '如需寻找商品或供应商、定制产品，或寻求国际采购支持，欢迎告诉我们您的需求。'),
      scope: [
        t('Product Sourcing', '產品採購', '产品采购'),
        t('Purchasing Enquiries', '採購查詢', '采购咨询'),
        t('Product Customization', '產品訂製', '产品定制'),
        t('Sample Enquiries', '樣辦查詢', '样品咨询')
      ],
      action: t('Submit a Sourcing Request', '提交採購需求', '提交采购需求'),
      image: {
        src: '', ratio: '16:9',
        alt: t('International buyers reviewing samples at a meeting.', '國際買家在商務會議上確認產品樣辦。', '国际买家在商务洽谈中确认产品样品。')
      }
    },
    {
      type: 'supplier', name: t('For Manufacturers & Suppliers', '製造商及供應商合作', '制造商及供应商合作'),
      shortcut: t('Suppliers', '我是供應商', '我是供应商'),
      intro: t('We welcome introductions from manufacturers, factories and suppliers with innovative, well-made products.',
        '歡迎製造商、工廠及供應商介紹優質創新產品，探討合作機會。',
        '欢迎制造商、工厂及供应商介绍优质创新产品，探讨合作机会。'),
      scope: [
        t('Product Introduction', '產品介紹', '产品介绍'),
        t('Supply Cooperation', '供應合作', '供应合作'),
        'OEM / ODM',
        t('Long-term Partnership', '長期合作', '长期合作')
      ],
      action: t('Introduce Your Products', '介紹您的產品', '介绍您的产品'),
      image: {
        src: '', ratio: '16:9',
        alt: t('A manufacturer presenting products on a modern factory floor.', '製造商在現代化廠房展示產品與生產流程。', '制造商在现代化工厂展示产品与生产流程。')
      }
    },
    {
      type: 'brand', name: t('For Brands', '品牌合作', '品牌合作'),
      shortcut: t('Brands', '我是品牌方', '我是品牌方'),
      intro: t('We invite brands interested in Hong Kong, Asia and other international markets to discuss potential partnerships.',
        '歡迎有意開拓香港、亞洲及其他國際市場的品牌與我們洽談合作。',
        '欢迎希望拓展香港、亚洲及其他国际市场的品牌与我们洽谈合作。'),
      scope: [
        t('Brand Distribution', '品牌分銷', '品牌分销'),
        t('Market Development', '市場拓展', '市场拓展'),
        t('Regional Partnership', '地區合作', '区域合作'),
        t('Product Localization', '產品本地化', '产品本地化')
      ],
      action: t('Discuss Brand Partnerships', '洽談品牌合作', '洽谈品牌合作'),
      image: {
        src: '', ratio: '16:9',
        alt: t('Brand partners discussing a retail display and promotion plans.', '品牌夥伴商討產品陳列與市場推廣計劃。', '品牌伙伴讨论产品陈列与市场推广计划。')
      }
    }
  ];

  const processSteps = [
    t('Get in Touch', '建立聯繫', '建立联系'),
    t('Understand Your Needs', '了解需求', '了解需求'),
    t('Explore Solutions', '探討方案', '探讨方案'),
    t('Discuss a Partnership', '洽談合作', '洽谈合作')
  ];

  const faq = [
    [t('How do I submit a sourcing request to LELEAP?', '如何向 LELEAP 提交採購需求？', '如何向 LELEAP 提交采购需求？'),
      t('Choose Product Sourcing on the contact form. Include the product, target market, specifications and estimated quantity, if known.',
        '請在聯絡表格選擇「產品採購」，列明產品、目標市場、所需規格及已知的預計數量。',
        '请在联系表单中选择“产品采购”，说明产品、目标市场、所需规格及已知的预计数量。')],
    [t('How can manufacturers introduce their products?', '製造商如何介紹產品？', '制造商如何介绍产品？'),
      t('Choose Supplier Cooperation and briefly describe your company, product range and the features that set your products apart.',
        '請選擇「供應商合作」，簡介貴公司、產品系列及產品特色。',
        '请选择“供应商合作”，简要介绍贵公司、产品系列及产品特色。')],
    [t('Can I enquire about OEM or ODM projects?', '可以查詢 OEM 或 ODM 合作嗎？', '可以咨询 OEM 或 ODM 合作吗？'),
      t('Yes. Choose OEM / ODM and describe the design, packaging or manufacturing needs you would like to discuss. Feasibility depends on the project.',
        '可以。請選擇「OEM / ODM」，說明設計、包裝或生產需要。可行性視乎個別項目而定。',
        '可以。请选择“OEM / ODM”，说明设计、包装或生产需求。可行性取决于具体项目。')],
    [t('How can we discuss brand representation or distribution?', '如何洽談品牌代理及分銷合作？', '如何洽谈品牌代理及分销合作？'),
      t('Choose Brand Partnership and introduce your brand, target regions and the kind of distribution arrangement you have in mind.',
        '請選擇「品牌合作」，介紹品牌、目標地區及期望的分銷方式。',
        '请选择“品牌合作”，介绍品牌、目标地区及期望的分销方式。')],
    [t('How can I contact LELEAP?', '如何聯絡 LELEAP？', '如何联系 LELEAP？'),
      t('The Contact Us page shows where our contact details will appear. Details are pending and the prototype form cannot send messages.',
        '聯絡資料將於「聯絡我們」頁面公佈。資料尚待確認，現階段的原型表格未能發送訊息。',
        '联系方式将在“联系我们”页面公布。资料尚待确认，当前的原型表单无法发送消息。')]
  ];

  const enquiryTypes = {
    trading: t('International Trade Enquiry', '國際貿易查詢', '国际贸易咨询'),
    sourcing: t('Product Sourcing', '產品採購', '产品采购'),
    purchasing: t('Request a Quote', '已有產品，索取報價', '已有产品，想询价'),
    supplier: t('Supplier Cooperation', '供應商合作', '供应商合作'),
    brand: t('Brand Partnership', '品牌合作', '品牌合作'),
    oem: 'OEM / ODM',
    general: t('General Enquiry', '一般查詢', '一般咨询')
  };

  const formText = {
    required: t('Required fields', '必填欄位', '必填项'),
    missing: t('Please complete this field.', '請填寫此欄。', '请填写此项。'),
    chooseType: t('Please choose an enquiry type.', '請選擇查詢類別。', '请选择咨询类型。'),
    invalidEmail: t('Please enter a valid email address.', '請輸入有效的電郵地址。', '请输入有效的邮箱地址。'),
    title: t('Business Enquiry', '商務查詢', '商务询盘'),
    fullName: t('Full Name', '姓名', '姓名'),
    company: t('Company Name', '公司名稱', '公司名称'),
    email: t('Business Email', '商務電郵', '商务邮箱'),
    country: t('Country / Region', '國家或地區', '国家或地区'),
    phone: t('Phone / WhatsApp', '電話或 WhatsApp', '电话或 WhatsApp'),
    type: t('Enquiry Type', '查詢類別', '咨询类型'),
    category: t('Product Category', '產品類別', '产品品类'),
    optional: t('Additional details (optional)', '補充資料（選填）', '补充信息（选填）'),
    clear: t('Clear draft', '清除草稿', '清空草稿'),
    confirmClear: t('Clear this enquiry and the contact details shared across your drafts?', '確定清除此查詢及各份草稿共用的聯絡資料？', '确定清空本次询盘和各份草稿共用的联系信息？'),
    other: t('Other', '其他', '其他'),
    select: t('Please select', '請選擇', '请选择'),
    quantity: t('Estimated Quantity', '預計採購數量', '预计采购数量'),
    market: t('Target Market', '目標市場', '目标市场'),
    products: t('Main Products', '主要產品介紹', '主要产品介绍'),
    brandName: t('Brand Name', '品牌名稱', '品牌名称'),
    preview: t('Prototype only. This form does not send messages.',
      '此表格只供預覽，填寫的內容不會發送。', '此表单仅供预览，填写的内容不会发送。'),
    message: t('Message', '詳細需求', '详细需求'),
    submit: t('Submit Enquiry', '提交商務查詢', '提交商务询盘'),
    notice: t('This is a website prototype. Email delivery is not connected. No message was sent.',
      '目前為網站原型，暫未連接電郵發送服務。', '当前为网站原型，暂未连接邮件发送服务。')
  };

  const enquiryHints = {
    trading: t('Tell us about the goods, origin, destination and trade or shipping arrangements you want to discuss.',
      '請說明貨品、起運地、目的地，以及希望洽談的貿易或貨運安排。',
      '请说明货物、起运地、目的地，以及希望洽谈的贸易或运输安排。'),
    sourcing: t('Describe the product, key specifications and any sample or delivery requirements.',
      '請簡介所需產品、主要規格，以及對樣辦或交貨期的要求。',
      '请介绍所需产品、主要规格，以及对样品或交期的要求。'),
    purchasing: t('Which product would you like a quote for? Include the model, quantity and destination if known.',
      '請列明需要報價的產品，如已知型號、數量和目的地，請一併提供。',
      '请说明需要报价的产品，如果知道型号、数量和目的地，也请一并提供。'),
    supplier: t('Introduce your company, what sets your products apart and how you would like to work together.',
      '請簡介貴公司、產品特色及期望的合作方式。', '请简要介绍贵公司、产品特色及期望的合作方式。'),
    brand: t('Introduce your brand and describe the representation or distribution arrangements you have in mind.',
      '請簡介您的品牌及期望的代理或分銷方式。', '请介绍您的品牌及期望的代理或分销方式。'),
    oem: t('Describe your design, packaging or production needs and the current stage of your project.',
      '請說明設計、包裝或生產需要，以及項目目前的進度。', '请说明设计、包装或生产需求，以及项目目前的进度。'),
    general: t('What would you like to discuss with LELEAP?', '您希望與 LELEAP 洽談甚麼？', '您希望与 LELEAP 洽谈什么？')
  };

  const privacy = {
    title: t('Privacy Notice', '私隱聲明', '隐私声明'),
    intro: t('This notice describes the website prototype only.',
      '本聲明只說明此網站原型的運作方式。', '本声明仅说明当前网站原型的运作方式。'),
    items: [
      [t('Enquiry drafts', '查詢草稿', '询盘草稿'),
        t('Use sample details to try the form. It checks entries in your browser and does not send messages. Contact details are shared across drafts in this tab. Each enquiry type and product category has its own draft.',
          '請用示例資料試填表格。表格只在瀏覽器內檢查資料，不會發送訊息。同一分頁內的草稿共用聯絡資料，查詢內容按查詢類別及產品類別分開保留。',
          '请用示例信息试填表单。表单只在浏览器内检查内容，不会发送消息。同一标签页内的草稿共用联系信息，询盘内容按咨询类型和产品品类分别保留。')],
      [t('Clearing your details', '清除資料', '清除信息'),
        t('Clear draft removes the current enquiry and shared contact details. Reloading this page or closing the tab clears all drafts held by the website.',
          '「清除草稿」會清除此查詢及共用的聯絡資料。重新載入網頁或關閉分頁，即可清除網站暫存的所有草稿。',
          '“清空草稿”会清除当前询盘和共用的联系信息。刷新网页或关闭标签页，即可清除网站暂存的全部草稿。')],
      [t('Language preference', '語言偏好', '语言偏好'),
        t('If your browser allows local storage, this website saves your language preference on this device.',
          '如瀏覽器允許本機儲存，網站會在此裝置記住您選用的語言。',
          '如果浏览器允许本地存储，网站会在此设备上记住您选择的语言。')]
    ],
    back: t('Go to enquiry form', '前往查詢表格', '前往询盘表单')
  };

  return {
    company, navigation, labels, home, about, services, industries, partnerships,
    processSteps, faq, enquiryTypes, formText, enquiryHints, privacy
  };
})();
