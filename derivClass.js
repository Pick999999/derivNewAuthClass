/**
 * ============================================================================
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
 */

class DerivAppVerNewAuth {
  constructor(els) {
    this.els = els;
    this.ws = null;
    this.lastProposal = null;
    this.init();
  }

  log(tag, msg) {
    const time = new Date().toLocaleTimeString('th-TH', { hour12: false });
    const line = document.createElement('div');
    line.className = 'log-line';
    line.innerHTML = `<span class="log-time">${time}</span><span class="log-tag ${tag}">${tag.toUpperCase()}</span><span class="log-msg"></span>`;
    line.querySelector('.log-msg').textContent = msg;
    this.els.log.appendChild(line);
    this.els.log.scrollTop = this.els.log.scrollHeight;
  }

  setStatus(state) {
    this.els.statusDot.className = 'status-dot' + (state ? ' ' + state : '');
  }

  setConnectedUI(connected) {
    this.els.connectBtn.disabled = connected;
    this.els.disconnectBtn.disabled = !connected;
    this.els.proposalCallBtn.disabled = !connected;
    this.els.proposalPutBtn.disabled = !connected;
    this.els.sendRawBtn.disabled = !connected;
    this.els.fetchHistoryBtn.disabled = !connected;
    this.els.appId.disabled = connected;
    this.els.accountId.disabled = connected;
    this.els.token.disabled = connected;
    if (!connected) {
      this.els.accountPanel.style.display = 'none';
      this.els.proposalResult.style.display = 'none';
      this.els.buyBtn.disabled = true;
      this.lastProposal = null;
      this.els.historyTableContainer.style.display = 'none';
      this.els.historyTableBody.innerHTML = '';
    }
  }

  init() {
    // Set default dates to today's date with time limits (00:05:00 - 23:59:00)
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    if (this.els.historyDateFrom) this.els.historyDateFrom.value = `${todayStr}T00:05`;
    if (this.els.historyDateTo) this.els.historyDateTo.value = `${todayStr}T23:59`;

    // Step 0: List accounts
    this.els.listAccountsBtn.addEventListener('click', () => this.listAccounts());

    // Step 1: Connect via OTP
    this.els.connectBtn.addEventListener('click', () => this.connect());
    this.els.disconnectBtn.addEventListener('click', () => this.disconnect());
    this.els.clearLogBtn.addEventListener('click', () => { this.els.log.innerHTML = ''; });

    // Step 2: Proposals & Buying
    this.els.proposalCallBtn.addEventListener('click', () => this.sendProposal('CALL'));
    this.els.proposalPutBtn.addEventListener('click', () => this.sendProposal('PUT'));
    this.els.buyBtn.addEventListener('click', () => this.buyContract());

    // Step 3: Raw requests
    this.els.sendRawBtn.addEventListener('click', () => this.sendRaw());

    // Step 4: Trade History
    this.els.fetchHistoryBtn.addEventListener('click', () => {
      const dateFrom = this.els.historyDateFrom ? this.els.historyDateFrom.value : null;
      const dateTo = this.els.historyDateTo ? this.els.historyDateTo.value : null;
      this.fetchHistory(dateFrom || null, dateTo || null);
    });

    this.log('sys', 'พร้อมใช้งาน — เริ่มจากขั้นตอนที่ 0 (หา Account ID) หรือข้ามไปขั้นตอนที่ 1 ถ้ารู้ Account ID แล้ว');
  }

