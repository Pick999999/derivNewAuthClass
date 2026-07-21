
การสนทนากับ Gemini
ฉันจะนำ js code ของฉันไปเก็บ และเรียกใช้ในแบบ <script src="https://cdn.jsdelivr.net/gh/Pick999999/PKIndicator@main/my-trading-lib/indicators.js"></script> ได้อย่างไร

การนำ JavaScript ของคุณไปเก็บไว้บน GitHub และดึงมาใช้งานผ่าน CDN ของ jsDelivr ในรูปแบบที่คุณต้องการ ([https://cdn.jsdelivr.net/gh/Pick999999/PKIndicator@main/my-trading-lib/indicators.js](https://cdn.jsdelivr.net/gh/Pick999999/PKIndicator@main/my-trading-lib/indicators.js)) สามารถทำได้ตามขั้นตอนดังนี้ครับ:

ขั้นตอนที่ 1: สร้าง Repository บน GitHub
เข้าไปที่เว็บไซต์ GitHub และทำการ Login ให้เรียบร้อย

สร้าง Repository ใหม่โดยคลิกที่ปุ่ม New (หรือเครื่องหมาย + มุมบนขวา)

ตั้งชื่อ Repository ว่า PKIndicator (ให้ตรงกับลิงก์ที่คุณต้องการ)

ตั้งค่าเป็น Public (จำเป็นต้องเป็น Public เท่านั้น jsDelivr ถึงจะดึงไฟล์ไปใช้ได้)

ติ๊กถูกที่ Add a README file (เพื่อให้มี Branch หลักเกิดขึ้นมา) แล้วคลิก Create repository

ขั้นตอนที่ 2: สร้างโฟลเดอร์และอัปโหลดไฟล์ JavaScript
เมื่อสร้าง Repository เสร็จแล้ว ให้สร้างโครงสร้างโฟลเดอร์และไฟล์ตามพาธที่คุณต้องการ:

ภายใน Repository ของคุณ ให้คลิกที่ปุ่ม Add file -> Create new file

ในช่องตั้งชื่อไฟล์ ให้พิมพ์ชื่อโฟลเดอร์และไฟล์ตามโครงสร้าง ดังนี้:
my-trading-lib/indicators.js
(การพิมพ์ชื่อแบบนี้ GitHub จะสร้างโฟลเดอร์ my-trading-lib ให้ ภายในมีไฟล์ indicators.js โดยอัตโนมัติ)

นำโค้ด JavaScript (เช่น โค้ดอินดิเคเตอร์เทรดของคุณ) ไปวางในช่องแก้ไขโค้ด

คลิกปุ่ม Commit changes... ด้านขวาบนเพื่อบันทึกไฟล์ลงใน Branch หลัก (ค่าเริ่มต้นมักจะเป็น main)

ขั้นตอนที่ 3: เรียกใช้งานผ่าน jsDelivr CDN
เมื่อคุณอัปโหลดไฟล์ขึ้น GitHub สำเร็จแล้ว โครงสร้างลิงก์ของ jsDelivr จะเชื่อมโยงอัตโนมัติตามรูปแบบนี้:

HTML
<script src="https://cdn.jsdelivr.net/gh/Pick999999/PKIndicator@main/my-trading-lib/indicators.js"></script>
รูปแบบโครงสร้างของลิงก์ jsDelivr สำหรับ GitHub:

[https://cdn.jsdelivr.net/gh/](https://cdn.jsdelivr.net/gh/) (ระบุว่าจะดึงจาก GitHub)

[ชื่อผู้ใช้ GitHub]/[ชื่อ Repository] → Pick999999/PKIndicator

@main (ระบุ Branch ที่ต้องการใช้ ในที่นี้คือ main)

/my-trading-lib/indicators.js (ระบุตำแหน่งและชื่อไฟล์ของคุณใน Repository)

คุณสามารถนำแท็ก <script> นี้ไปใส่ใน HTML หรือโปรแกรมเทรด (เช่น TradingView Pine / WebView) เพื่อเรียกใช้งานโค้ดของคุณได้ทันทีครับ

แปลง ให้เป็น md สำหรับบันทึกเป็น readme.md  * ============================================================================

 * DerivAppVerNewAuth Class (derivClass.js)

 * ============================================================================

 * คลาสสำหรับควบคุม UI และติดต่อสื่อสารกับเซิร์ฟเวอร์ Deriv (ผ่าน REST และ WebSocket)

 *

 * [ Features ]

 * 1. Discover Accounts (REST) - ค้นหารายการบัญชีทั้งหมดภายใต้ Token และ App ID

 * 2. Connect & Auth via OTP (REST + WebSocket) - ดึง WebSocket URL ส่วนตัวผ่าน OTP

 *    ทำให้เชื่อมต่อ WebSocket แล้วทำธุรกรรมได้ทันที (ไม่ต้องส่งข้อความ authorize ซ้ำ)

 * 3. Contract Proposals (WebSocket) - ขอใบเสนอราคาและผลตอบแทนสำหรับสัญญา CALL/PUT

 * 4. Contract Purchase (WebSocket) - ซื้อสัญญาที่ระบุ (Buy Order) ไปยังเซิร์ฟเวอร์จริง

 * 5. Raw Request Sender (WebSocket) - ส่งชุดคำสั่งแบบดิบในรูปแบบ JSON เพื่อทดสอบ API

 * 6. Trade History (WebSocket) - ดึงและกรองประวัติการเทรดย้อนหลัง แสดงผลเป็นตารางสวยงาม

 *    พร้อมคำนวณกำไร/ขาดทุนแบบไดนามิก และแสดงยอด Payout

 *

 * [ Functions & Methods ]

 * - constructor(els)        : รับอ็อบเจกต์เก็บ Element UI references ทั้งหมด

 * - init()                  : ลงทะเบียน Event Listeners สำหรับปุ่มควบคุมทั้งหมดในหน้าเว็บ

 * - log(tag, msg)           : เขียนรายงานเหตุการณ์พร้อมเวลาและประเภทลงใน Log Panel

 * - setStatus(state)        : เปลี่ยนสีจุดไฟแจ้งเตือนสถานะการเชื่อมต่อ WebSocket

 * - setConnectedUI(status)  : ปรับแต่งการปิด/เปิดใช้งานอินพุตและปุ่มตามสถานะเชื่อมต่อ

 * - listAccounts() (async)  : ยิง GET API ไปยัง Deriv เพื่อดึงและแสดงผลบัญชีทั้งหมด

 * - connect() (async)       : ยิง POST API ขอ OTP แล้วเชื่อมต่อและตั้งค่า WebSocket Listener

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

 *      symbol: document.getElementById('symbol'),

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

 *      app.connect();            // ขอ OTP และเริ่มเชื่อมต่อ WebSocket (ขั้นตอนที่ 1)

 *      app.disconnect();         // สั่งตัดการเชื่อมต่อ WebSocket

 *      app.sendProposal('CALL');  // ขอใบเสนอราคาสัญญาประเภท CALL (ขั้นตอนที่ 2)

 *      app.sendProposal('PUT');   // ขอใบเสนอราคาสัญญาประเภท PUT (ขั้นตอนที่ 2)

 *      app.buyContract();         // สั่งซื้อสัญญาล่าสุดที่ขอราคาไว้จริง (ขั้นตอนที่ 2 - ยืนยันสั่งซื้อ)

 *      app.sendRaw();             // ส่งคำสั่ง Raw JSON จากช่องอินพุตไปที่ WebSocket (ขั้นตอนที่ 3)

 *      app.fetchHistory(dateFrom, dateTo); // ดึงข้อมูลประวัติการเทรดตามช่วงวันที่ระบุ (ตัวอย่าง: app.fetchHistory('2026-07-01', '2026-07-20'))

 *                                 // สามารถส่งค่าว่างเพื่อดึงค่าล่าสุดปกติได้ เช่น app.fetchHistory()

 * ============================================================================

2. เตรียมอ็อบเจกต์เก็บ Element References (els):
JavaScript
const els = {
  lookupAppId: document.getElementById('lookupAppId'),
  lookupToken: document.getElementById('lookupToken'),
  listAccountsBtn: document.getElementById('listAccountsBtn'),
  appId: document.getElementById('appId'),
  accountId: document.getElementById('accountId'),
  token: document.getElementById('token'),
  connectBtn: document.getElementById('connectBtn'),
  disconnectBtn: document.getElementById('disconnectBtn'),
  clearLogBtn: document.getElementById('clearLogBtn'),
  statusDot: document.getElementById('statusDot'),
  accountPanel: document.getElementById('accountPanel'),
  accLoginid: document.getElementById('accLoginid'),
  accWsStatus: document.getElementById('accWsStatus'),
  symbol: document.getElementById('symbol'),
  durationUnit: document.getElementById('durationUnit'),
  duration: document.getElementById('duration'),
  stake: document.getElementById('stake'),
  proposalCallBtn: document.getElementById('proposalCallBtn'),
  proposalPutBtn: document.getElementById('proposalPutBtn'),
  proposalResult: document.getElementById('proposalResult'),
  propId: document.getElementById('propId'),
  propPrice: document.getElementById('propPrice'),
  propPayout: document.getElementById('propPayout'),
  buyBtn: document.getElementById('buyBtn'),
  rawRequest: document.getElementById('rawRequest'),
  sendRawBtn: document.getElementById('sendRawBtn'),
  historyLimit: document.getElementById('historyLimit'),
  fetchHistoryBtn: document.getElementById('fetchHistoryBtn'),
  historyTableContainer: document.getElementById('historyTableContainer'),
  historyTableBody: document.getElementById('historyTableBody'),
  log: document.getElementById('log'),
};
3. เรียกสร้าง Instance ของคลาสเพื่อเริ่มต้นใช้งาน:
JavaScript
const app = new DerivAppVerNewAuth(els);
4. ตัวอย่างการเรียกใช้งานเมธอด/ฟังก์ชันต่างๆ จากคลาส:
การบันทึกข้อความลง Log Panel ของหน้าเว็บ:

JavaScript
app.log('sys', 'ข้อความระบบ'); // บันทึกข้อความแจ้งเตือนสีเหลือง [SYS]
app.log('err', 'ข้อความแจ้งข้อผิดพลาด'); // บันทึกข้อความสีแดง [ERR]
การสั่งงาน API และการเชื่อมต่อ (ปกติถูกเรียกทำงานผ่านปุ่มกดใน UI อัตโนมัติ):

JavaScript
app.listAccounts();                  // ค้นหารายการบัญชีทั้งหมด (ขั้นตอนที่ 0)
app.connect();                       // ขอ OTP และเริ่มเชื่อมต่อ WebSocket (ขั้นตอนที่ 1)
app.disconnect();                    // สั่งตัดการเชื่อมต่อ WebSocket
app.sendProposal('CALL');            // ขอใบเสนอราคาสัญญาประเภท CALL (ขั้นตอนที่ 2)
app.sendProposal('PUT');             // ขอใบเสนอราคาสัญญาประเภท PUT (ขั้นตอนที่ 2)
app.buyContract();                   // สั่งซื้อสัญญาล่าสุดที่ขอราคาไว้จริง (ขั้นตอนที่ 2 - ยืนยันสั่งซื้อ)
app.sendRaw();                       // ส่งคำสั่ง Raw JSON จากช่องอินพุตไปที่ WebSocket (ขั้นตอนที่ 3)
app.fetchHistory('2026-07-01', '2026-07-20'); // ดึงข้อมูลประวัติการเทรดตามช่วงวันที่ระบุ
                                     // สามารถส่งค่าว่างเพื่อดึงค่าล่าสุดปกติได้ เช่น app.fetchHistory()
"""

with open("README.md", "w", encoding="utf-8") as f:
f.write(content)
print("README.md generated successfully.")


```text?code_stdout&code_event_index=1
README.md generated successfully.

แปลงโค้ดคอมเมนต์ของคุณให้อยู่ในรูปแบบ Markdown สำหรับบันทึกเป็นไฟล์ README.md เรียบร้อยแล้วครับ คุณสามารถคัดลอกข้อความด้านล่างนี้ไปใช้ หรือนำไฟล์ที่ระบบสร้างให้ไปวางในโปรเจกต์ของคุณได้เลยครับ

your Markdown file is ready
ไอคอน MD
README
 MD 
เปิดอยู่

Markdown
# DerivAppVerNewAuth Class (`derivClass.js`)

คลาสสำหรับควบคุม UI และติดต่อสื่อสารกับเซิร์ฟเวอร์ Deriv (ผ่าน REST และ WebSocket)

## Features

1. **Discover Accounts (REST)** - ค้นหารายการบัญชีทั้งหมดภายใต้ Token และ App ID
2. **Connect & Auth via OTP (REST + WebSocket)** - ดึง WebSocket URL ส่วนตัวผ่าน OTP ทำให้เชื่อมต่อ WebSocket แล้วทำธุรกรรมได้ทันที (ไม่ต้องส่งข้อความ authorize ซ้ำ)
3. **Contract Proposals (WebSocket)** - ขอใบเสนอราคาและผลตอบแทนสำหรับสัญญา CALL/PUT
4. **Contract Purchase (WebSocket)** - ซื้อสัญญาที่ระบุ (Buy Order) ไปยังเซิร์ฟเวอร์จริง
5. **Raw Request Sender (WebSocket)** - ส่งชุดคำสั่งแบบดิบในรูปแบบ JSON เพื่อทดสอบ API
6. **Trade History (WebSocket)** - ดึงและกรองประวัติการเทรดย้อนหลัง แสดงผลเป็นตารางสวยงาม พร้อมคำนวณกำไร/ขาดทุนแบบไดนามิก และแสดงยอด Payout

---

## Functions & Methods

- `constructor(els)` : รับอ็อบเจกต์เก็บ Element UI references ทั้งหมด
- `init()` : ลงทะเบียน Event Listeners สำหรับปุ่มควบคุมทั้งหมดในหน้าเว็บ
- `log(tag, msg)` : เขียนรายงานเหตุการณ์พร้อมเวลาและประเภทลงใน Log Panel
- `setStatus(state)` : เปลี่ยนสีจุดไฟแจ้งเตือนสถานะการเชื่อมต่อ WebSocket
- `setConnectedUI(status)` : ปรับแต่งการปิด/เปิดใช้งานอินพุตและปุ่มตามสถานะเชื่อมต่อ
- `listAccounts()` *(async)* : ยิง GET API ไปยัง Deriv เพื่อดึงและแสดงผลบัญชีทั้งหมด
- `connect()` *(async)* : ยิง POST API ขอ OTP แล้วเชื่อมต่อและตั้งค่า WebSocket Listener
- `disconnect()` : ทำการปิดการเชื่อมต่อ WebSocket ที่ใช้งานอยู่
- `sendProposal(type)` : ส่งคำขอราคาของสัญญาประเภท CALL หรือ PUT ตามค่าใน UI
- `buyContract()` : ส่งคำสั่งซื้อสัญญา (Buy) ล่าสุดที่เสนอราคามา
- `sendRaw()` : อ่านข้อความในช่อง Raw Request และส่งไปบน WebSocket
- `fetchHistory()` : ส่งคำขอดึงข้อมูลประวัติการเทรด (`profit_table`) แบบย้อนหลัง
- `renderProfitTable(data)` : แปลงวันเวลา คำนวณกำไร/ขาดทุน และสร้างแถวตารางข้อมูลเทรด

---

## How to Use / วิธีการเรียกใช้งาน

### 1. นำเข้าไฟล์สคริปต์ในหน้า HTML:
```html
<script src="derivClass.js"></script>
2. เตรียมอ็อบเจกต์เก็บ Element References (els):
JavaScript
const els = {
  lookupAppId: document.getElementById('lookupAppId'),
  lookupToken: document.getElementById('lookupToken'),
  listAccountsBtn: document.getElementById('listAccountsBtn'),
  appId: document.getElementById('appId'),
  accountId: document.getElementById('accountId'),
  token: document.getElementById('token'),
  connectBtn: document.getElementById('connectBtn'),
  disconnectBtn: document.getElementById('disconnectBtn'),
  clearLogBtn: document.getElementById('clearLogBtn'),
  statusDot: document.getElementById('statusDot'),
  accountPanel: document.getElementById('accountPanel'),
  accLoginid: document.getElementById('accLoginid'),
  accWsStatus: document.getElementById('accWsStatus'),
  symbol: document.getElementById('symbol'),
  durationUnit: document.getElementById('durationUnit'),
  duration: document.getElementById('duration'),
  stake: document.getElementById('stake'),
  proposalCallBtn: document.getElementById('proposalCallBtn'),
  proposalPutBtn: document.getElementById('proposalPutBtn'),
  proposalResult: document.getElementById('proposalResult'),
  propId: document.getElementById('propId'),
  propPrice: document.getElementById('propPrice'),
  propPayout: document.getElementById('propPayout'),
  buyBtn: document.getElementById('buyBtn'),
  rawRequest: document.getElementById('rawRequest'),
  sendRawBtn: document.getElementById('sendRawBtn'),
  historyLimit: document.getElementById('historyLimit'),
  fetchHistoryBtn: document.getElementById('fetchHistoryBtn'),
  historyTableContainer: document.getElementById('historyTableContainer'),
  historyTableBody: document.getElementById('historyTableBody'),
  log: document.getElementById('log'),
};
3. เรียกสร้าง Instance ของคลาสเพื่อเริ่มต้นใช้งาน:
JavaScript
const app = new DerivAppVerNewAuth(els);
4. ตัวอย่างการเรียกใช้งานเมธอด/ฟังก์ชันต่างๆ จากคลาส:
การบันทึกข้อความลง Log Panel ของหน้าเว็บ:

JavaScript
app.log('sys', 'ข้อความระบบ'); // บันทึกข้อความแจ้งเตือนสีเหลือง [SYS]
app.log('err', 'ข้อความแจ้งข้อผิดพลาด'); // บันทึกข้อความสีแดง [ERR]
การสั่งงาน API และการเชื่อมต่อ (ปกติถูกเรียกทำงานผ่านปุ่มกดใน UI อัตโนมัติ):

JavaScript
app.listAccounts();                  // ค้นหารายการบัญชีทั้งหมด (ขั้นตอนที่ 0)
app.connect();                       // ขอ OTP และเริ่มเชื่อมต่อ WebSocket (ขั้นตอนที่ 1)
app.disconnect();                    // สั่งตัดการเชื่อมต่อ WebSocket
app.sendProposal('CALL');            // ขอใบเสนอราคาสัญญาประเภท CALL (ขั้นตอนที่ 2)
app.sendProposal('PUT');             // ขอใบเสนอราคาสัญญาประเภท PUT (ขั้นตอนที่ 2)
app.buyContract();                   // สั่งซื้อสัญญาล่าสุดที่ขอราคาไว้จริง (ขั้นตอนที่ 2 - ยืนยันสั่งซื้อ)
app.sendRaw();                       // ส่งคำสั่ง Raw JSON จากช่องอินพุตไปที่ WebSocket (ขั้นตอนที่ 3)
app.fetchHistory('2026-07-01', '2026-07-20'); // ดึงข้อมูลประวัติการเทรดตามช่วงวันที่ระบุ
                                     // สามารถส่งค่าว่างเพื่อดึงค่าล่าสุดปกติได้ เช่น app.fetchHistory()



Gemini เป็น AI และอาจทำผิดพลาดได้

# DerivAppVerNewAuth Class (`derivClass.js`)

คลาสสำหรับควบคุม UI และติดต่อสื่อสารกับเซิร์ฟเวอร์ Deriv (ผ่าน REST และ WebSocket)

## Features

1. **Discover Accounts (REST)** - ค้นหารายการบัญชีทั้งหมดภายใต้ Token และ App ID
2. **Connect & Auth via OTP (REST + WebSocket)** - ดึง WebSocket URL ส่วนตัวผ่าน OTP ทำให้เชื่อมต่อ WebSocket แล้วทำธุรกรรมได้ทันที (ไม่ต้องส่งข้อความ authorize ซ้ำ)
3. **Contract Proposals (WebSocket)** - ขอใบเสนอราคาและผลตอบแทนสำหรับสัญญา CALL/PUT
4. **Contract Purchase (WebSocket)** - ซื้อสัญญาที่ระบุ (Buy Order) ไปยังเซิร์ฟเวอร์จริง
5. **Raw Request Sender (WebSocket)** - ส่งชุดคำสั่งแบบดิบในรูปแบบ JSON เพื่อทดสอบ API
6. **Trade History (WebSocket)** - ดึงและกรองประวัติการเทรดย้อนหลัง แสดงผลเป็นตารางสวยงาม พร้อมคำนวณกำไร/ขาดทุนแบบไดนามิก และแสดงยอด Payout

---

## Functions & Methods

- `constructor(els)` : รับอ็อบเจกต์เก็บ Element UI references ทั้งหมด
- `init()` : ลงทะเบียน Event Listeners สำหรับปุ่มควบคุมทั้งหมดในหน้าเว็บ
- `log(tag, msg)` : เขียนรายงานเหตุการณ์พร้อมเวลาและประเภทลงใน Log Panel
- `setStatus(state)` : เปลี่ยนสีจุดไฟแจ้งเตือนสถานะการเชื่อมต่อ WebSocket
- `setConnectedUI(status)` : ปรับแต่งการปิด/เปิดใช้งานอินพุตและปุ่มตามสถานะเชื่อมต่อ
- `listAccounts()` *(async)* : ยิง GET API ไปยัง Deriv เพื่อดึงและแสดงผลบัญชีทั้งหมด
- `connect()` *(async)* : ยิง POST API ขอ OTP แล้วเชื่อมต่อและตั้งค่า WebSocket Listener
- `disconnect()` : ทำการปิดการเชื่อมต่อ WebSocket ที่ใช้งานอยู่
- `sendProposal(type)` : ส่งคำขอราคาของสัญญาประเภท CALL หรือ PUT ตามค่าใน UI
- `buyContract()` : ส่งคำสั่งซื้อสัญญา (Buy) ล่าสุดที่เสนอราคามา
- `sendRaw()` : อ่านข้อความในช่อง Raw Request และส่งไปบน WebSocket
- `fetchHistory()` : ส่งคำขอดึงข้อมูลประวัติการเทรด (`profit_table`) แบบย้อนหลัง
- `renderProfitTable(data)` : แปลงวันเวลา คำนวณกำไร/ขาดทุน และสร้างแถวตารางข้อมูลเทรด

---

## How to Use / วิธีการเรียกใช้งาน

### 1. นำเข้าไฟล์สคริปต์ในหน้า HTML:
```html
<script src="derivClass.js"></script>
```

### 2. เตรียมอ็อบเจกต์เก็บ Element References (`els`):
```javascript
const els = {
  lookupAppId: document.getElementById('lookupAppId'),
  lookupToken: document.getElementById('lookupToken'),
  listAccountsBtn: document.getElementById('listAccountsBtn'),
  appId: document.getElementById('appId'),
  accountId: document.getElementById('accountId'),
  token: document.getElementById('token'),
  connectBtn: document.getElementById('connectBtn'),
  disconnectBtn: document.getElementById('disconnectBtn'),
  clearLogBtn: document.getElementById('clearLogBtn'),
  statusDot: document.getElementById('statusDot'),
  accountPanel: document.getElementById('accountPanel'),
  accLoginid: document.getElementById('accLoginid'),
  accWsStatus: document.getElementById('accWsStatus'),
  symbol: document.getElementById('symbol'),
  durationUnit: document.getElementById('durationUnit'),
  duration: document.getElementById('duration'),
  stake: document.getElementById('stake'),
  proposalCallBtn: document.getElementById('proposalCallBtn'),
  proposalPutBtn: document.getElementById('proposalPutBtn'),
  proposalResult: document.getElementById('proposalResult'),
  propId: document.getElementById('propId'),
  propPrice: document.getElementById('propPrice'),
  propPayout: document.getElementById('propPayout'),
  buyBtn: document.getElementById('buyBtn'),
  rawRequest: document.getElementById('rawRequest'),
  sendRawBtn: document.getElementById('sendRawBtn'),
  historyLimit: document.getElementById('historyLimit'),
  fetchHistoryBtn: document.getElementById('fetchHistoryBtn'),
  historyTableContainer: document.getElementById('historyTableContainer'),
  historyTableBody: document.getElementById('historyTableBody'),
  log: document.getElementById('log'),
};
```

### 3. เรียกสร้าง Instance ของคลาสเพื่อเริ่มต้นใช้งาน:
```javascript
const app = new DerivAppVerNewAuth(els);
```

### 4. ตัวอย่างการเรียกใช้งานเมธอด/ฟังก์ชันต่างๆ จากคลาส:

- **การบันทึกข้อความลง Log Panel ของหน้าเว็บ:**
  ```javascript
  app.log('sys', 'ข้อความระบบ'); // บันทึกข้อความแจ้งเตือนสีเหลือง [SYS]
  app.log('err', 'ข้อความแจ้งข้อผิดพลาด'); // บันทึกข้อความสีแดง [ERR]
  ```

- **การสั่งงาน API และการเชื่อมต่อ** *(ปกติถูกเรียกทำงานผ่านปุ่มกดใน UI อัตโนมัติ)*:
  ```javascript
  app.listAccounts();                  // ค้นหารายการบัญชีทั้งหมด (ขั้นตอนที่ 0)
  app.connect();                       // ขอ OTP และเริ่มเชื่อมต่อ WebSocket (ขั้นตอนที่ 1)
  app.disconnect();                    // สั่งตัดการเชื่อมต่อ WebSocket
  app.sendProposal('CALL');            // ขอใบเสนอราคาสัญญาประเภท CALL (ขั้นตอนที่ 2)
  app.sendProposal('PUT');             // ขอใบเสนอราคาสัญญาประเภท PUT (ขั้นตอนที่ 2)
  app.buyContract();                   // สั่งซื้อสัญญาล่าสุดที่ขอราคาไว้จริง (ขั้นตอนที่ 2 - ยืนยันสั่งซื้อ)
  app.sendRaw();                       // ส่งคำสั่ง Raw JSON จากช่องอินพุตไปที่ WebSocket (ขั้นตอนที่ 3)
  app.fetchHistory('2026-07-01', '2026-07-20'); // ดึงข้อมูลประวัติการเทรดตามช่วงวันที่ระบุ
                                       // สามารถส่งค่าว่างเพื่อดึงค่าล่าสุดปกติได้ เช่น app.fetchHistory()
  ```
README.md
กำลังแสดง README.md
