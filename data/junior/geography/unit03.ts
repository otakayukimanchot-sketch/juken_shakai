import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "関東地方",
  questions: [
    {
      id: 1,
      問題: "東京などの大消費地に向けて、千葉県や茨城県などで盛んに行われている、近郊の立地を活かした農業を何と呼びますか。",
      正解: "近郊農業",
      不正解: [
        "促成栽培",
        "抑制栽培",
        "適地適作"
],
      explanation: "大都市の周辺で、新鮮な野菜などを素早く出荷する農業を近郊農業と言います。",
      source: "筑波大附属駒場中・2024"
    }
  ]
};

export default unitData;