  async listAccounts() {
    const appId = this.els.lookupAppId.value.trim();
    const token = this.els.lookupToken.value.trim();
    if (!appId || !token) {
      this.log('err', 'ใส่ App ID และ Token ในส่วน "หา Account ID" ก่อน');
      return;
    }
    this.log('sys', 'กำลังเรียก GET /trading/v1/options/accounts ...');
    try {
      const res = await fetch('https://api.derivws.com/trading/v1/options/accounts', {
        headers: {
          'Deriv-App-ID': appId,
          'Authorization': 'Bearer ' + token,
        },
      });
      const json = await res.json();
      this.log(res.ok ? 'recv' : 'err', JSON.stringify(json, null, 2));
      if (res.ok && json.data) {
        const accounts = Array.isArray(json.data) ? json.data : [json.data];
        accounts.forEach(acc => {
          this.log('sys', `พบบัญชี: ${acc.account_id} — ${acc.account_type} — ${acc.balance} ${acc.currency}`);
        });
        if (accounts.length > 0) {
          this.els.accountId.value = accounts[0].account_id;
          this.els.appId.value = appId;
          this.els.token.value = token;
          this.log('sys', `กรอก Account ID (${accounts[0].account_id}) ให้อัตโนมัติในขั้นตอนที่ 1 แล้ว`);
        }
      }
    } catch (e) {
      this.log('err', 'เรียก API ไม่สำเร็จ: ' + e.message + ' (อาจติด CORS หรือ network — เช็ค console ของเบราว์เซอร์ด้วย)');
    }
  }

  async connect() {
    const appId = this.els.appId.value.trim();
    const accountId = this.els.accountId.value.trim();
    const token = this.els.token.value.trim();

    if (!appId || !accountId || !token) {
      this.log('err', 'กรุณาใส่ App ID, Account ID และ Token ให้ครบ');
      return;
    }

    this.setStatus('connecting');
    this.log('sys', `กำลังขอ OTP สำหรับบัญชี ${accountId} ...`);

    try {
      const otpRes = await fetch(`https://api.derivws.com/trading/v1/options/accounts/${accountId}/otp`, {
        method: 'POST',
        headers: {
          'Deriv-App-ID': appId,
          'Authorization': 'Bearer ' + token,
        },
      });
      const otpJson = await otpRes.json();
      this.log(otpRes.ok ? 'recv' : 'err', JSON.stringify(otpJson, null, 2));

      if (!otpRes.ok || !otpJson.data || !otpJson.data.url) {
        this.log('err', 'ขอ OTP ไม่สำเร็จ — เช็ค App ID / Account ID / Token / scope (ต้องมี "trade")');
        this.setStatus('');
        return;
      }

      const wsUrl = otpJson.data.url;
      this.log('sys', `ได้ WebSocket URL แล้ว กำลังเชื่อมต่อ ...`);

      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        this.setStatus('connected');
        this.setConnectedUI(true);
        this.els.accountPanel.style.display = 'block';
        this.els.accLoginid.textContent = accountId;
        this.els.accWsStatus.textContent = 'Connected';
        this.log('sys', `เชื่อมต่อสำเร็จ — Account ID: ${accountId} (ไม่ต้องส่ง authorize message อีก เพราะ OTP auth ให้แล้ว)`);
      };

      this.ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        this.log('recv', event.data);

        if (data.error || (data.errors && data.errors.length)) {
          const errMsg = data.error ? data.error.message : data.errors[0].message;
          this.log('err', errMsg);
          return;
        }

        switch (data.msg_type) {
          case 'proposal':
            this.lastProposal = { id: data.proposal.id, price: data.proposal.ask_price };
            this.els.proposalResult.style.display = 'grid';
            this.els.propId.textContent = data.proposal.id;
            this.els.propPrice.textContent = data.proposal.ask_price;
            this.els.propPayout.textContent = data.proposal.payout ?? '—';
            this.els.buyBtn.disabled = false;
            break;
          case 'buy':
            this.log('sys', `ซื้อสำเร็จ! Contract ID: ${data.buy.contract_id}`);
            break;
          case 'profit_table':
            this.renderProfitTable(data.profit_table);
            break;
          case 'ping':
            this.log('sys', 'pong received');
            break;
        }
      };

      this.ws.onerror = () => {
        this.log('err', 'WebSocket error หลังเชื่อมต่อ — เช็ค network หรือ OTP หมดอายุ (OTP ใช้ได้ครั้งเดียว/ระยะสั้นมาก)');
        this.setStatus('');
      };

