import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';
import { safeApiCall } from '../../../shared/src/errors';
import type { MovieBoxOffice, KCultureResult } from '../../../shared/src/types';

const KOBIS = 'http://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice';

export async function getBoxOffice(period: string): Promise<KCultureResult> {
  const key = process.env.KOBIS_API_KEY;
  if (!key) throw new Error('KOBIS_API_KEY not set');

  const yest = new Date();
  yest.setDate(yest.getDate() - 1);
  const targetDt = yest.toISOString().slice(0, 10).replace(/-/g, '');

  const endpoint = period === 'weekly'
    ? `${KOBIS}/searchWeeklyBoxOfficeList.json`
    : `${KOBIS}/searchDailyBoxOfficeList.json`;

  const movies = await cachedFetch(`boxoffice_${period}_${targetDt}`, 3600,
    () => safeApiCall(async (): Promise<MovieBoxOffice[]> => {
      const { data } = await axios.get(endpoint, {
        params: { key, targetDt, itemPerPage: 10 },
        timeout: 8000,
      });
      const list = period === 'weekly'
        ? data.weeklyBoxOfficeResult?.weeklyBoxOfficeList
        : data.boxOfficeResult?.dailyBoxOfficeList;
      return (list || []).map((m: any): MovieBoxOffice => ({
        rank:     parseInt(m.rnum, 10),
        movieNm:  m.movieNm,
        movieNmEn: m.movieNmEn || m.movieNm,
        openDt:   m.openDt,
        salesAmt: m.salesAmt,
        audiCnt:  m.audiCnt,
        audiAcc:  m.audiAcc,
      }));
    })
  );

  return {
    success:   true,
    action:    'boxoffice',
    data:      { period, targetDt, movies },
    timestamp: new Date().toISOString(),
    source:    'KOBIS (kobis.or.kr)',
  };
}
