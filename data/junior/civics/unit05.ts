import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "地方自治",
  questions: [
    {
      id: 1,
      問題: "地方自治体が独自に制定することができる法律のようなルールで、国会ではなく地方議会の議決によって成立するものを何と言いますか。",
      正解: "条例",
      不正解: [
        "政令",
        "省令",
        "憲章"
],
      explanation: "条例は地方自治法に基づき、地方公共団体がその権限内で議会の議決により制定する自主法です。",
      source: "麻布中・2024"
    }
  ]
};

export default unitData;
