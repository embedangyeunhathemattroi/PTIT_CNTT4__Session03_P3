| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/report.js` dòng 21, hàm `dm` | Loại bỏ | Agent thêm năm vào ngày hạn, đổi định dạng của mọi dòng cũ. | `git diff HEAD~1 HEAD -- src/report.js`: `dd/mm` thành `dd/mm/yyyy`; `node --test`: test giảng viên báo thực tế `10/12/2026`, cần `10/12`. Sau sửa `npm test`: 7/7. |
| `src/report.js` dòng 26, biến `free` | Sửa | Chỉ lấy việc chưa xong và chưa có người. | `node --test` trước sửa: dòng `Viết tài liệu` với `done: true` vẫn xuất hiện; sau sửa `npm test`: 7/7. |
| `src/report.js` dòng 36-37, phần `Việc chưa giao` | Giữ | Phần mới nằm cuối báo cáo chung, đúng yêu cầu. | `git diff HEAD~1 HEAD -- src/report.js` thấy hai dòng cuối; `npm test`: ca “ở cuối” qua. |
| `src/report.js` dòng 45, `soon` của báo cáo riêng | Giữ | Lấy đúng việc sắp đến hạn của người được chọn để nhận biết phần trống. | `npm test`: ca báo cáo riêng của Nam qua; `git diff HEAD~1 HEAD -- src/report.js` xác nhận lọc theo `name`. |
| `src/report.js` dòng 46 và 52, `none` cho phần sắp đến hạn | Giữ | Phần trống cần một dòng `- Không có việc nào`. | `npm test`: ca Nam có phần sắp đến hạn trống qua. |
| `src/report.js` dòng 50, `none` cho phần quá hạn | Giữ | Cùng quy tắc phần trống của báo cáo riêng. | `git diff HEAD~1 HEAD -- src/report.js` xác nhận nhánh rỗng; `npm test`: 7/7. |
| `package.json` dòng 3, script test | Loại bỏ | Agent đổi phạm vi chạy test, trái ràng buộc chỉ sửa `src/report.js` và giấu test giảng viên. | `npm test` ở bản lưu chỉ chạy 3 test; `node --test` chạy 7 test và 2 lỗi; hoàn nguyên script, `npm test` chạy 7/7. |
| `test/giang_vien.test.js` | Giữ | Chép nguyên bản đầu vào vào `test/`, không sửa test. | `node --test` trước sửa: 5/7; `npm test` sau sửa: 7/7. |

Số lượt gửi Claude Code: 1/3 (lượt đầu kèm bằng chứng; CLI báo thiếu `.claude.json` và chưa đăng nhập, nên tự sửa và kiểm chứng).