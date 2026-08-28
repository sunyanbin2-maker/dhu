const departments = {
  org: { name: '组织部', color: '#c0392b', glow: 'rgba(192,57,43,0.8)', planet: 'radial-gradient(circle at 30% 30%, #ff8a8a, #c0392b)', slogan: '我们不直接站在聚光灯下，但每一束光，都是我们打的。', analysis: '你天生严谨细心，享受把混乱梳理成秩序的成就感。你做事靠谱有章法，对细节有极高的敏感度，是团队里最让人安心的幕后支柱。', tags: ['团员档案管理', '活动统筹调度', '评优推优考核'], egg: '能耐心读到这里的你，天生就属于组织部。', posterUrl: 'https://aka.doubaocdn.com/s/bfAFXO5GJv' },
  prac: { name: '实践部', color: '#f39c12', glow: 'rgba(243,156,18,0.8)', planet: 'radial-gradient(circle at 30% 30%, #ffd93d, #f39c12)', slogan: '用脚丈量世界，而不是只在屏幕里看世界。', analysis: '你闲不住、爱折腾，永远向往未知的风景。你不满足于书本里的知识，更愿意在真实的世界里实践、成长，用行动传递温度。', tags: ['寒暑假社会实践', '志愿服务策划', '校地合作项目'], egg: '下一趟旅程的副驾，已经留给你了。', posterUrl: 'https://aka.doubaocdn.com/s/3NzN2dZBGw' },
  sci: { name: '科学商店', color: '#1abc9c', glow: 'rgba(26,188,156,0.8)', planet: 'radial-gradient(circle at 30% 30%, #6effc1, #1abc9c)', slogan: '今天不卖货，卖的是好奇心。', analysis: '你有耐心又有表达欲，最擅长把复杂知识讲成小朋友也听得懂的故事。你对世界充满好奇，喜欢动手做小实验，更享受把好奇心传递给更多人的快乐。', tags: ['小学生科普课堂', '社区环保宣讲', '趣味实验工坊'], egg: '你的好奇心，我们包了。', posterUrl: 'https://aka.doubaocdn.com/s/e3eIIghqip' },
  act: { name: '活动部', color: '#f1c40f', glow: 'rgba(241,196,15,0.8)', planet: 'radial-gradient(circle at 30% 30%, #fff176, #f1c40f)', slogan: '我们不是站在台上的人，我们是让台上的人发光的人。', analysis: '你脑洞大、执行猛，永远有新鲜的点子，擅长把想法变成现场。你享受点燃全场的成就感，是天生的气氛制造者。', tags: ['迎新晚会策划', '趣味赛事举办', '校园活动落地'], egg: '环院101的C位，非你莫属。', posterUrl: 'https://aka.doubaocdn.com/s/7ciVAmzSNW' },
  life: { name: '生活部', color: '#27ae60', glow: 'rgba(39,174,96,0.8)', planet: 'radial-gradient(circle at 30% 30%, #81ff9e, #27ae60)', slogan: '你吐槽的，我们听见；你需要的，我们搞定。', analysis: '你共情力强、心思细腻，总能察觉到别人的需求。你习惯把别人的小事放在心上，愿意做团队里温暖的守护者。', tags: ['权益维护反馈', '宿舍文化建设', '失物招领服务'], egg: '你的生活搭子，已就位。', posterUrl: 'https://aka.doubaocdn.com/s/YrVGaYhiFx' },
  sec: { name: '秘书部', color: '#8e44ad', glow: 'rgba(142,68,173,0.8)', planet: 'radial-gradient(circle at 30% 30%, #d4a5ff, #8e44ad)', slogan: '写得了推文、算得清账目、hold得住会场。', analysis: '你靠谱稳重、综合能力拉满，是团队里的"六边形战士"。你能处理各种繁杂事务，是所有人都信赖的全能管家。', tags: ['文书会务统筹', '财务物资管理', '跨部门协调枢纽'], egg: '公文已盖章，就差你的签名。', posterUrl: 'https://aka.doubaocdn.com/s/VzqxTS3ahU' },
  pub: { name: '宣传部', color: '#e91e63', glow: 'rgba(233,30,99,0.8)', planet: 'radial-gradient(circle at 30% 30%, #ff9ecd, #e91e63)', slogan: '别人在经历，我们在把经历变成永恒。', analysis: '你对美有自己的执念，擅长用镜头和画笔记录瞬间。你热爱创作，想把每一份珍贵的回忆，定格成永恒的作品。', tags: ['活动摄影摄像', '公众号排版设计', '视频剪辑制作'], egg: '环院的每一帧，都等你来定格。', posterUrl: 'https://aka.doubaocdn.com/s/Y3OV868zdE' }
};
// 10道题：前7道单选，后3道多选
const questions = [
  // 1. 性格：能量来源
  { q: '一场连续三天的大型活动结束后，你最想做什么？', type: 'single', opts: [
    { text: '立刻约朋友出去聚餐庆祝，滔滔不绝分享活动趣事', scores: { act: 2, prac: 1 } },
    { text: '独自待在房间里追剧打游戏，谁也别来打扰我', scores: { pub: 2, sci: 1 } },
    { text: '整理活动资料、照片和数据，把回忆和成果记录下来', scores: { org: 2, sec: 1 } },
    { text: '找一两个最亲近的人，安安静静地聊聊天', scores: { life: 2, sec: 1 } }
  ]},
  // 2. 性格：决策风格
  { q: '做一个重要决定时，你更依赖什么？', type: 'single', opts: [
    { text: '逻辑分析，列出优缺点对比表，用数据说话', scores: { org: 2, sec: 1 } },
    { text: '直觉和第一感觉，觉得对就直接上', scores: { act: 2, prac: 1 } },
    { text: '询问身边人的意见，综合大家看法再决定', scores: { life: 2, sci: 1 } },
    { text: '先小范围试错，根据实际反馈再调整方向', scores: { prac: 2, sci: 1 } }
  ]},
  // 3. 处事：压力应对
  { q: '截止日期快到了但任务还没完成，你的第一反应是？', type: 'single', opts: [
    { text: '立刻加班加点，按原计划死磕到底，绝不拖到最后', scores: { org: 2, prac: 1 } },
    { text: '重新评估优先级，果断砍掉非必要部分保核心', scores: { sec: 2, act: 1 } },
    { text: '赶紧找人帮忙分工，大家一起赶进度', scores: { act: 2, life: 1 } },
    { text: '先停下来冷静一下，调整好状态再继续', scores: { life: 2, sci: 1 } }
  ]},
  // 4. 社交：团队角色
  { q: '在一个新项目小组里，你通常会成为什么样的人？', type: 'single', opts: [
    { text: '主动牵头，分配任务，推动整体进度', scores: { org: 2, act: 1 } },
    { text: '出谋划策，源源不断提供创意和新想法', scores: { pub: 2, act: 1 } },
    { text: '默默执行，把分到的任务做到最好', scores: { prac: 2, sec: 1 } },
    { text: '调和矛盾，关注每个人状态，让团队氛围融洽', scores: { life: 2, sec: 1 } },
    { text: '负责讲解和示范，耐心教别人怎么做', scores: { sci: 2, life: 1 } }
  ]},
  // 5. 性格：工作标准
  { q: '你接手一项工作时，更倾向于哪种做法？', type: 'single', opts: [
    { text: '追求完美，每个细节都要抠到最好', scores: { pub: 2, org: 1 } },
    { text: '先完成再完善，按时交付比什么都重要', scores: { prac: 2, act: 1 } },
    { text: '抓大放小，重点环节把控好，其他灵活处理', scores: { sec: 2, org: 1 } },
    { text: '参考过往成功案例，照着成熟模式做最稳妥', scores: { org: 2, life: 1 } },
    { text: '边做边教，让更多人也能学会这项技能', scores: { sci: 2, life: 1 } }
  ]},
  // 6. 技能：工具/能力偏好
  { q: '以下哪组能力你最擅长，或最愿意花时间学？', type: 'single', opts: [
    { text: 'Word/Excel/PPT、飞书文档、问卷表单类工具', scores: { sec: 2, org: 1 } },
    { text: 'Photoshop/剪映/PR/AE、公众号排版编辑器', scores: { pub: 3 } },
    { text: '项目管理工具、在线协作文档、进度跟踪表', scores: { act: 2, org: 1 } },
    { text: '手工DIY、趣味小实验、科普教具制作', scores: { sci: 3 } }
  ]},
  // 7. 价值观：成就感来源
  { q: '以下哪种情况最让你有成就感？', type: 'single', opts: [
    { text: '自己的作品被很多人看到、点赞和转发', scores: { pub: 2, act: 1 } },
    { text: '实实在在帮助别人解决了问题，对方真心感谢', scores: { life: 2, prac: 1 } },
    { text: '把一件复杂混乱的事安排得井井有条、零失误', scores: { org: 2, sec: 1 } },
    { text: '学到了新技能新知识，突破了自己的舒适区', scores: { prac: 2, sci: 1 } },
    { text: '看到小朋友因为你的讲解，眼睛一下子亮了', scores: { sci: 3 } }
  ]},
  // 8. 多选：技能擅长
  { q: '以下哪些事情你做起来比一般人更顺手？（可多选，最多选3项）', type: 'multi', max: 3, opts: [
    { text: '写文案、做PPT、整理各类文档资料', scores: { sec: 2, org: 1 } },
    { text: '拍照、修图、剪视频、做平面设计', scores: { pub: 3 } },
    { text: '组织活动、安排流程、协调人员分工', scores: { act: 2, org: 1 } },
    { text: '上台演讲、主持节目、带动现场气氛', scores: { act: 3 } },
    { text: '做趣味小实验、手工DIY、教小朋友知识', scores: { sci: 3 } },
    { text: '记账、管物资、处理琐碎繁杂的事务', scores: { sec: 2, org: 1 } },
    { text: '倾听别人烦恼、帮人出主意解决问题', scores: { life: 3 } }
  ]},
  // 9. 多选：兴趣偏好
  { q: '以下哪些活动更吸引你？（可多选，最多选2项）', type: 'multi', max: 2, opts: [
    { text: '参加辩论赛、演讲比赛、主持人大赛', scores: { act: 2, sci: 1 } },
    { text: '去户外徒步、做志愿者、参与社会实践', scores: { prac: 3 } },
    { text: '捣鼓摄影、剪辑视频、设计创作作品', scores: { pub: 3 } },
    { text: '逛科技馆、做趣味小实验、探索生活中的科学', scores: { sci: 3 } },
    { text: '策划聚会、组织朋友出去玩、安排行程', scores: { act: 3 } },
    { text: '整理收纳、规划日程、把生活安排得井井有条', scores: { org: 2, sec: 1 } }
  ]},
  // 10. 多选：工作内容偏好
  { q: '你更愿意在学生组织里做什么样的工作？（可多选，最多选2项）', type: 'multi', max: 2, opts: [
    { text: '写材料、做报表、管理档案和数据', scores: { sec: 2, org: 1 } },
    { text: '拍照片、剪视频、做海报和视觉设计', scores: { pub: 3 } },
    { text: '跑现场、搬物资、做活动执行', scores: { prac: 2, act: 1 } },
    { text: '想点子、写策划、搞创意输出', scores: { act: 2, pub: 1 } },
    { text: '做科普讲解、带小朋友做实验、进社区传播知识', scores: { sci: 3 } },
    { text: '管权益、听反馈、为同学做服务', scores: { life: 3 } }
  ]}
];
const TOTAL = questions.length;
let currentQ = 0;
let answers = [];
function initAnswers() {
  answers = [];
  for (let i = 0; i < TOTAL; i++) {
    answers[i] = questions[i].type === 'multi' ? [] : -1;
  }
}
function initStars() {
  const sf = document.getElementById('starfield');
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2 + 1;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.setProperty('--dur', (Math.random() * 3 + 2) + 's');
    s.style.animationDelay = Math.random() * 3 + 's';
    sf.appendChild(s);
  }
}
function goPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function startQuiz() {
  currentQ = 0;
  initAnswers();
  renderQuestion();
  goPage('page-quiz');
}
function isAnswered(idx) {
  const q = questions[idx];
  if (q.type === 'multi') return answers[idx].length > 0;
  return answers[idx] !== -1;
}
function renderQuestion() {
  const q = questions[currentQ];
  document.getElementById('questionNum').textContent = '第 ' + (currentQ + 1) + ' / ' + TOTAL + ' 题';
  const typeEl = document.getElementById('questionType');
  if (q.type === 'multi') {
    typeEl.textContent = '多选 · 最多' + q.max + '项';
    typeEl.className = 'question-type';
  } else {
    typeEl.textContent = '单选';
    typeEl.className = 'question-type single';
  }
  document.getElementById('questionText').textContent = q.q;
  const pb = document.getElementById('progressBar');
  pb.innerHTML = '';
  for (let i = 0; i < TOTAL; i++) {
    const seg = document.createElement('div');
    seg.className = 'progress-seg';
    if (i < currentQ) seg.classList.add('done');
    if (i === currentQ) seg.classList.add('current');
    pb.appendChild(seg);
  }
  const oc = document.getElementById('optionsContainer');
  oc.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const selectedCount = q.type === 'multi' ? answers[currentQ].length : 0;
  const maxReached = q.type === 'multi' && selectedCount >= q.max;
  q.opts.forEach((opt, idx) => {
    const div = document.createElement('div');
    let isSelected;
    if (q.type === 'multi') {
      isSelected = answers[currentQ].indexOf(idx) > -1;
      div.classList.add('multi');
    } else {
      isSelected = answers[currentQ] === idx;
    }
    div.className = 'option' + (isSelected ? ' selected' : '') + (q.type === 'multi' && maxReached && !isSelected ? ' disabled' : '');
    div.innerHTML = '<span class="option-check"><span>' + letters[idx] + '</span></span><span>' + opt.text + '</span>';
    div.onclick = function() { selectOption(idx); };
    oc.appendChild(div);
  });
  document.getElementById('prevBtn').disabled = currentQ === 0;
  const nextBtn = document.getElementById('nextBtn');
  if (isAnswered(currentQ)) {
    nextBtn.style.display = 'block';
    nextBtn.textContent = currentQ === TOTAL - 1 ? '查看结果' : '下一题';
  } else {
    nextBtn.style.display = 'none';
  }
}
function selectOption(idx) {
  const q = questions[currentQ];
  if (q.type === 'multi') {
    const arr = answers[currentQ];
    const pos = arr.indexOf(idx);
    if (pos > -1) {
      arr.splice(pos, 1);
    } else {
      if (arr.length >= q.max) return;
      arr.push(idx);
    }
    renderQuestion();
  } else {
    answers[currentQ] = idx;
    renderQuestion();
    setTimeout(function() {
      if (currentQ < TOTAL - 1) {
        currentQ++;
        renderQuestion();
      } else {
        finishQuiz();
      }
    }, 300);
  }
}
function prevQuestion() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
}
function nextQuestion() {
  if (!isAnswered(currentQ)) return;
  if (currentQ < TOTAL - 1) {
    currentQ++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}
function finishQuiz() {
  const scores = { org: 0, prac: 0, sci: 0, act: 0, life: 0, sec: 0, pub: 0 };
  answers.forEach(function(ans, qi) {
    const q = questions[qi];
    if (q.type === 'multi') {
      ans.forEach(function(idx) {
        const sc = q.opts[idx].scores;
        for (let k in sc) scores[k] += sc[k];
      });
    } else {
      if (ans !== -1) {
        const sc = q.opts[ans].scores;
        for (let k in sc) scores[k] += sc[k];
      }
    }
  });
  goPage('page-loading');
  setTimeout(function() { showResult(scores); }, 1500);
}
function showResult(scores) {
  const sorted = Object.entries(scores).sort(function(a, b) { return b[1] - a[1]; });
  const firstKey = sorted[0][0];
  const secondKey = sorted[1][0];
  const first = departments[firstKey];
  const second = departments[secondKey];
  const firstScore = sorted[0][1];
  const secondScore = sorted[1][1];
  const diff = firstScore - secondScore;
  // 匹配度由第一二名分差决定：分差越大匹配越明确，百分比越高
  // 分差0→72%，分差5→81%，分差10→90%，分差14+→96%
  const percent = Math.min(96, Math.round(72 + diff * 1.8));
  // 加载对应部门海报
  document.getElementById('resultPoster').src = first.posterUrl;
  document.getElementById('resultPoster').alt = first.name + '招新海报';
  // 匹配度数字用部门主题色
  document.querySelector('.match-percent-row').style.color = first.color;
  document.getElementById('matchPercent').textContent = percent;
  // 匹配分析
  document.getElementById('resultAnalysis').textContent = first.analysis;
  // 第二适配部门
  document.getElementById('secondDept').innerHTML = '你的第二适配部门：<span style="color:' + second.color + '">' + second.name + '</span>';
  // 重新测试按钮用部门主题色
  document.getElementById('resultRestartBtn').style.background = 'linear-gradient(135deg, ' + first.color + ', ' + first.color + 'cc)';
  // 滚动到顶部
  document.querySelector('.result-scroll').scrollTop = 0;
  goPage('page-result');
}
function restart() { goPage('page-start'); }
initStars();
