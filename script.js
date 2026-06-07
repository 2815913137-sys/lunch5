document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.querySelectorAll('.tag-cloud').forEach(group => {
  group.addEventListener('click', e => {
    if (!e.target.classList.contains('tag')) return;
    group.querySelectorAll('.tag').forEach(tag => tag.classList.remove('active'));
    e.target.classList.add('active');
  });
});

document.querySelectorAll('.state-choice .choice').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.state-choice .choice').forEach(item => item.classList.remove('active'));
    btn.classList.add('active');
  });
});

const matchBtn = document.getElementById('matchBtn');
matchBtn.addEventListener('click', () => {
  matchBtn.textContent = '正在生成推荐...';
  setTimeout(() => {
    matchBtn.textContent = '已为你生成今日午餐方案 ✓';
    document.querySelector('.result-panel').animate([
      { transform: 'scale(1)', boxShadow: '0 22px 60px rgba(117,67,21,.16)' },
      { transform: 'scale(1.018)', boxShadow: '0 30px 80px rgba(255,122,0,.24)' },
      { transform: 'scale(1)', boxShadow: '0 22px 60px rgba(117,67,21,.16)' }
    ], { duration: 680, easing: 'ease-out' });
  }, 700);
});
