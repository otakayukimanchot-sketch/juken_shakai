import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "平成・令和時代",
  questions: [
    {
      id: 1,
      問題: "2011年3月11日に発生し、巨大津波や原子力発電所事故を引き起こした、日本観測史上最大の地震災害は何ですか。",
      正解: "東日本大震災",
      不正解: [
        "阪神・淡路大震災",
        "熊本地震",
        "新潟県中越地震"
],
      explanation: "東日本大震災は東北地方を中心に甚大な被害を出し、日本のエネルギー政策にも大きな影響を与えました。",
      source: "麻布中・2022"
    }
  ]
};

export default unitData;
