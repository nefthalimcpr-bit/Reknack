import { CatalogItem } from '../types';

export interface HormoziScoreResult {
  score: number; // 0 to 10
  dreamOutcome: number; // 1 to 10
  perceivedLikelihood: number; // 1 to 10
  timeDelay: number; // 1 to 10 (lower is better)
  effortSacrifice: number; // 1 to 10 (lower is better)
  rawRatio: number;
  grade: 'Grand Slam (10/10)' | 'Irresistible (8-9)' | 'Strong Offer (6-7)' | 'Commodity (4-5)' | 'Weak (<4)';
  feedback: string[];
  totalBonusValue: number;
}

export function calculateHormoziOfferScore(item: CatalogItem): HormoziScoreResult {
  const feedback: string[] = [];

  // 1. Dream Outcome (Target: 1-10)
  let dreamOutcome = 5;
  if (item.tangibleOutcome && item.tangibleOutcome.trim().length > 10) {
    dreamOutcome += 2;
  } else {
    feedback.push('Lack of concrete dream outcome: Specify a tangible transformation result.');
  }

  const activeBonuses = (item.bonuses || []).filter(b => b.active);
  const totalBonusValue = activeBonuses.reduce((sum, b) => sum + b.perceivedValue, 0);

  if (totalBonusValue >= 500) {
    dreamOutcome += 2;
  } else if (totalBonusValue > 0) {
    dreamOutcome += 1;
  }

  const unlockedImps = (item.improvements || []).filter(i => i.isUnlocked).length;
  dreamOutcome += Math.min(2, unlockedImps);
  dreamOutcome = Math.min(10, Math.max(1, dreamOutcome));

  // 2. Perceived Likelihood of Achievement (Target: 1-10)
  let perceivedLikelihood = 4;
  if (item.guaranteeType === 'guar_performance') {
    perceivedLikelihood += 5; // Outcome-tied / pay on results
  } else if (item.guaranteeType === 'guar_keep_bonuses') {
    perceivedLikelihood += 4;
  } else if (item.guaranteeType === 'guar_30day') {
    perceivedLikelihood += 3;
  } else if (item.guaranteeType === 'guar_conditional_60') {
    perceivedLikelihood += 2;
  } else {
    feedback.push('No guarantee active: Prospects bear all risk, lowering perceived likelihood.');
  }

  if (unlockedImps > 0) {
    perceivedLikelihood += 1;
  }
  perceivedLikelihood = Math.min(10, Math.max(1, perceivedLikelihood));

  // 3. Time Delay (Target: 1-10, lower is better)
  let timeDelay = 8;
  const hasFastOnboarding = (item.improvements || []).some(i => i.id === 'q2' && i.isUnlocked);
  if (hasFastOnboarding) {
    timeDelay -= 3;
  } else {
    feedback.push('Long perceived time delay: Unlock Faster Onboarding to deliver quick wins.');
  }

  // Fast-action / templates bonuses decrease time delay
  const hasTemplateBonus = activeBonuses.some(b => b.name.toLowerCase().includes('template') || b.name.toLowerCase().includes('sprint'));
  if (hasTemplateBonus) {
    timeDelay -= 2;
  }

  if (item.scarcityUrgency && item.scarcityUrgency !== 'none') {
    timeDelay -= 1;
  }
  timeDelay = Math.min(10, Math.max(1, timeDelay));

  // 4. Effort & Sacrifice (Target: 1-10, lower is better)
  let effortSacrifice = 7;
  const hasUiOverhaul = (item.improvements || []).some(i => i.id === 'q1' && i.isUnlocked);
  if (hasUiOverhaul) {
    effortSacrifice -= 2;
  }

  const hasAuditOrDoneWithYou = activeBonuses.some(b => b.name.toLowerCase().includes('audit') || b.name.toLowerCase().includes('1-on-1') || b.name.toLowerCase().includes('done'));
  if (hasAuditOrDoneWithYou) {
    effortSacrifice -= 2;
  }

  if (activeBonuses.length >= 2) {
    effortSacrifice -= 1;
  }
  effortSacrifice = Math.min(10, Math.max(1, effortSacrifice));

  // Factor in Offer Customization Pricing Strategies
  const strategies = item.pricingStrategies || [];
  if (strategies.includes('anchor_pricing')) {
    dreamOutcome += 1.5;
    feedback.push('Anchor Pricing: Displays high comparative baseline, elevating perceived value.');
  }
  if (strategies.includes('bundling')) {
    perceivedLikelihood += 1.0;
    effortSacrifice -= 1.0;
  }
  if (strategies.includes('psychological_pricing')) {
    timeDelay -= 0.5;
  }
  if (strategies.includes('loss_leader')) {
    perceivedLikelihood += 2.0;
  }
  if (strategies.includes('urgency_scarcity')) {
    timeDelay -= 1.5;
  }
  if (strategies.includes('volume_discrimination')) {
    perceivedLikelihood += 1.0;
  }
  if (strategies.includes('captive_pricing')) {
    dreamOutcome += 1.0;
  }

  // Factor in Opposing Counter-Keywords in Bonuses (lowers effort & time delay)
  const counterKeywordsList = activeBonuses.flatMap(b => b.counterKeywords || []);
  if (counterKeywordsList.length > 0) {
    timeDelay -= Math.min(3, counterKeywordsList.length * 0.8);
    effortSacrifice -= Math.min(3, counterKeywordsList.length * 0.8);
    feedback.push(`Opposing Keywords (${counterKeywordsList.length}): Directly breaks buyer hesitation and setup friction.`);
  }

  dreamOutcome = Math.min(10, Math.max(1, dreamOutcome));
  perceivedLikelihood = Math.min(10, Math.max(1, perceivedLikelihood));
  timeDelay = Math.min(10, Math.max(1, timeDelay));
  effortSacrifice = Math.min(10, Math.max(1, effortSacrifice));

  // Hormozi Value Equation calculation
  // Value = (Dream Outcome * Likelihood) / (Time Delay * Effort)
  const numerator = dreamOutcome * perceivedLikelihood;
  const denominator = Math.max(1, timeDelay * effortSacrifice);
  const rawRatio = numerator / denominator;

  let score = 3.5;
  let grade: HormoziScoreResult['grade'] = 'Weak (<4)';

  if (rawRatio >= 5.0) {
    score = 10;
    grade = 'Grand Slam (10/10)';
  } else if (rawRatio >= 3.0) {
    score = 9.2;
    grade = 'Grand Slam (10/10)';
  } else if (rawRatio >= 2.0) {
    score = 8.4;
    grade = 'Irresistible (8-9)';
  } else if (rawRatio >= 1.2) {
    score = 7.1;
    grade = 'Strong Offer (6-7)';
  } else if (rawRatio >= 0.7) {
    score = 5.5;
    grade = 'Commodity (4-5)';
  } else {
    score = Math.max(2.0, Math.round(rawRatio * 5 * 10) / 10);
    grade = 'Weak (<4)';
  }

  return {
    score,
    dreamOutcome,
    perceivedLikelihood,
    timeDelay,
    effortSacrifice,
    rawRatio,
    grade,
    feedback,
    totalBonusValue
  };
}
