import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "明治時代（後期・外交）",
  questions: [
    {
      id: 1,
      問題: "日清戦争後に結ばれた下関条約で、日本が清（中国）から割譲されたものの、ロシア・フランス・ドイツの干渉（三国干渉）により返還させられた半島はどこですか。",
      正解: "遼東（リアオトン）半島",
      不正解: [
        "朝鮮半島",
        "山東半島",
        "遼西半島"
],
      explanation: "遼東半島は三国干渉によって清に返還させられ、これが後の日露戦争への対抗意識を生みました。",
      source: "海城中・2023"
    }
  ]
};

export default unitData;
