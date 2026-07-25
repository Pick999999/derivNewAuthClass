
 * ============================================================================
 * DerivAppVerNewAuth Class (derivClass.js)
 * ============================================================================
 * คลาสสำหรับควบคุม UI และติดต่อสื่อสารกับเซิร์ฟเวอร์ Deriv (ผ่าน REST และ WebSocket)
 * 
 * [ Features & Connection Modes ]
 * 1. Discover Accounts (REST) - ค้นหารายการบัญชีทั้งหมดภายใต้ Token และ App ID
 * 2. 2 Connection Modes (WebSocket) - รูปแบบการเชื่อมต่อ WebSocket แบ่งออกเป็น 2 โหมด:
 *    - New Public:
 *      * รายละเอียด: เชื่อมต่อดึงข้อมูลตลาดสาธารณะโดยไม่ต้องระบุ App ID (เชื่อมตรงเข้า wss://api.derivws.com/trading/v1/options/ws/public)
 *      * แนะนำสำหรับการใช้งาน: ขอข้อมูลคู่เงิน/สินทรัพย์ (Asset List), ราคา Tick สดเรียลไทม์ และประวัติแท่งเทียนย้อนหลัง (History Data)
 *      * ข้อจำกัด: ไม่สามารถทำรายการเกี่ยวกับ Order (เช่น ซื้อสัญญา/เทรด), ขอใบเสนอราคาสัญญา (Proposal) หรือดึงประวัติการเทรดส่วนตัวได้
 *    - Private Authenticated via OTP:
 *      * รายละเอียด: ส่ง POST ไปขอ OTP ผ่าน REST API แล้วเชื่อม WebSocket ส่วนตัวระดับบัญชีเทรด
 *      * แนะนำสำหรับการใช้งาน: จำเป็นต้องใช้เมื่อต้องการทำรายการเทรด สั่งซื้อสัญญา, ขอใบเสนอราคาสัญญา (Proposal), แสดงรายงานการติดตามคำสั่งซื้อ (Order Tracker) หรือแสดงประวัติการเทรด (Trade History)
 *      * ความต้องการ: ต้องการพารามิเตอร์ครบถ้วน ได้แก่ App ID, Account ID และ API Token (ที่เปิดสิทธิ์ขอบเขต "trade")
 * 3. Contract Proposals & Order Tracking (WebSocket) - ขอใบเสนอราคาสัญญา CALL/PUT พร้อมระบบติดตามคำสั่งซื้อเรียลไทม์หลังการสั่งซื้อสำเร็จ
 * 4. Contract Purchase (WebSocket) - ซื้อสัญญาเทรดและส่งคำสั่งซื้อตรงไปยังเซิร์ฟเวอร์
 * 5. Raw Request Sender (WebSocket) - ส่งชุดคำสั่งแบบดิบในรูปแบบ JSON เพื่อทดสอบ API
 * 6. Trade History (WebSocket) - ดึงและกรองประวัติธุรกรรมกำไร/ขาดทุนย้อนหลังแสดงผลเป็นตารางพร้อมอัปเดตแบบไดนามิก
 * 
 * [ Functions & Methods ]
 * - constructor(els)        : รับอ็อบเจกต์เก็บ Element UI references ทั้งหมด
 * - init()                  : ลงทะเบียน Event Listeners สำหรับปุ่มควบคุมทั้งหมดในหน้าเว็บ
 * - log(tag, msg)           : เขียนรายงานเหตุการณ์พร้อมเวลาและประเภทลงใน Log Panel
 * - setStatus(state)        : เปลี่ยนสีจุดไฟแจ้งเตือนสถานะการเชื่อมต่อ WebSocket
 * - setConnectedUI(status)  : ปรับแต่งการปิด/เปิดใช้งานอินพุตและปุ่มตามสถานะเชื่อมต่อ
 * - listAccounts() (async)  : ยิง GET API ไปยัง Deriv เพื่อดึงและแสดงผลบัญชีทั้งหมด
 * - connect() (async)       : ฟังก์ชันเชื่อมต่อหลัก (ไม่ต้องใช้ parameter - จะอ่านและประเมินโหมดอัตโนมัติจากค่าใน UI)
 * - connectNewPublic() (async) : เชื่อมต่อแบบ New Public WebSocket (ไม่ต้องใช้ parameter - ต่อเข้า wss://api.derivws.com/trading/v1/options/ws/public)
 * - connectPrivateOTP(appId, accountId, token) (async) : เชื่อมต่อแบบระบุตัวตน (ต้องการ parameter: appId [string], accountId [string], token [string])
 * - establishConnection(wsUrl, accountName, isAuthenticated) : ฟังก์ชันย่อยสำหรับเปิด WebSocket และตั้ง Event Listeners (ต้องการ parameter: wsUrl [string], accountName [string], isAuthenticated [boolean])
 * - fetchActiveSymbols()    : ส่งคำสั่งขอรายการสัญลักษณ์สินทรัพย์ (Active Symbols) จากเซิร์ฟเวอร์ (ไม่ต้องใช้ parameter)
 * - populateSymbols(list)   : นำรายการ Symbol จากเซิร์ฟเวอร์มาวาดลงบน Dropdown ของ UI (ต้องการ parameter: list [array])
 * - subscribeTicks(symbol, subscribe) : ส่งคำร้องสตรีมราคาวิ่งเรียลไทม์ หรือขอยกเลิกสตรีม (ต้องการ parameter: symbol [string], subscribe [number 1/0])
 * - fetchCandleHistory(symbol, granularity, start, end, count) : ขอข้อมูลกราฟแท่งเทียนย้อนหลัง (ต้องการ parameter: symbol [string], granularity [number], start [string/null], end [string/null], count [number])
 * - trackOrder(contractId)  : ส่งคำขอสตรีมติดตามความเคลื่อนไหวและกำไร/ขาดทุนของสัญญาเทรดเรียลไทม์ (ต้องการ parameter: contractId [number])
 * - handleOpenContract(poc) : รับข้อมูลสถานะสัญญาล่าสุดและจัดรูปแบบอัปเดตลงบนการ์ด Order Tracker ใน UI (ต้องการ parameter: poc [object])
 * - disconnect()            : ทำการปิดการเชื่อมต่อ WebSocket ที่ใช้งานอยู่
 * - sendProposal(type)      : ส่งคำขอราคาของสัญญาประเภท CALL หรือ PUT ตามค่าใน UI
 * - buyContract()           : ส่งคำสั่งซื้อสัญญา (Buy) ล่าสุดที่เสนอราคามา
 * - sendRaw()               : อ่านข้อความในช่อง Raw Request และส่งไปบน WebSocket
 * - fetchHistory()          : ส่งคำขอดึงข้อมูลประวัติการเทรด (profit_table) แบบย้อนหลัง
 * - renderProfitTable(data) : แปลงวันเวลา คำนวณกำไร/ขาดทุน และสร้างแถวตารางข้อมูลเทรด
 * 
 * [ How to Use / วิธีการเรียกใช้งาน ]
 * 1. นำเข้าไฟล์สคริปต์ในหน้า HTML:
 *    <script src="derivClass.js"></script>
 * 
 * 2. เตรียมอ็อบเจกต์เก็บ Element References (els):
 *    const els = {
 *      lookupAppId: document.getElementById('lookupAppId'),
 *      lookupToken: document.getElementById('lookupToken'),
 *      listAccountsBtn: document.getElementById('listAccountsBtn'),
 *      appId: document.getElementById('appId'),
 *      accountId: document.getElementById('accountId'),
 *      token: document.getElementById('token'),
 *      connectBtn: document.getElementById('connectBtn'),
 *      disconnectBtn: document.getElementById('disconnectBtn'),
 *      clearLogBtn: document.getElementById('clearLogBtn'),
 *      statusDot: document.getElementById('statusDot'),
 *      accountPanel: document.getElementById('accountPanel'),
 *      accLoginid: document.getElementById('accLoginid'),
 *      accWsStatus: document.getElementById('accWsStatus'),
 *      symbol: document.getElementById('symbol'), // หรือ symbolSelect (Dropdown สำหรับเลือกสินทรัพย์)
 *      refreshSymbols: document.getElementById('refreshSymbols'), // ปุ่มกดเพื่อโหลด Symbol ใหม่ (ออปชันเสริม)
 *      durationUnit: document.getElementById('durationUnit'),
 *      duration: document.getElementById('duration'),
 *      stake: document.getElementById('stake'),
 *      proposalCallBtn: document.getElementById('proposalCallBtn'),
 *      proposalPutBtn: document.getElementById('proposalPutBtn'),
 *      proposalResult: document.getElementById('proposalResult'),
 *      propId: document.getElementById('propId'),
 *      propPrice: document.getElementById('propPrice'),
 *      propPayout: document.getElementById('propPayout'),
 *      buyBtn: document.getElementById('buyBtn'),
 *      rawRequest: document.getElementById('rawRequest'),
 *      sendRawBtn: document.getElementById('sendRawBtn'),
 *      historyLimit: document.getElementById('historyLimit'),
 *      fetchHistoryBtn: document.getElementById('fetchHistoryBtn'),
 *      historyTableContainer: document.getElementById('historyTableContainer'),
 *      historyTableBody: document.getElementById('historyTableBody'),
 *      log: document.getElementById('log'),
 *      // ออปชันเพิ่มเติม (ถ้ามี):
 *      connectionType: document.getElementById('connectionType'), // หรือ endpointSelect สำหรับระบุโหมด
 *    };
 * 
 * 3. เรียกสร้าง Instance ของคลาสเพื่อเริ่มต้นใช้งาน:
 *    const app = new DerivAppVerNewAuth(els);
 * 
 * 4. ตัวอย่างการเรียกใช้งานเมธอด/ฟังก์ชันต่างๆ จากคลาส:
 *    - การบันทึกข้อความลง Log Panel ของหน้าเว็บ:
 *      app.log('sys', 'ข้อความระบบ'); // บันทึกข้อความแจ้งเตือนสีเหลือง [SYS]
 *      app.log('err', 'ข้อความแจ้งข้อผิดพลาด'); // บันทึกข้อความสีแดง [ERR]
 * 
 *    - การสั่งงาน API และการเชื่อมต่อ (ปกติถูกเรียกทำงานผ่านปุ่มกดใน UI อัตโนมัติ):
 *      app.listAccounts();       // ค้นหารายการบัญชีทั้งหมด (ขั้นตอนที่ 0)
 *      app.connect();            // ทำการตรวจจับโหมดใน UI หรือกรอกฟิลด์แล้วเลือกเชื่อมต่อ 1 ใน 2 แบบ
 *      app.connectNewPublic();   // หรือสั่งต่อตรงแบบ New Public
 *      app.connectPrivateOTP('1089', 'CR12345', 'token123'); // หรือต่อแบบ OTP เทรดจริง
 *      app.disconnect();         // สั่งตัดการเชื่อมต่อ WebSocket
 *      app.sendProposal('CALL');  // ขอใบเสนอราคาสัญญาประเภท CALL (ขั้นตอนที่ 2)
 *      app.sendProposal('PUT');   // ขอใบเสนอราคาสัญญาประเภท PUT (ขั้นตอนที่ 2)
 *      app.buyContract();         // สั่งซื้อสัญญาล่าสุดที่ขอราคาไว้จริง (ขั้นตอนที่ 2 - ยืนยันสั่งซื้อ)
 *      app.sendRaw();             // ส่งคำสั่ง Raw JSON จากช่องอินพุตไปที่ WebSocket (ขั้นตอนที่ 3)
 *      app.fetchHistory(dateFrom, dateTo); // ดึงข้อมูลประวัติการเทรดตามช่วงวันที่ระบุ (ตัวอย่าง: app.fetchHistory('2026-07-01', '2026-07-20'))
 *                                 // สามารถส่งค่าว่างเพื่อดึงค่าล่าสุดปกติได้ เช่น app.fetchHistory()
 * ============================================================================

 html -->
   Deriv New API Playground - Test Suite Dashboard (test_playground.html)
  =============================================================================
  หน้านี้ทำหน้าที่เป็น Dashboard สำหรับทดสอบการทำงานของคลาสควบคุม API DerivAppVerNewAuth
  (ที่เขียนอยู่ภายในไฟล์ derivClass_V2.js) โดยไม่ใช้ placeholders และใช้ระบบสี/สไตล์ Premium Theme

  [ ส่วนประกอบในหน้าเว็บ (Structure & Sections) ]
  1. คอลัมน์ฝั่งซ้าย (Left Control Panel)
     - ขั้นตอนที่ 1: ตั้งค่าการเชื่อมต่อ (Connection Setup) เพื่อเลือกเชื่อมต่อ:
       * Private (Authenticated via OTP): เชื่อมต่อแบบส่วนตัวสำหรับส่งคำสั่งเทรด (ต้องการ App ID, Account ID, API Token)
       * New Public: เชื่อมต่อดึงข้อมูลตลาดสาธารณะแบบไม่ต้องระบุสิทธิ์ใช้งานใดๆ (ไม่ต้องใช้ App ID/Token)
     - ขั้นตอนที่ 2: ขอใบเสนอราคา & สั่งซื้อสัญญา (Contract Proposal & Buy) - สำหรับส่งคำขอสัญญา CALL/PUT
     - ระบบติดตามคำสั่งซื้อเรียลไทม์ (Step 2.1: Real-time Order Tracker) - แสดงข้อมูลราคาเข้าซื้อ, ราคาปัจจุบัน และยอดกำไร/ขาดทุนสดเมื่อทำรายการสำเร็จ
     - ขั้นตอนที่ 2.5: ข้อมูลราคา Ticks เรียลไทม์ (Tick Data Stream) - สมัครรับข้อมูลราคาวิ่งสดของสินทรัพย์ที่เลือก
  2. คอลัมน์ฝั่งขวา (Right Control Panel)
     - ขั้นตอนที่ 0: ค้นหารายการบัญชี (Discover Accounts) - ดึงรายชื่อบัญชีเทรดผ่าน REST API
     - ขั้นตอนที่ 3: ส่งข้อมูล WebSocket คำสั่งแบบ Raw JSON
     - ขั้นตอนที่ 4: ตารางประวัติธุรกรรม (Trade History / profit_table)
     - ขั้นตอนที่ 4.5: ตารางประวัติราคาแท่งเทียน (Candlestick History / OHLC)
     - กล่องประวัติกิจกรรม (Console Logs Panel) - แสดง Logs การส่ง/รับข้อมูลทุกขั้นตอน

  [ คำแนะนำการทดสอบระบบเชื่อมต่อ (Recommended Connection Guide) ]
  - การขอข้อมูลตลาดสาธารณะ (ขอคู่เงิน Asset List, ราคา Ticks วิ่งสด, ประวัติแท่งเทียน):
    * แนะนำให้เชื่อมด้วยโหมด "New Public" เพราะไม่ต้องใช้ App ID หรือ API Token ในการยืนยันตัวตน มีความเบาและปลอดภัยสูง
  - การทำธุรกรรม (ส่งคำสั่งซื้อ Order, ขอใบเสนอราคา Proposal, ติดตามสถานะคำสั่งซื้อสด, ดึงประวัติธุรกรรม):
    * จำเป็นต้องเชื่อมด้วยโหมด "Private (Authenticated)" โดยกรอกข้อมูล App ID, Account ID และ API Token ที่มีสิทธิ์ขอบเขต "trade" เสมอ
