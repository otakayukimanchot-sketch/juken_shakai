import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "地形図と身近な地域の調査",
  questions: [
    {
      id: 1,
      問題: "実際の距離で500m（50,000cm）の長さは、2万5千分の1の縮尺の地図上では何cmで表されますか。",
      正解: "2cm",
      不正解: [
        "1cm",
        "4cm",
        "5cm"
],
      explanation: "50,000cm / 25,000 = 2cm となります。縮尺の計算問題は入試の頻出事項です。",
      source: "西高・2023"
    }
  ]
};

export default unitData;
