const s = { intent: 'test', say: 'hello', pron: 'hello', cat: 'food' };
const trans = { say: 'hello', pron: 'hello' };
const activeCo = { langCode: 'en-US' };
const globalIdx = 0;
const I = { sound: '', bmf: '' };
function ico(x, y) { return ''; };

// Let's run the exact line 7206 from index.html with '\')">' instead of "\')">"
const res = '<div class="savedcard"><div><div class="si">' + s.intent + '</div><div class="ss">' + trans.say + '</div><div class="sr">' + trans.pron + ' · ' + s.cat + '</div></div><div style="display:flex;flex-direction:column;gap:7px"><button style="width:36px;height:36px;border-radius:11px;background:var(--grad-y);display:grid;place-items:center;color:var(--y-deep);box-shadow:var(--shadow-y)" onclick="speak(\'' + trans.say.replace(/'/g, "\\'") + "','" + activeCo.langCode + '\')">' + ico(I.sound, 16) + '</button><button style="width:36px;height:36px;border-radius:11px;background:var(--y-bg);border:1px solid rgba(255,220,100,.2);display:grid;place-items:center;color:var(--y-accent)" onclick="unsave(' + globalIdx + ')">' + ico(I.bmf, 16) + '</button></div></div>';
console.log(res);
