// 规则引擎只保留一份源码 engine/。
// 小游戏与云函数都无法引用工程外文件，所以同步到两份运行副本：
//   minigame/js/engine/                 小游戏 / 浏览器预览
//   minigame/cloudfunctions/gx13/engine/ 云函数权威端
// 用法：node tools/sync-engine.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const srcDir = path.join(root, 'engine');
const destinations = [
  path.join(root, 'minigame', 'js', 'engine'),
  path.join(root, 'minigame', 'cloudfunctions', 'gx13', 'engine')
];

const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.js'));

function syncTo(dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  let copied = 0;
  let same = 0;
  files.forEach((f) => {
    const src = fs.readFileSync(path.join(srcDir, f), 'utf8');
    const dstPath = path.join(dstDir, f);
    const old = fs.existsSync(dstPath) ? fs.readFileSync(dstPath, 'utf8') : null;
    if (old === src) {
      same++;
      return;
    }
    fs.writeFileSync(dstPath, src, 'utf8');
    copied++;
  });
  // 源码已经删除的模块，运行副本也必须删除，避免旧规则继续被 require
  const extra = fs.readdirSync(dstDir)
    .filter((f) => f.endsWith('.js') && !files.includes(f));
  extra.forEach((f) => fs.unlinkSync(path.join(dstDir, f)));

  const rel = path.relative(root, dstDir).split(path.sep).join('/');
  console.log('  ' + rel + '：复制 ' + copied + ' 个，已一致 ' + same + ' 个' +
    (extra.length ? '，删除多余 ' + extra.length + ' 个' : ''));
}

console.log('同步规则引擎（' + files.length + ' 个模块）');
destinations.forEach(syncTo);
