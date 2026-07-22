import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "中国・四国地方",
  questions: [
    {
      id: 1,
      問題: "瀬戸内海を挟む中国地方と四国地方を結ぶ、3つのルートからなる本州四国連絡橋のうち、鉄道と道路が併用されている瀬戸大橋があるのはどのルートですか。",
      正解: "児島・坂出ルート",
      不正解: [
        "尾道・今治ルート",
        "神戸・鳴門ルート",
        "広島・松山ルート"
],
      explanation: "児島・坂出ルートに架かる瀬戸大橋は、世界最大級の道路・鉄道併用橋です。",
      source: "ラ・サール中・2022"
    }
  ]
};

export default unitData;
