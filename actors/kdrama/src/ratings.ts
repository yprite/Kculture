import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';
import type { DramaRating, KCultureResult } from '../../../shared/src/types';

export async function getDramaRatings(limit: number): Promise<KCultureResult> {
  const ratings = await cachedFetch('drama_ratings', 3600, async (): Promise<DramaRating[]> => {
    const { data } = await axios.get(
      'https://entertain.naver.com/ranking/list?rankingType=01',
      { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 8000 }
    );
    const $ = cheerio.load(data);
    const dramas: DramaRating[] = [];
    $('ul.list_prog li').each((i, el) => {
      dramas.push({
        rank:    i + 1,
        title:   $(el).find('.title').text().trim(),
        channel: $(el).find('.channel').text().trim(),
        rating:  $(el).find('.rate').text().trim(),
      });
    });
    return dramas;
  });

  return {
    success:   true,
    action:    'ratings',
    data:      { ratings: ratings.slice(0, limit) },
    timestamp: new Date().toISOString(),
    source:    'Naver Entertainment',
  };
}
