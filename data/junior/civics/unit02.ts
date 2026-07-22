import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "国会（立法権）",
  questions: [
    {
      id: 1,
      問題: "日本の国会において、衆議院と参議院で議決が異なった際、両院の意見を調整するために開かれる会合は何ですか。",
      正解: "両院協議会",
      不正解: [
        "本会議",
        "内閣閣議",
        "常任委員会"
],
      explanation: "両院協議会は各院10名ずつの委員で構成され、法律案や予算の議決不一致を調整します。",
      source: "女子学院中・2024"
    }
  ]
};

export default unitData;
