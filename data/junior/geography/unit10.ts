import { UnitData } from '../../../src/types';

export const unitData: UnitData = {
  unitName: "日本の農業",
  questions: [
    {
      id: 1,
      問題: "高知県の土佐平野や宮崎県の宮崎平野などで、温暖な気候を利用して、ビニールハウスなどを使い他の地域より野菜を早く栽培して出荷する農業方法を何と言いますか。",
      正解: "促成栽培",
      不正解: [
        "抑制栽培",
        "有機農業",
        "近郊農業"
],
      explanation: "暖かい気候を利用して作物の成長を早め、価格の高い時期に出荷する栽培方法を促成栽培と呼びます。",
      source: "渋谷教育学園幕張中・2024"
    }
  ]
};

export default unitData;
