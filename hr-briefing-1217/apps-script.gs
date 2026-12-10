/** re:Box 2027 HR자격과정 12/17 설명회 신청 백엔드 */
var DB_NAME = '[re:Box] 2027 HR전문가 자격과정 12/17 설명회 신청자 DB';
var TAB = '신청자';
var NOTIFY = 'rebox@rebox.asia';
var FROM_NAME = 're:Box Consulting';
var SUBJECT = '[re:Box Consulting x KPI] 12/17(목) HR전문가 자격과정 사전 설명회 신청이 완료되었습니다';
var WHEN = '2026년 12월 17일(목) 오후 7:00';
var VENUE = '서울특별시 성동구 아차산로17길 48 성수SK V1센터 1동 617호 (re:Box Consulting)';

function doGet(e) {
  return out({ ok: true, service: 'rebox-hr-briefing-1217' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(25000); } catch (err) {}
  var result;
  try {
    var p = readAll(e);
    var company = String(p.company || '').trim();
    var name = String(p.name || '').trim();
    var phone = String(p.phone || '').trim();
    var email = String(p.email || '').trim();
    var track = String(p.track || '').trim() || '설명회 후 결정';
    if (!company || !name || !phone || !email) {
      return out({ ok: false, error: '필수 항목이 비어 있습니다.' });
    }
    var sheet = getSheet();
    sheet.appendRow([stamp(), company, name, phone, email, track, '발송대기']);
    var row = sheet.getLastRow();
    var sent = '발송실패';
    try {
      GmailApp.sendEmail(email, SUBJECT, plainMail(name, track), {
        name: FROM_NAME,
        replyTo: NOTIFY,
        htmlBody: htmlMail(name, track)
      });
      sent = '발송완료';
    } catch (mErr) {
      notifySafe('[안내메일 발송 실패] ' + company + ' / ' + name, email + '\n' + mErr);
    }
    sheet.getRange(row, 7).setValue(sent);
    notifySafe('[신규 설명회 신청] ' + company + ' / ' + name,
      '회사: ' + company + '\n이름: ' + name + '\n전화: ' + phone +
      '\n이메일: ' + email + '\n희망트랙: ' + track + '\n접수: ' + stamp() + '\n안내메일: ' + sent);
    result = { ok: true, row: row, mail: sent };
  } catch (err3) {
    result = { ok: false, error: String(err3) };
    notifySafe('[설명회 신청 처리 오류]', String(err3));
  }
  try { lock.releaseLock(); } catch (err4) {}
  return out(result);
}

function readAll(e) {
  var p = {};
  if (!e) { return p; }
  if (e.parameter) { for (var k in e.parameter) { p[k] = e.parameter[k]; } }
  if (e.postData && e.postData.contents) {
    var body = e.postData.contents;
    var done = false;
    try {
      var j = JSON.parse(body);
      for (var k2 in j) { p[k2] = j[k2]; }
      done = true;
    } catch (jsonErr) {}
    if (!done) {
      body.split('&').forEach(function (pair) {
        if (!pair) { return; }
        var i = pair.indexOf('=');
        var key = i < 0 ? pair : pair.slice(0, i);
        var val = i < 0 ? '' : pair.slice(i + 1);
        try {
          p[decodeURIComponent(key.replace(/\+/g, ' '))] = decodeURIComponent(val.replace(/\+/g, ' '));
        } catch (decErr) {}
      });
    }
  }
  return p;
}

function getSheet() {
  var props = PropertiesService.getScriptProperties();
  var ss = null;
  var id = props.getProperty('SHEET_ID');
  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (e1) { ss = null; }
  }
  if (!ss) {
    ss = SpreadsheetApp.create(DB_NAME);
    props.setProperty('SHEET_ID', ss.getId());
  }
  var sh = ss.getSheetByName(TAB);
  if (!sh) {
    var first = ss.getSheets()[0];
    if (ss.getSheets().length === 1 && first.getLastRow() === 0) {
      sh = first;
      sh.setName(TAB);
    } else {
      sh = ss.insertSheet(TAB);
    }
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(['신청일시', '회사명', '이름', '전화번호', '이메일', '희망트랙', '안내메일발송']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function stamp() {
  return Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
}

function plainMail(name, track) {
  return name + ' 님, 안녕하세요. re:Box Consulting입니다.\n\n' +
    '2027 HR전문가 자격과정(Z-HRM · Z-HRD · Z-HRBP) 사전 설명회 신청이 정상적으로 완료되었습니다.\n\n' +
    '- 일시: ' + WHEN + '\n' +
    '- 장소: ' + VENUE + '\n' +
    '- 참가비: 설명회 참가비 무료 (본 과정 유료)\n' +
    '- 희망 트랙: ' + track + '\n\n' +
    '설명회 당일 과정 상세 커리큘럼 및 1:1 Q&A가 진행됩니다.\n' +
    '변동 사항이 있으시면 rebox@rebox.asia로 회신 부탁드립니다.\n\n' +
    '감사합니다.\nre:Box Consulting 드림\n';
}

function htmlMail(name, track) {
  var cell = 'padding:10px 16px;border-bottom:1px solid #EDE9E0;';
  var lab = cell + 'background:#FAF9F6;color:#5C6B5E;font-size:13px;width:96px;';
  var val = cell + 'color:#183422;font-size:14px;';
  var rows = [
    ['일시', WHEN],
    ['장소', VENUE],
    ['참가비', '설명회 참가비 무료 (본 과정 유료)'],
    ['희망 트랙', track]
  ];
  var table = '';
  rows.forEach(function (r) {
    table += '<tr><td style="' + lab + '">' + r[0] + '</td><td style="' + val + '">' + r[1] + '</td></tr>';
  });
  return '<div style="background:#FAF9F6;padding:32px 20px;font-family:sans-serif;color:#183422;">' +
    '<div style="max-width:600px;margin:0 auto;">' +
    '<div style="height:4px;background:#183422;"></div>' +
    '<div style="background:#FFFFFF;border:1px solid #EDE9E0;border-top:none;padding:36px 32px;">' +
    '<p style="margin:0 0 6px;font-size:12px;letter-spacing:2px;color:#C89F4D;">RE:BOX CONSULTING x KPI</p>' +
    '<h1 style="margin:0 0 24px;font-size:21px;line-height:1.4;">2027 HR전문가 자격과정<br>사전 설명회 신청 완료</h1>' +
    '<p style="margin:0 0 8px;font-size:15px;">' + name + ' 님, 안녕하세요.</p>' +
    '<p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#3F4A41;">' +
    '2027 HR전문가 자격과정(Z-HRM · Z-HRD · Z-HRBP) 사전 설명회 신청이 정상적으로 완료되었습니다.</p>' +
    '<table style="width:100%;border-collapse:collapse;border-top:2px solid #183422;margin-bottom:24px;">' +
    table + '</table>' +
    '<p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#3F4A41;">' +
    '설명회 당일 과정 상세 커리큘럼 및 1:1 Q&A가 진행됩니다. 변동 사항이 있으시면 rebox@rebox.asia로 회신 부탁드립니다.</p>' +
    '<div style="border-top:1px solid #EDE9E0;padding-top:16px;font-size:13px;line-height:1.6;color:#7A857B;">' +
    're:Box Consulting<br>' + VENUE + '<br>rebox@rebox.asia</div>' +
    '</div></div></div>';
}

function notifySafe(subject, body) {
  try { GmailApp.sendEmail(NOTIFY, subject, body, { name: FROM_NAME }); } catch (err) {}
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function setup() {
  return getSheet().getParent().getUrl();
}
