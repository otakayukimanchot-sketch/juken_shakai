import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "近代国家の歩みと明治維新",
  questions: [
    {
      id: 1,
      問題: "1889年2月11日に発布され、天皇を主権者とし、アジア初の近代憲法となった日本の憲法は何ですか。",
      正解: "大日本帝国憲法",
      不正解: [
        "日本国憲法",
        "五箇条の御誓文",
        "十七条の憲法"
],
      explanation: "大日本帝国憲法（明治憲法）はドイツ（プロイセン）の憲法を手本に伊藤博文らによって起草されました。",
      source: "東大寺学園高・2023"
    }
  ]
};

export default unitData;
