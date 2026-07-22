import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "安土桃山時代",
  questions: [
    {
      id: 1,
      問題: "豊臣秀吉が全国で行った、ものさしと枡を統一して田畑の面積や収穫量を石高（お米の量）で登録し、兵農分離を進めた検地を何と言いますか。",
      正解: "太閤検地",
      不正解: [
        "享保の検地",
        "地租改正",
        "検地帳作成"
],
      explanation: "太閤検地により荘園制は完全に崩壊し、全国の土地支配が石高基準で統一されました。",
      source: "早稲田実業中・2023"
    }
  ]
};

export default unitData;
