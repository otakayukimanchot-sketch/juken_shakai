import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "国会・内閣・裁判所と三権分立",
  questions: [
    {
      id: 1,
      問題: "内閣が衆議院で不信任決議を可決された際、内閣がとるべき憲法上の2つの選択肢のうち、10日以内に行うべき手続きは何ですか。",
      正解: "衆議院を解散する（または内閣総辞職）",
      不正解: [
        "参議院を解散する",
        "全員で最高裁に提訴する",
        "特別国会を直ちに閉会する"
],
      explanation: "内閣不信任決議が通ると、内閣は10日以内に衆議院を解散するか、総辞職をしなければなりません（憲法第69条）。",
      source: "灘高・2023"
    }
  ]
};

export default unitData;
