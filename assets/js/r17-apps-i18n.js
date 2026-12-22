/* R17-W5 · EN/ZH strings for the "Selected application scenarios" block (#app-extras, after Fig. 15).
   Module-local dictionary so app.js I18N stays untouched. Elements carry data-r17 (text),
   data-r17-alt (img alt) and data-r17-aria (aria-label). app.js fires `mm:langchange`
   ({ detail: { lang } }) after applyLanguage(); we also sync once on load from <html lang>. */
(function () {
  'use strict';
  var STR = {
    en: {
      kicker: 'Additional examples · Beyond Fig. 15',
      title: 'Selected application scenarios',
      note: '3 web examples, not counted in Fig. 15 or Table D.1',
      source: 'Source ↗',

      dynaTag: 'Hospitality',
      dynaTitle: 'Dyna-2.1 · Hotel laundry',
      dynaDesc: 'Washer to dryer, buttons and dials, then folding and shelving towels; an uncut one-hour run.',
      dynaMeta: 'Wheeled dual-arm · Demo · 2026',
      dynaAlt: 'Dyna-2.1 wheeled dual-arm robot loading a front-load washer in a hotel laundry room',
      dynaAria: 'Source: Dyna Robotics, Dyna-2.1 (opens in a new tab)',

      youiTag: 'Inspection',
      youiTitle: 'EVOLVES-Sigma · Substation',
      youiDesc: 'Inspects switchgear, presses buttons and switches handles in a 220 kV substation.',
      youiMeta: 'Omni-wheel · Trial run · 2025',
      youiAlt: 'Youibot EVOLVES-Sigma dual-arm robot on an omnidirectional wheeled base in a substation switchgear room',
      youiAria: 'Source: Securities Times report on Youibot EVOLVES-Sigma (opens in a new tab)',

      reflexTag: 'Industrial logistics',
      reflexTitle: 'Reflex · Warehouse picking',
      reflexDesc: 'Picks items from racking at a GXO fulfillment center and places them into AMR totes.',
      reflexMeta: 'Wheeled humanoid · Field trial · 2024',
      reflexAlt: 'Reflex wheeled robot with a two-armed humanoid torso picking an item from racking beside an AMR tote at a GXO fulfillment center',
      reflexAria: 'Source: GXO press release on Reflex Robotics (opens in a new tab)'
    },
    zh: {
      kicker: '拓展案例 · 论文图 15 之外',
      title: '部分应用场景示例',
      note: '3 个网页补充示例，不计入图 15 与附录表 D.1',
      source: '来源 ↗',

      dynaTag: '酒店服务',
      dynaTitle: 'Dyna-2.1 · 酒店洗衣房',
      dynaDesc: '机器人把毛巾装进洗衣机，洗好后转入烘干机，按下按钮、转动旋钮，最后把毛巾叠好放上架。这段一小时的演示从头到尾没有剪辑。',
      dynaMeta: '轮式双臂 · 研究演示 · 2026',
      dynaAlt: 'Dyna-2.1 轮式双臂机器人在酒店洗衣房向滚筒洗衣机装取衣物',
      dynaAria: '来源：Dyna Robotics，Dyna-2.1（在新标签页打开）',

      youiTag: '电力巡检',
      youiTitle: '钧仪 EVOLVES-Sigma · 变电站',
      youiDesc: '在广州供电局一座 220 千伏变电站高压室内，完成开关柜巡检、按钮操作与手柄切换。',
      youiMeta: '全向轮双臂 · 试运行 · 2025',
      youiAlt: '优艾智合钧仪 EVOLVES-Sigma 全向轮式双臂机器人位于变电站开关柜室内',
      youiAria: '来源：证券时报关于优艾智合钧仪的报道（在新标签页打开）',

      reflexTag: '工业物流',
      reflexTitle: 'Reflex · 仓储拣选',
      reflexDesc: '在 GXO 物流中心，机器人沿货架拣货，把商品放进自主移动机器人（AMR）的料箱，准备出库。',
      reflexMeta: '轮式人形 · 现场试验 · 2024',
      reflexAlt: 'Reflex 轮式双臂人形机器人在 GXO 物流中心从货架拣取商品，旁边是 AMR 料箱',
      reflexAria: '来源：GXO 关于 Reflex Robotics 合作的新闻稿（在新标签页打开）'
    }
  };

  function apply(lang) {
    var root = document.getElementById('app-extras');
    if (!root) return;
    var d = STR[lang === 'zh' ? 'zh' : 'en'];
    root.querySelectorAll('[data-r17]').forEach(function (el) {
      var v = d[el.getAttribute('data-r17')];
      if (v != null) el.textContent = v;
    });
    root.querySelectorAll('[data-r17-alt]').forEach(function (el) {
      var v = d[el.getAttribute('data-r17-alt')];
      if (v != null) el.setAttribute('alt', v);
    });
    root.querySelectorAll('[data-r17-aria]').forEach(function (el) {
      var v = d[el.getAttribute('data-r17-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
  }

  function currentLang() {
    return /^zh/i.test(document.documentElement.lang || '') ? 'zh' : 'en';
  }

  window.addEventListener('mm:langchange', function (e) {
    apply(e && e.detail && e.detail.lang ? e.detail.lang : currentLang());
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(currentLang()); });
  } else {
    apply(currentLang());
  }
})();
