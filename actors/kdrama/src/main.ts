import { Actor } from 'apify';
import { getBoxOffice } from './boxoffice';
import { getDramaRatings } from './ratings';
import { getStreamingTrend } from './streaming';

await Actor.main(async () => {
  const input = await Actor.getInput<{
    action:   string;
    period?:  string;
    platform?: string;
    limit?:   number;
  }>();

  if (!input?.action) throw new Error('action is required');

  const limit = input.limit || 10;

  // 호출될 때마다 과금 ($0.01/건)
  await Actor.charge({ eventName: 'tool-call', count: 1 });

  let result;

  switch (input.action) {
    case 'boxoffice':
      result = await getBoxOffice(input.period || 'daily');
      break;
    case 'ratings':
      result = await getDramaRatings(limit);
      break;
    case 'streaming':
      result = await getStreamingTrend(input.platform || 'netflix', limit);
      break;
    default:
      throw new Error(`Unknown action: ${input.action}`);
  }

  // 결과 저장 (Apify Dataset에 저장됨)
  await Actor.pushData(result);

  console.log(`${input.action} completed`);
});
