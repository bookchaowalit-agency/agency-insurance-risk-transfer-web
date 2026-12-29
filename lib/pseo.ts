export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "risk-transfer-readiness-map",
  "name": "แผนเตรียมข้อมูลความเสี่ยงก่อนโอน (แผนในอนาคต)",
  "title": "แผนเตรียมข้อมูลความเสี่ยง ก่อนเลือกว่าจะรับไว้เองหรือโอนออก",
  "description": "จัดข้อมูลความเสี่ยงและงานส่งต่อให้พันธมิตร สำหรับงานที่ต้องใช้ผู้มีใบอนุญาต",
  "intent": "ต้องการจัดข้อมูลความเสี่ยงให้พร้อมเลือกว่าจะรับไว้เองหรือโอนออก",
  "buyer": "เจ้าของความเสี่ยง นายหน้า บริษัทประกัน และผู้ให้ทุน",
  "context": "เป็นบริการที่วางแผนไว้ในอนาคต ไม่ใช่ผู้รับประกัน นายหน้า หรือผู้ให้คำแนะนำด้านการลงทุน",
  "workflow": [
    "กำหนดเหตุการณ์ที่เสี่ยง สิ่งที่อาจเสียหาย และคนตัดสินใจ",
    "ตรวจว่าข้อมูลดีพอไหม ยังไม่รู้อะไร และมีหลักฐานอะไรใช้ได้",
    "ทำรายการทางเลือกในการโอน และคำถามที่ต้องถามพันธมิตรที่มีคุณสมบัติ",
    "ส่งชุดข้อมูลให้เจ้าของความเสี่ยง นายหน้า หรือบริษัทประกันตรวจ"
  ],
  "deliverables": [
    "ขอบเขตข้อมูลและสิ่งที่อาจเสียหาย",
    "ทะเบียนหลักฐานและเรื่องที่ยังไม่แน่ใจ",
    "สรุปสำหรับส่งต่อให้พันธมิตร",
    "รอบทบทวนและบันทึกการตัดสินใจ"
  ],
  "evidence": [
    "ไม่อ้างเบี้ยประกัน ความคุ้มครอง ผลการเคลม หรือใบอนุญาต",
    "ไม่รับข้อมูลกรมธรรม์หรือข้อมูลความเสี่ยงส่วนบุคคลผ่านเว็บสาธารณะ",
    "การขายและคำแนะนำที่มีกฎกำกับ ต้องส่งต่อให้ผู้มีใบอนุญาต"
  ],
  "readiness": "ก่อนเปิดรับการสอบถาม ต้องมีผู้นำด้านการโอนความเสี่ยง ผู้ตรวจหรือพันธมิตรที่มีใบอนุญาต ความยินยอมให้ใช้ข้อมูล และกติกาการเก็บรักษาข้อมูล",
  "agencySlug": "insurance-risk-transfer",
  "agencyName": "Insurance & Risk Transfer",
  "agencyThaiName": "ประกันภัยและการโอนความเสี่ยง",
  "agencyStatus": "locked",
  "agencyStage": "P3"
};
