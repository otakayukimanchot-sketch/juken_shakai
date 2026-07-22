import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の経済と国民生活",
  questions: [
    {
      id: 1,
      問題: "憲法第28条に定められている労働三権（労働基本権）に「含まれない」権利はどれですか。",
      正解: "職業選択の自由",
      不正解: [
        "団結権",
        "団体交渉権",
        "団体行動権（争議権）"
],
      explanation: "労働三権は、団結権・団体交渉権・団体行動権（争議権）です。職業選択の自由は第22条（経済活動の自由）に規定されています。",
      source: "桜蔭中・2023"
    }
  ]
};

export default unitData;
