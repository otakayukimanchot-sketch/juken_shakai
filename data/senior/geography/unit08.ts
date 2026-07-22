import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "近畿・中部地方",
  questions: [
    {
      id: 1,
      問題: "長野県の諏訪盆地や山梨県の甲府盆地などで、大都市から離れた立地を活かして行われている、夏の涼しさを利用してレタスやキャベツなどを他より遅く出荷する農業を何と言いますか。",
      正解: "抑制栽培",
      不正解: [
        "促成栽培",
        "近郊農業",
        "適地適作"
],
      explanation: "高原などの冷涼な気候を活かし、出荷時期を遅らせる栽培を抑制栽培（高冷地農業）と呼びます。",
      source: "北野高・2024"
    }
  ]
};

export default unitData;
