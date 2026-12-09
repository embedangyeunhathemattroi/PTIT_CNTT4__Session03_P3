## P3. Phản biện một lần giao quá to

- Mức AI: AI-2 (được giao agent sửa sau khi đã tự tìm ra lỗi; mọi đề xuất phải tự kiểm chứng và ghi nhật ký)
- Mức: Phân tích (nâng cao, tùy chọn)
- Kiến thức: cả bốn lesson; chia nhỏ việc, ba nguồn bằng chứng; nhật ký giữ - sửa - loại bỏ

**Bối cảnh.** Nam gộp hai việc vào một yêu cầu: (a) phần `Việc chưa giao:` cuối báo cáo chung, mỗi việc chưa xong, chưa có người một dòng `- tên việc · ngày hạn`; (b) báo cáo riêng, phần trống ghi `- Không có việc nào`. Ràng buộc: chỉ sửa `src/report.js`, giữ mọi dòng cũ, không sửa test. Agent báo: "Đã xong, test đều qua." Bản giao có một số vấn đề, đề không nói bao nhiêu.

**Yêu cầu.**

1. Dựng repo, commit bản agent giao trước khi làm gì khác. Chép `giang_vien.test.js` vào `test/`.
2. Làm lộ từng vấn đề bằng `npm test`, `git diff HEAD~1`, lệnh mới và lệnh cũ so với bản lưu. Sửa phần sai, bỏ phần ngoài phạm vi; được giao Claude Code sửa, tối đa 3 lượt gửi, mỗi lượt kèm bằng chứng. Không sửa tệp test.
3. Commit bản đã sửa. `nhat_ky.md` trong repo: ít nhất 6 dòng, ít nhất 2 dòng Giữ; phần agent làm mà bạn không nhận ghi Loại bỏ; dòng cuối ghi số lượt gửi.

**Đầu vào.** Trong `P3`, chạy `node tao_repo.js`: được `P3/todo-p3`; tệp `giang_vien.test.js`.

**Đầu ra.** Repo `todo-p3` (ít nhất 3 commit, `git status` sạch, `npm test` 7/7) và `nhat_ky.md`:

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/report.js` dòng ... | Giữ, Sửa hoặc Loại bỏ | ... | Lệnh và kết quả |
