import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "内閣（行政権）",
  questions: [
    {
      id: 1,
      問題: "内閣総理大臣を首班とし、各省の国務大臣によって構成される、内閣の意思決定を行う最高会議を何と呼びますか。",
      正解: "閣議",
      不正解: [
        "国家安全保障会議",
        "総合経済閣僚会議",
        "事務次官等会議"
],
      explanation: "閣議は内閣の意思決定機関で、原則として全員一致の合意で決定されます。",
      source: "渋谷教育学園幕張中・2023"
    }
  ]
};

export default unitData;
