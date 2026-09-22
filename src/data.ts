export const ACTIONS = [
  // Level 1: Entry Actions (Starter Tier)
  { id: 'act_short_form', name: 'Organic Short-Form Hooks', baseHours: 5, cost: 0, desc: 'TikTok / Instagram Reels. Best for product demos, visual value drops (<$50).', reqStats: { creativity: 2, persuasion: 1 } },
  { id: 'act_email_broadcast', name: 'Simple Email Broadcast', baseHours: 3, cost: 0, desc: 'Substack / Mailchimp Free. Best for welcome series, newsletter discounts.', reqStats: { strategy: 1, persuasion: 2 } },
  { id: 'act_organic_social', name: 'Organic Social Posting', baseHours: 4, cost: 0, desc: 'Meta Business Suite. Best for brand updates, community polls.', reqStats: { creativity: 1, strategy: 2 } },
  { id: 'act_dm_outreach', name: 'Basic Direct Messaging Outreach', baseHours: 8, cost: 0, desc: 'LinkedIn / Instagram DM. Best for B2B outreach, influencer collaborations.', reqStats: { persuasion: 3, strategy: 1 } },

  // Level 2: Growth Actions (Mid Tier)
  { id: 'act_paid_search', name: 'Paid Search Ads (Intent Search)', baseHours: 10, cost: 200, desc: 'Google Ads. Best for direct product solutions, single retail items.', reqStats: { strategy: 4, technical: 4 } },
  { id: 'act_paid_social_retarget', name: 'Paid Social Retargeting', baseHours: 12, cost: 300, desc: 'Meta / TikTok Ads. Best for abandoned cart promos, entry product bundles.', reqStats: { creativity: 4, strategy: 3, technical: 2 } },
  { id: 'act_seo_blog', name: 'SEO Blog Content & Landing Page', baseHours: 15, cost: 50, desc: 'WordPress / Webflow. Best for educational guides, downloadable templates.', reqStats: { technical: 5, strategy: 3, persuasion: 2 } },
  { id: 'act_auto_email', name: 'Automated Email Welcome Sequences', baseHours: 8, cost: 100, desc: 'Klaviyo / ConvertKit. Best for lead magnet downloads, onboarding flows.', reqStats: { technical: 4, strategy: 4, persuasion: 4 } },

  // Level 3: Advanced / Specialized Actions (High Tier)
  { id: 'act_omnichannel', name: 'Omnichannel Paid Performance Scaling', baseHours: 20, cost: 1500, desc: 'Meta + TikTok + Google Display. Requires GTM/GA4 Tracking Asset.', reqStats: { strategy: 6, technical: 5, creativity: 6 } },
  { id: 'act_lifecycle', name: 'Full Behavioral SMS & Email Lifecycle', baseHours: 15, cost: 500, desc: 'Klaviyo + Attentive / SMS. Requires Shopify Store Integration.', reqStats: { strategy: 5, technical: 7, persuasion: 6 } },
  { id: 'act_studio_video', name: 'Studio-Quality Video Campaign', baseHours: 25, cost: 2000, desc: 'YouTube Ads / TV Placements. Requires Freelance Video Editor.', reqStats: { creativity: 8, strategy: 5, persuasion: 4 } },
  { id: 'act_b2b_webinar', name: 'High-Ticket B2B Inbound & Webinar', baseHours: 30, cost: 800, desc: 'HubSpot / Skool Community. Requires Community Manager.', reqStats: { strategy: 7, persuasion: 7, technical: 4 } },
];

