export interface KCultureResult {
  success:   boolean;
  action:    string;
  data:      Record<string, any>;
  timestamp: string;
  source:    string;
}

export interface MovieBoxOffice {
  rank:     number;
  movieNm:  string;
  movieNmEn: string;
  openDt:   string;
  salesAmt: string;
  audiCnt:  string;
  audiAcc:  string;
}

export interface DramaRating {
  rank:    number;
  title:   string;
  channel: string;
  rating:  string;
}

export interface StreamingTitle {
  rank:     number;
  title:    string;
  platform: string;
}
