import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "国土と環境問題",
  questions: [
    {
      id: 1,
      問題: "1960年代の高度経済成長期に多発した「四大公害病」のうち、富山県の神通川流域で発生し、カドミウムが原因となった公害病は何ですか。",
      正解: "イタイイタイ病",
      不正解: [
        "水俣病",
        "新潟水俣病",
        "四日市ぜんそく"
],
      explanation: "イタイイタイ病は、鉱山から流出したカドミウムが骨を脆くし、激しい痛みを伴う公害病です。",
      source: "市川中・2024"
    }
  ]
};

export default unitData;
