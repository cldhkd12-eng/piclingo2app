const fs = require('fs');
const path = require('path');

const targetFiles = [
  path.join(__dirname, '../index.html'),
  path.join(__dirname, '../piclingo (3).html')
];

targetFiles.forEach(file => {
  if (!fs.existsSync(file)) {
    console.log(`File not found: ${file}`);
    return;
  }
  let content = fs.readFileSync(file, 'utf8');

  // 1. Update speak/display in playNextItem
  const playNextTarget = `    function playNextItem() {
      if (!isPlayingAll) return;
      if (playAllIndex >= playAllList.length) {
        isPlayingAll = false;
        toast('모든 표현 재생 완료 📚');
        render();
        return;
      }
      var phrase = playAllList[playAllIndex];
      speak(phrase.say, 'en-US');

      // Show in overlay
      var over = document.getElementById('playerOverlay');
      if (over) {
        over.querySelector('.p-title').textContent = phrase.intent;
        over.querySelector('.p-sub').textContent = phrase.say;
        over.querySelector('.p-index').textContent = (playAllIndex + 1) + ' / ' + playAllList.length;
      }`;
  
  const playNextReplacement = `    function playNextItem() {
      if (!isPlayingAll) return;
      if (playAllIndex >= playAllList.length) {
        isPlayingAll = false;
        toast('모든 표현 재생 완료 📚');
        render();
        return;
      }
      var phrase = playAllList[playAllIndex];
      var trans = getPhraseTranslation(phrase.intent, phrase.say, phrase.pron);
      var activeCo = COUNTRIES.find(function (co) { return co.code === activeCountry; }) || { langCode: 'en-US' };
      speak(trans.say, activeCo.langCode);

      // Show in overlay
      var over = document.getElementById('playerOverlay');
      if (over) {
        over.querySelector('.p-title').textContent = phrase.intent;
        over.querySelector('.p-sub').textContent = trans.say;
        over.querySelector('.p-index').textContent = (playAllIndex + 1) + ' / ' + playAllList.length;
      }`;

  // 2. Update render() playerOverlay parts
  const renderOverlayTarget = `        var phrase = playAllList[playAllIndex];
        if (phrase) {
          document.querySelector('#playerOverlay .p-title').textContent = phrase.intent;
          document.querySelector('#playerOverlay .p-sub').textContent = phrase.say;
          document.querySelector('#playerOverlay .p-index').textContent = (playAllIndex + 1) + ' / ' + playAllList.length;
        }`;

  const renderOverlayReplacement = `        var phrase = playAllList[playAllIndex];
        if (phrase) {
          var trans = getPhraseTranslation(phrase.intent, phrase.say, phrase.pron);
          document.querySelector('#playerOverlay .p-title').textContent = phrase.intent;
          document.querySelector('#playerOverlay .p-sub').textContent = trans.say;
          document.querySelector('#playerOverlay .p-index').textContent = (playAllIndex + 1) + ' / ' + playAllList.length;
        }`;

  // 3. Update showCatQuizModal to select correct language
  const quizModalTarget = `    function showCatQuizModal() {
      var o = document.getElementById('overlay');
      var key = CAT_QUIZ.key;
      var c = CATS[key];
      var phrase = c.phrases[CAT_QUIZ.qIdx];

      // Create multiple choice lists
      var wrong = c.phrases.filter(function (p) { return p.intent !== phrase.intent; }).map(function (p) { return p.say; });
      if (wrong.length < 2) wrong = ["Excuse me.", "Thank you.", "Yes, please."];
      wrong.sort(function () { return 0.5 - Math.random(); });

      var choices = [phrase.say, wrong[0], wrong[1]];
      choices.sort(function () { return 0.5 - Math.random(); });
      var correctIndex = choices.indexOf(phrase.say);

      var choicesHtml = choices.map(function (ch, idx) {
        var cls = "";
        if (CAT_QUIZ.userAns !== null) {
          if (idx === correctIndex) cls = "correct";
          else if (idx === CAT_QUIZ.userAns) cls = "wrong";
        }
        var onclick = CAT_QUIZ.userAns === null ? "onclick=\\"submitCatQuiz(" + idx + "," + correctIndex + ")\\"" : "";
        return '<button class="quiz-opt ' + cls + '" style="width:100%;margin-top:8px" ' + onclick + '>' + ch + '</button>';
      }).join('');

      var styles = 'max-width:320px;text-align:left;padding:24px;border-radius:var(--r-xl);background:var(--card);box-shadow:var(--shadow-lg);color:var(--ink)';
      o.innerHTML = '<div class="modal" style="' + styles + '">' +
        '<div style="font-size:12px;color:var(--muted);font-weight:700">회화 퀴즈 (' + (CAT_QUIZ.qIdx + 1) + '/' + Math.min(c.phrases.length, 3) + ')</div>' +
        '<h3 style="font-size:17px;margin-top:8px;line-height:1.4">"' + phrase.intent + '"</h3>' +
        '<p style="font-size:12.5px;color:var(--muted);margin-top:4px">올바른 영어 표현을 선택하세요</p>' +
        '<div style="margin-top:14px;margin-bottom:14px">' + choicesHtml + '</div>' +
        (CAT_QUIZ.userAns !== null ? '<button class="mbtn p" onclick="nextCatQuiz()" style="margin-top:10px">다음 문제</button>' : '') +
        '<button class="mbtn g" onclick="closeModal()" style="margin-top:8px">퀴즈 중단</button></div>';
      o.classList.add('show');
    }`;

  const quizModalReplacement = `    function showCatQuizModal() {
      var o = document.getElementById('overlay');
      var key = CAT_QUIZ.key;
      var c = CATS[key];
      var phrase = c.phrases[CAT_QUIZ.qIdx];
      var activeCo = COUNTRIES.find(function (co) { return co.code === activeCountry; }) || { name: '영어', code: 'us' };
      var langName = activeCo.name + (activeCo.code === 'jp' || activeCo.code === 'cn' || activeCo.code === 'tw' ? '' : '어');

      var transCorrect = getPhraseTranslation(phrase.intent, phrase.say, phrase.pron);

      // Create multiple choice lists
      var wrong = c.phrases.filter(function (p) { return p.intent !== phrase.intent; }).map(function (p) {
        var t = getPhraseTranslation(p.intent, p.say, p.pron);
        return t.say;
      });
      if (wrong.length < 2) wrong = ["Excuse me.", "Thank you.", "Yes, please."];
      wrong.sort(function () { return 0.5 - Math.random(); });

      var choices = [transCorrect.say, wrong[0], wrong[1]];
      choices.sort(function () { return 0.5 - Math.random(); });
      var correctIndex = choices.indexOf(transCorrect.say);

      var choicesHtml = choices.map(function (ch, idx) {
        var cls = "";
        if (CAT_QUIZ.userAns !== null) {
          if (idx === correctIndex) cls = "correct";
          else if (idx === CAT_QUIZ.userAns) cls = "wrong";
        }
        var onclick = CAT_QUIZ.userAns === null ? "onclick=\\"submitCatQuiz(" + idx + "," + correctIndex + ")\\"" : "";
        return '<button class="quiz-opt ' + cls + '" style="width:100%;margin-top:8px" ' + onclick + '>' + ch + '</button>';
      }).join('');

      var styles = 'max-width:320px;text-align:left;padding:24px;border-radius:var(--r-xl);background:var(--card);box-shadow:var(--shadow-lg);color:var(--ink)';
      o.innerHTML = '<div class="modal" style="' + styles + '">' +
        '<div style="font-size:12px;color:var(--muted);font-weight:700">회화 퀴즈 (' + (CAT_QUIZ.qIdx + 1) + '/' + Math.min(c.phrases.length, 3) + ')</div>' +
        '<h3 style="font-size:17px;margin-top:8px;line-height:1.4">"' + phrase.intent + '"</h3>' +
        '<p style="font-size:12.5px;color:var(--muted);margin-top:4px">올바른 ' + langName + ' 표현을 선택하세요</p>' +
        '<div style="margin-top:14px;margin-bottom:14px">' + choicesHtml + '</div>' +
        (CAT_QUIZ.userAns !== null ? '<button class="mbtn p" onclick="nextCatQuiz()" style="margin-top:10px">다음 문제</button>' : '') +
        '<button class="mbtn g" onclick="closeModal()" style="margin-top:8px">퀴즈 중단</button></div>';
      o.classList.add('show');
    }`;

  // 4. Update scrSaved to dynamically fetch currently selected language
  const scrSavedTarget = `      if (!filteredList.length) {
        body = '<div class="empty"><div class="e-ic">' + ico(I.bm, 32) + '</div><b>저장한 표현이 없어요</b><span>회화에서 마음에 드는 표현의<br>북마크를 눌러 저장해 보세요.</span></div>';
      } else {
        body = filteredList.map(function (s, i) {
          // Search index in global saved list
          var globalIdx = saved.findIndex(function (gs) { return gs.intent === s.intent; });
          return '<div class="savedcard"><div><div class="si">' + s.intent + '</div><div class="ss">' + s.say + '</div><div class="sr">' + s.pron + ' · ' + s.cat + '</div></div><div style="display:flex;flex-direction:column;gap:7px"><button style="width:36px;height:36px;border-radius:11px;background:var(--grad-y);display:grid;place-items:center;color:var(--y-deep);box-shadow:var(--shadow-y)" onclick="speak(\\\'' + s.say.replace(/'/g, "\\\\'") + "','en-US')\\\">\" + ico(I.sound, 16) + '</button><button style=\"width:36px;height:36px;border-radius:11px;background:var(--y-bg);border:1px solid rgba(255,220,100,.2);display:grid;place-items:center;color:var(--y-accent)\" onclick=\"unsave(' + globalIdx + ')\">' + ico(I.bmf, 16) + '</button></div></div>';
        }).join('');
      }`;

  const scrSavedReplacement = `      if (!filteredList.length) {
        body = '<div class="empty"><div class="e-ic">' + ico(I.bm, 32) + '</div><b>저장한 표현이 없어요</b><span>회화에서 마음에 드는 표현의<br>북마크를 눌러 저장해 보세요.</span></div>';
      } else {
        var activeCo = COUNTRIES.find(function (co) { return co.code === activeCountry; }) || { langCode: 'en-US' };
        body = filteredList.map(function (s, i) {
          // Search index in global saved list
          var globalIdx = saved.findIndex(function (gs) { return gs.intent === s.intent; });
          var trans = getPhraseTranslation(s.intent, s.say, s.pron);
          return '<div class="savedcard"><div><div class="si">' + s.intent + '</div><div class="ss">' + trans.say + '</div><div class="sr">' + trans.pron + ' · ' + s.cat + '</div></div><div style="display:flex;flex-direction:column;gap:7px"><button style="width:36px;height:36px;border-radius:11px;background:var(--grad-y);display:grid;place-items:center;color:var(--y-deep);box-shadow:var(--shadow-y)" onclick="speak(\\\'' + trans.say.replace(/'/g, "\\\\'") + "','" + activeCo.langCode + "\\\')\">" + ico(I.sound, 16) + '</button><button style="width:36px;height:36px;border-radius:11px;background:var(--y-bg);border:1px solid rgba(255,220,100,.2);display:grid;place-items:center;color:var(--y-accent)" onclick="unsave(' + globalIdx + ')">' + ico(I.bmf, 16) + '</button></div></div>';
        }).join('');
      }`;

  let updated = false;

  if (content.includes(playNextTarget)) {
    content = content.replace(playNextTarget, playNextReplacement);
    updated = true;
  }
  if (content.includes(renderOverlayTarget)) {
    content = content.replace(renderOverlayTarget, renderOverlayReplacement);
    updated = true;
  }
  if (content.includes(quizModalTarget)) {
    content = content.replace(quizModalTarget, quizModalReplacement);
    updated = true;
  }
  
  // Note: due to complexity of nested single quotes in replace, we do a substring-based match if needed
  if (content.includes(scrSavedTarget)) {
    content = content.replace(scrSavedTarget, scrSavedReplacement);
    updated = true;
  } else {
    // Fallback search pattern for scrSaved body construction
    const altRegex = /body = filteredList\.map\(function\s*\(s,\s*i\)\s*\{[\s\S]*?\}\)\.join\(\'\'\);/;
    if (altRegex.test(content)) {
      content = content.replace(altRegex, `var activeCo = COUNTRIES.find(function (co) { return co.code === activeCountry; }) || { langCode: 'en-US' };
        body = filteredList.map(function (s, i) {
          var globalIdx = saved.findIndex(function (gs) { return gs.intent === s.intent; });
          var trans = getPhraseTranslation(s.intent, s.say, s.pron);
          return '<div class="savedcard"><div><div class="si">' + s.intent + '</div><div class="ss">' + trans.say + '</div><div class="sr">' + trans.pron + ' · ' + s.cat + '</div></div><div style="display:flex;flex-direction:column;gap:7px"><button style="width:36px;height:36px;border-radius:11px;background:var(--grad-y);display:grid;place-items:center;color:var(--y-deep);box-shadow:var(--shadow-y)" onclick="speak(\\\'' + trans.say.replace(/'/g, "\\\\'") + "','" + activeCo.langCode + "\\\')\">" + ico(I.sound, 16) + '</button><button style="width:36px;height:36px;border-radius:11px;background:var(--y-bg);border:1px solid rgba(255,220,100,.2);display:grid;place-items:center;color:var(--y-accent)" onclick="unsave(' + globalIdx + ')">' + ico(I.bmf, 16) + '</button></div></div>';
        }).join('');`);
      updated = true;
    }
  }

  if (updated) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Successfully patched logical code in: ${file}`);
  } else {
    console.log(`No updates made to: ${file}`);
  }
});
