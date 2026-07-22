import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "恐慌から第二次世界大戦へ",
  questions: [
    {
      id: 1,
      問題: "1931年、関東軍（柳条湖事件）をきっかけに始まり、日本の国際連盟脱退の原因となった満州の軍事占領事件は何ですか。",
      正解: "満州事変",
      不正解: [
        "日中戦争",
        "第一次世界大戦",
        "シベリア出兵"
],
      explanation: "満州事変の後、日本は国際社会から孤立し、第二次世界大戦へと突き進むことになりました。",
      source: "戸山高・2023"
    }
  ]
};

export default unitData;
