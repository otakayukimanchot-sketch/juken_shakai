import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "現代社会の課題と歩み",
  questions: [
    {
      id: 1,
      問題: "1980年代後半に、地価や株価が急激に上昇して実体経済からかけ離れた好景気となり、1990年代初頭に崩壊して長期不況を招いた経済現象は何ですか。",
      正解: "バブル経済",
      不正解: [
        "オイルショック",
        "デフレーション",
        "リーマンショック"
],
      explanation: "バブル経済の崩壊は、日本経済に「失われた30年」と呼ばれる深刻な平成の長期停滞をもたらしました。",
      source: "浦和高・2023"
    }
  ]
};

export default unitData;
