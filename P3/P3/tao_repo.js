// Bài P3 - dựng repo todo-p3 (chạy một lần, trong thư mục P3):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
const B = require(path.join(__dirname, '..', 'cong_cu', 'ban_agent.js'));

M.taoRepo(path.join(__dirname, 'todo-p3'), [M.COMMIT_GOC], {
  // Nam lưu báo cáo chung trước khi giao việc (git bỏ qua tệp này)
  'ban_luu.txt': M.BAN_LUU,
  // Agent làm cả hai việc trong một lần giao, chưa commit
  ...B.p3Agent(),
});
