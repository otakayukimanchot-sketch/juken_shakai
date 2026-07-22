import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "民主政治と日本国憲法の基本原則",
  questions: [
    {
      id: 1,
      問題: "日本国憲法第12条や13条などで保障され、民主主義において全ての個人が不可侵で尊厳を持つとする基本概念を何と言いますか。",
      正解: "個人の尊重",
      不正解: [
        "法の下の平等",
        "基本的人権",
        "信教の自由"
],
      explanation: "個人の尊重（13条）は人権保障の根底にある最も重要な概念で、すべての基本的人権の源泉です。",
      source: "慶應義塾湘南藤沢高・2023"
    }
  ]
};

export default unitData;
