export const site = {
  "number": 14,
  "slug": "insurance-risk-transfer",
  "name": "Insurance & Risk Transfer",
  "thaiName": "ประกันภัยและการโอนความเสี่ยง",
  "buyer": "เจ้าของความเสี่ยง นายหน้า บริษัทประกัน และผู้ให้ทุน",
  "promise": "รู้ว่าความเสี่ยงไหนควรรับไว้เอง และไหนควรโอนออก",
  "problem": "วัดความเสี่ยงได้แล้ว แต่ยังไม่ได้จัดข้อมูลให้พอจะเลือกว่าจะรับไว้เองหรือโอนออก",
  "offer": "แผนเตรียมข้อมูลความเสี่ยงก่อนโอน (แผนในอนาคต)",
  "offerDetail": "จัดข้อมูล สิ่งที่อาจเสียหาย และงานส่งต่อให้พันธมิตร เพื่อใช้ออกแบบการโอนความเสี่ยงในอนาคต",
  "fit": "เป็นบริการที่วางแผนไว้ในอนาคต เราไม่ใช่บริษัทประกัน นายหน้า หรือผู้รับประกันภัย",
  "cta": "ดูแนวคิดบริการ",
  "scope": [
    "Insurance advisory",
    "Risk transfer",
    "Brokerage partners",
    "Underwriting data"
  ],
  // Thai wording for the pages. `scope` above stays ASCII: the social card font has no Thai glyphs.
  "scopeLabels": [
    "ที่ปรึกษาด้านประกัน",
    "การโอนความเสี่ยง",
    "พันธมิตรนายหน้า",
    "ข้อมูลสำหรับพิจารณารับประกัน"
  ],
  "asset": "ข้อมูลความเสี่ยง ความสามารถในการพิจารณารับประกัน และเงินทุนรองรับความเสี่ยง",
  "stage": "P3",
  "status": "locked",
  "design": {
    "projectName": "solo-agency-insurance-risk-transfer",
    "productionUrl": "https://solo-agency-insurance-risk-transfer.vercel.app",
    "archetype": "riskmatrix",
    "motif": "riskmatrix",
    "world": "Risk matrix and transfer map",
    "material": "violet / lilac / pink signal",
    "thesis": "เตรียมข้อมูลว่าอะไรอาจเสียหายได้แค่ไหน ให้พร้อมคุยกับพันธมิตรที่เหมาะสม",
    "artifactCaption": "ภาพแนวคิดของบริการในอนาคต ไม่ใช่บริษัทประกัน นายหน้า หรือผู้รับประกันภัย",
    "colors": {
      "bg": "#201832",
      "ink": "#f3efff",
      "muted": "#c1b4d8",
      "line": "#5b4b7d",
      "panel": "#2c2145",
      "accent": "#ec83d1",
      "inverse": "#f3efff",
      "inverseInk": "#201832"
    }
  }
} as const;