      this.ws.onclose = () => {
        this.log('sys', 'การเชื่อมต่อถูกปิด');
        this.setStatus('');
        this.setConnectedUI(false);
        this.ws = null;
      };

    } catch (e) {
      this.log('err', 'เกิดข้อผิดพลาด: ' + e.message + ' (อาจติด CORS — ถ้าเว็บของคุณเรียกได้ปกติ ให้เช็คว่ามี Access-Control-Allow-Origin header จาก server ไหม)');
      this.setStatus('');
    }
  }

  disconnect() {
    if (this.ws) this.ws.close();
  }

  sendProposal(contractType) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const req = {
      proposal: 1,
      subscribe: 1,
      amount: Number(this.els.stake.value),
      basis: 'stake',
      contract_type: contractType,
      currency: 'USD',
      duration: Number(this.els.duration.value),
      duration_unit: this.els.durationUnit.value,
      symbol: this.els.symbol.value,
    };
    this.ws.send(JSON.stringify(req));
    this.log('send', JSON.stringify(req));
  }

  buyContract() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.lastProposal) return;
    const confirmed = confirm(`ยืนยันซื้อสัญญาราคา ${this.lastProposal.price} USD จริงหรือไม่?\nการกดตกลงจะส่งคำสั่งซื้อจริงไปยัง Deriv ทันที`);
    if (!confirmed) return;
    const req = { buy: this.lastProposal.id, price: this.lastProposal.price };
    this.ws.send(JSON.stringify(req));
    this.log('send', JSON.stringify(req));
  }

  sendRaw() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      const parsed = JSON.parse(this.els.rawRequest.value);
      this.ws.send(JSON.stringify(parsed));
      this.log('send', JSON.stringify(parsed));
    } catch (e) {
      this.log('err', 'JSON ไม่ถูกต้อง: ' + e.message);
    }
  }

  fetchHistory(dateFrom = null, dateTo = null) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const limit = Number(this.els.historyLimit.value) || 50;
    const req = {
      profit_table: 1,
      description: 1,
      limit: limit,
      sort: 'DESC'
    };
    if (dateFrom) {
      const d = new Date(dateFrom);
      req.date_from = Math.floor(d.getTime() / 1000);
    }
    if (dateTo) {
      const d = new Date(dateTo);
      req.date_to = Math.floor(d.getTime() / 1000);
    }
    
    this.ws.send(JSON.stringify(req));
    this.log('send', JSON.stringify(req));
  }

  renderProfitTable(profitTable) {
    this.els.historyTableBody.innerHTML = '';
    if (!profitTable || !profitTable.transactions || profitTable.transactions.length === 0) {
      this.log('sys', 'ไม่พบประวัติการเทรด');
      this.els.historyTableContainer.style.display = 'none';
      return;
    }

    profitTable.transactions.forEach(tx => {
      const tr = document.createElement('tr');

      const buyTimeStr = tx.purchase_time
        ? new Date(tx.purchase_time * 1000).toLocaleString('th-TH', { hour12: false })
        : '—';

      const buyPrice = Number(tx.buy_price) || 0;
      const sellPrice = Number(tx.sell_price) || 0;
      const profitLoss = sellPrice - buyPrice;
      const profitTextClass = profitLoss > 0 ? 'profit-text win' : (profitLoss < 0 ? 'profit-text loss' : 'profit-text');
      const profitStr = (profitLoss >= 0 ? '+' : '') + profitLoss.toFixed(2);

      const symbol = tx.underlying_symbol || '—';
      const type = tx.contract_type || '—';
      const payout = tx.payout !== undefined && tx.payout !== null ? Number(tx.payout) : 0;

      tr.innerHTML = `
        <td>${tx.transaction_id || tx.contract_id || '—'}</td>
        <td>${buyTimeStr}</td>
        <td>${symbol}</td>
        <td>${type}</td>
        <td>$${buyPrice.toFixed(2)}</td>
        <td>${tx.sell_price !== undefined && tx.sell_price !== null ? '$' + sellPrice.toFixed(2) : '—'}</td>
        <td class="${profitTextClass}">${profitStr}</td>
        <td>$${payout.toFixed(2)}</td>
      `;
      this.els.historyTableBody.appendChild(tr);
    });

    this.els.historyTableContainer.style.display = 'block';
    this.log('sys', `ดึงข้อมูลประวัติการเทรดสำเร็จ จำนวน ${profitTable.transactions.length} รายการ`);
  }
}
