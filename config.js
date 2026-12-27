/**
 * Centralized Site Configuration — Brand, Pricing, Fulfillment & Analytics
 *
 * SINGLE SOURCE OF TRUTH:
 * 1. Brand name: PIETRA has been retired. Replace `brand.name`, `brand.shortPrefix`,
 *    and `brand.shortUrl` here in ONE place once the final brand name is locked.
 * 2. Pricing: Adjust sample / swatch / regional pricing in ONE place.
 * 3. Analytics: Swap `analytics.provider` when GA4 / Plausible / Umami is chosen.
 */
(function () {
  const SITE_CONFIG = {
    brand: {
      name: "INLAYIST",
      shortPrefix: "IN",
      shortUrl: "inlayist.com",
      logoUrl: "./assets/brand-logo.png?v=64",
      pageTitleEn: "Bespoke Marble Inlay Studio",
      pageTitleZh: "定制天然大理石拼花设计工坊",
      taglineEn: "Design bespoke marble inlay. Export textures. Make it real.",
      taglineZh: "定制天然大理石拼花 · 导出渲染贴图 · 实体小样直达",
      emailPlaceholder: "studio@architect.com",
    },

    forms: {
      endpoint: "https://forms.inlayist.com/lead",
      fallbackEndpoint: "https://inlayist-forms.cyhuangdesign.workers.dev/lead",
      siteKey: "0x4AAAAAAHEJy5YadTwHV3w5", // Public Turnstile site key.
    },

    pricing: {
      sampleUsd: 129,
      sampleMiddleEastUsd: 149,
      swatchesUsd: 59,
      quoteLabelEn: "Free",
      quoteLabelZh: "免费",
    },

    fulfillment: {
      // TODO: Huang to supply a real finished 30x30cm marble sample photo (NO factory/workshop photos).
      samplePhotoUrl: "",
      sampleSizeEn: "30×30cm custom inlaid marble · 15mm thick",
      sampleSizeZh: "30×30cm 定制拼花真石样板 · 15mm 厚",
      swatchSpecEn: "All 24 natural marbles · 5×5cm hand-honed slices",
      swatchSpecZh: "24 种天然大理石 5×5cm 手工哑光切片盒",
      dispatchEn: "Ships within 7 days · 7–14 days delivery",
      dispatchZh: "下单后 7 天内发货 · 寄送 7–14 天",
      ddpEn: "DDP Door-to-Door (US, EU, UK & Middle East — duties & taxes included)",
      ddpZh: "DDP 到门（美 / 欧 / 英 / 中东关税已含）",
      damageEn: "Free replacement if damaged in transit",
      damageZh: "运输破损免费补发",
      paymentEn: "PayPal payment link emailed after submission (no charge now)",
      paymentZh: "提交后邮件发送 PayPal 支付链接（当前不扣款）",
      creditEn: "100% credited toward your first project order",
      creditZh: "小样 / 色卡费用可全额抵扣首个项目单",
      projectFlowEn: "Quote within 24h · 50% deposit for shop CAD → dry-lay video approval → 50% balance",
      projectFlowZh: "24 小时内报价 · 50% 定金深化 CAD → 预排版视频验收 → 50% 尾款发货",
    },

    analytics: {
      // Options: 'console' | 'ga4' | 'plausible' | 'umami'
      provider: "console",
      debug: true,
    },
  };

  window.__analyticsQueue = window.__analyticsQueue || [];

  function trackEvent(eventName, payload = {}) {
    const entry = {
      event: eventName,
      ts: new Date().toISOString(),
      ...payload,
    };
    window.__analyticsQueue.push(entry);

    if (SITE_CONFIG.analytics.debug || SITE_CONFIG.analytics.provider === "console") {
      console.info(`[Analytics] ${eventName}`, payload);
    }

    // Reserved adapters — activate automatically once provider script is added
    try {
      if (SITE_CONFIG.analytics.provider === "ga4" && typeof window.gtag === "function") {
        window.gtag("event", eventName, payload);
      } else if (SITE_CONFIG.analytics.provider === "plausible" && typeof window.plausible === "function") {
        window.plausible(eventName, { props: payload });
      } else if (SITE_CONFIG.analytics.provider === "umami" && window.umami && typeof window.umami.track === "function") {
        window.umami.track(eventName, payload);
      }
    } catch (err) {
      console.warn("[Analytics] dispatch skipped:", err);
    }
  }

  window.SITE_CONFIG = SITE_CONFIG;
  window.Analytics = { track: trackEvent };
})();
