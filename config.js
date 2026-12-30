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
      sampleSetUsd: 99,
      luxurySurchargeUsd: 30,
      creditDays: 90,
      quoteLabelEn: "Free",
      quoteLabelZh: "免费",
    },

    fulfillment: {
      // TODO: Huang to supply a real finished sample set photo (NO factory/workshop photos).
      samplePhotoUrl: "",
      sampleSizeEn: "Three stone samples, 100 × 100 mm each, bevelled & polished",
      sampleSizeZh: "3 片 100×100mm 石材小样，倒角抛光",
      dispatchEn: "Ships in 3 business days · shipping included, duties not included",
      dispatchZh: "3 个工作日出样 · 含国际运费，不含关税",
      paymentEn: "PayPal payment link emailed after submission (no charge now)",
      paymentZh: "提交后邮件发送 PayPal 支付链接（当前不扣款）",
      creditEn: "$99 credited toward your first order within 90 days",
      creditZh: "$99 全额抵扣首笔大货订单（90 天内）",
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
