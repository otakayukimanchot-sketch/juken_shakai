import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "地方自治と住民の意思",
  questions: [
    {
      id: 1,
      問題: "特定の地方自治体だけに適用される「特別法」を国会が制定する際、憲法第95条に基づき、成立のために必須とされる住民による投票手続きを何と言いますか。",
      正解: "住民投票",
      不正解: [
        "国民投票",
        "イニシアティブ",
        "レファレンダム"
],
      explanation: "地方自治特別法は、その地方自治体の「住民投票において過半数の同意」がなければ制定できません。",
      source: "早稲田本庄高・2024"
    }
  ]
};

export default unitData;
