import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "裁判所（司法権）",
  questions: [
    {
      id: 1,
      問題: "日本において、慎重に裁判を行い、人権を保障するために、同じ事件について3回まで裁判を受けることができる仕組みを何と言いますか。",
      正解: "三審制",
      不正解: [
        "違憲審査制",
        "陪審制",
        "司法権独立"
],
      explanation: "三審制は、裁判の誤りを防ぎ、公平な判決を期すために3回の審理を認める司法システムです。",
      source: "早稲田中・2023"
    }
  ]
};

export default unitData;