export const TOOLS = [
  { id: 'ai_creative', name: 'AI Creative Suite', reduces: ['short_video', 'long_video', 'paid_social'], hoursReduction: 0.4, cost: 200, desc: 'AI video editing & UGC generation. Speeds up content production.' },
  { id: 'marketing_crm', name: 'Advanced Automation CRM', reduces: ['email_sms', 'community'], hoursReduction: 0.5, cost: 350, desc: 'Automates behavioral email, SMS, and community triggers.' },
  { id: 'ad_optimizer', name: 'Programmatic Ad AI', reduces: ['prog_ads', 'sem', 'paid_social'], hoursReduction: 0.4, cost: 500, desc: 'Automates bidding and audience segmentation across ad networks.' },
  { id: 'seo_suite', name: 'Enterprise SEO Tool', reduces: ['seo', 'long_video'], hoursReduction: 0.3, cost: 150, desc: 'Speeds up keyword research, brief creation, and content outlines.' }
];

export const TEAM_MEMBERS = [
  { id: 'tm_vid_creator', name: 'Freelance Video Creator', cost: 300, hoursProvided: 20, stats: { creativity: 4 }, desc: 'Boosts creative capacity for video campaigns.' },
  { id: 'tm_growth_eng', name: 'Technical Growth Engineer', cost: 500, hoursProvided: 20, stats: { technical: 5 }, desc: 'Handles tracking, integrations, and complex automation.' },
  { id: 'tm_copywriter', name: 'Conversion Copywriter', cost: 400, hoursProvided: 20, stats: { persuasion: 4 }, desc: 'Crafts high-converting landing pages, emails, and sales scripts.' },
  { id: 'tm_strategist', name: 'Marketing Strategist', cost: 600, hoursProvided: 20, stats: { strategy: 5 }, desc: 'Designs omnichannel funnels, pricing, and positioning.' }
];

export const SEGMENTS = [
  { 
    id: 'gen_z', 
    name: 'Gen Z (14-29)', 
    desc: 'Visual-first, values authenticity and social proof. Skeptical of traditional ads.',
    insights: {
      1: 'Traits: High digital literacy, values speed and community.',
      2: 'Channels: Short-Form Video, Community (Discord), and Paid Social UGC are highly effective.',
      3: 'Offers: Loves entry bundles (<$50) and exclusive drop access. Hates long emails and formal whitepapers.'
    }
  },
  { 
    id: 'millennials', 
    name: 'Millennials (30-45)', 
    desc: 'Convenience-driven, research-oriented, high mobile commerce usage.',
    insights: {
      1: 'Traits: Values efficiency, balance, and clear ROI.',
      2: 'Channels: Responds best to Email/SMS, Paid Search, and Podcasts.',
      3: 'Offers: Prefers subscription options and mid-tier bundles ($50-$120). Rejects pushy outbound and unsegmented blasts.'
    }
  },
  { 
    id: 'gen_x', 
    name: 'Gen X (46-61)', 
    desc: 'Brand-loyal and quality-focused with a thorough research process.',
    insights: {
      1: 'Traits: Balances digital and traditional channels.',
      2: 'Channels: Converts via Paid Search (Google), Facebook, and Email Newsletters.',
      3: 'Offers: Seeks satisfaction guarantees and premium single items. Dislikes trendy memes and high-frequency SMS.'
    }
  },
  { 
    id: 'boomers', 
    name: 'Baby Boomers (62+)', 
    desc: 'High trust in established media, prefers simple desktop/offline interfaces.',
    insights: {
      1: 'Traits: Values clear customer support and simplicity.',
      2: 'Channels: Direct Mail, Traditional Search, and classic Facebook/Email.',
      3: 'Offers: Responds to phone-in checkout and money-back guarantees. Struggles with complex app installs.'
    }
  },
  { 
    id: 'b2b', 
    name: 'B2B / Professional Buyers', 
    desc: 'Risk-averse, ROI-driven, with a multi-stakeholder decision process.',
    insights: {
      1: 'Traits: Long consideration cycles requiring deep trust and proof.',
      2: 'Channels: LinkedIn Outreach, Long-Form Podcasts, and Industry Events.',
      3: 'Offers: Demands ROI calculators and case studies. Rejects flash sales and impulsive one-click buys.'
    }
  }
];
