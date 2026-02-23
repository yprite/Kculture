import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';
import type { StreamingTitle, KCultureResult } from '../../../shared/src/types';

export async function getStreamingTrend(
  platform: string,
  limit: number
): Promise<KCultureResult> {
  const titles = await cachedFetch(`streaming_${platform}`, 3600,
    () => platform === 'netflix' ? fetchNetflixKorea() : fetchWavve()
  );

  return {
    success:   true,
    action:    'streaming',
    data:      { platform, titles: titles.slice(0, limit) },
    timestamp: new Date().toISOString(),
    source:    `${platform} Korea trending`,
  };
}

async function fetchNetflixKorea(): Promise<StreamingTitle[]> {
  const { data } = await axios.get(
    'https://flixpatrol.com/top10/netflix/south-korea/',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 }
  );
  const $ = cheerio.load(data);
  const titles: StreamingTitle[] = [];
  $('table.hover tbody tr').each((i, el) => {
    const rank  = parseInt($(el).find('td:nth-child(1)').text().trim(), 10);
    const title = $(el).find('td:nth-child(2) a').text().trim();
    if (rank && title) titles.push({ rank, title, platform: 'Netflix Korea' });
  });
  return titles;
}

async function fetchWavve(): Promise<StreamingTitle[]> {
  const { data } = await axios.get(
    'https://www.wavve.com/main/real-time',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 }
  );
  const $ = cheerio.load(data);
  const titles: StreamingTitle[] = [];
  $('[class*="ranking"] [class*="item"]').each((i, el) => {
    const title = $(el).find('[class*="title"]').text().trim();
    if (title) titles.push({ rank: i + 1, title, platform: 'Wavve' });
  });
  return titles;
}
