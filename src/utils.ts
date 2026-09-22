export interface CorrectiveAction {
  rootCause: string;
  action: string;
}

export function getFeedbackResolution(feedbackReasoning: string, actionTaken: string): CorrectiveAction | null {
  const lowerFeedback = feedbackReasoning.toLowerCase();
  const lowerAction = actionTaken.toLowerCase();

  const isNegative = lowerAction.includes('churn') || lowerAction.includes('negative') || 
                     lowerAction.includes('bounce') || lowerAction.includes('drop') ||
                     lowerFeedback.includes('unsub') || lowerFeedback.includes('spam') || 
                     lowerFeedback.includes('boring') || lowerFeedback.includes('broken');
  
  if (!isNegative) return null;

  // Technical issues (TEC)
  if (lowerFeedback.includes('broken') || lowerFeedback.includes('buggy') || lowerFeedback.includes('slow') || 
      lowerFeedback.includes('error') || lowerFeedback.includes('tracking') || lowerFeedback.includes('down') || 
      lowerFeedback.includes('glitch') || lowerFeedback.includes('hard to use') || lowerFeedback.includes('not working')) {
    return {
      rootCause: 'Low Technical Stat (TEC < 5)',
      action: 'Hire Technical Growth Engineer or invest Stat Points in TEC.'
    };
  }

  // Creativity issues (CRE)
  if (lowerFeedback.includes('boring') || lowerFeedback.includes('ugly') || lowerFeedback.includes('bland') || 
      lowerFeedback.includes('uninspired') || lowerFeedback.includes('generic') || lowerFeedback.includes('cheap') || 
      lowerFeedback.includes('dull') || lowerFeedback.includes('ugly') || lowerFeedback.includes('scrolling past')) {
    return {
      rootCause: 'Low Creativity Stat (CRE < 5)',
      action: 'Hire Freelance Video Creator or invest Stat Points in CRE.'
    };
  }

  // Persuasion issues (PER)
  if (lowerFeedback.includes('confusing') || lowerFeedback.includes('unclear') || lowerFeedback.includes('pushy') || 
      lowerFeedback.includes('scam') || lowerFeedback.includes('value') || lowerFeedback.includes('too salesy') || 
      lowerFeedback.includes('don\'t trust') || lowerFeedback.includes('not convinced') || lowerFeedback.includes('so what')) {
    return {
      rootCause: 'Low Persuasion Stat (PER < 5)',
      action: 'Hire Conversion Copywriter or invest Stat Points in PER.'
    };
  }

  // Strategy issues (STR)
  if (lowerFeedback.includes('irrelevant') || lowerFeedback.includes('wrong audience') || lowerFeedback.includes('spam') || 
      lowerFeedback.includes('timing') || lowerFeedback.includes('pointless') || lowerFeedback.includes('why am i seeing this') ||
      lowerFeedback.includes('not for me') || lowerFeedback.includes('already bought')) {
    return {
      rootCause: 'Low Strategy Stat (STR < 5)',
      action: 'Hire Marketing Strategist or invest Stat Points in STR.'
    };
  }
  
  // Default for negative feedback if no specific keyword matches
  return {
    rootCause: 'General Friction / Stat Deficit',
    action: 'Review campaign targeting and ensure stats meet action prerequisites.'
  };
}
