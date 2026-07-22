import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "戦国大名と天下統一",
  questions: [
    {
      id: 1,
      問題: "1582年、天下統一の商業地であった織田信長が、家臣の明智光秀に裏切られ自害した京都の寺院はどこですか。",
      正解: "本能寺",
      不正解: [
        "金閣寺",
        "清水寺",
        "延暦寺"
],
      explanation: "本能寺の変により、信長は天下を統一することなく急逝し、豊臣秀吉が後を継ぐことになります。",
      source: "大阪教育大池田・2024"
    }
  ]
};

export default unitData;
