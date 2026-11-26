// Small, transparent Leitner-style scheduler, one card per chapter question.
const REVIEW_DAYS=[0,1,3,7,14,30,60,90];
const REVIEW_MINUTE=60000, REVIEW_DAY=86400000;
function reviewRecord(prior, correct, now=Date.now()){
  if(prior && correct && prior.due>now)return prior; // early practice never advances a card
  let stage=correct?Math.min((prior?.stage||0)+1,REVIEW_DAYS.length-1):0;
  return {stage,due:now+(correct?REVIEW_DAYS[stage]*REVIEW_DAY:10*REVIEW_MINUTE),at:now,attempts:(prior?.attempts||0)+1,hits:(prior?.hits||0)+(correct?1:0)};
}
function reviewQueue(cards, now=Date.now()){
  return Object.keys(cards).filter(k=>cards[k].due<=now).sort((a,b)=>cards[a].due-cards[b].due||a.localeCompare(b));
}
function nextReview(cards){let times=Object.values(cards).map(c=>c.due);return times.length?Math.min(...times):null;}
function reviewStats(cards,now=Date.now()){return {total:Object.keys(cards).length,due:reviewQueue(cards,now).length,next:nextReview(cards),long:Object.values(cards).filter(c=>c.stage>=4).length};}
function reviewDate(t){return new Date(t).toLocaleString([], {dateStyle:'medium',timeStyle:'short'});}
