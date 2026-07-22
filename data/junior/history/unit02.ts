import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "古墳・飛鳥時代",
  questions: [
    {
      id: 1,
      問題: "603年に聖徳太子が制定した、家柄に関わらず能力や功績のある人物を役人に登用する制度を何と言いますか。",
      正解: "冠位十二階",
      不正解: [
        "十七条の憲法",
        "班田収授法",
        "大宝律令"
],
      explanation: "冠位十二階は、冠の色で役人の位を表し、優秀な人材を抜擢するための能力主義的制度です。",
      source: "麻布中・2024"
    }
  ]
};

export default unitData;
