---
title: 'PARA: xếp tài liệu theo việc đang làm, không theo chủ đề'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ bốn nhóm của PARA là gì và vì sao xếp theo mức độ hành động thay vì theo chủ đề.'
pubDate: 2026-12-14
type: post
tags: ['Knowledge Management', 'PARA']
---

<!--
Scaffold. Bài ngắn, giới thiệu PARA để bài về luồng tài liệu link tới. Mỗi section có vài bullet định hướng:
- "Forte:" là ý lấy từ bài "The PARA Method" của Tiago Forte (đăng 2023-02-24, cập nhật 2026-04-15, đọc tự động một lần ngày 2026-12-14), link ở cuối bài. Kiểm tra lại với bài gốc trước khi publish.
- "TODO:" là phần cần viết từ kinh nghiệm của bạn.
- "Ngoài bài của Forte:" là ý của mình, bài của Forte không nói vậy.
Ghi chú cần revisit cho cả hai bài nằm ở đầu file document-flow.md.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 2–3 câu: PARA là gì, ai đề xuất, và điểm khác chính so với cách xếp theo chủ đề.
- Forte: PARA là bốn folder cấp cao nhất, Projects, Areas, Resources và Archives. Bên trong mỗi folder là các subfolder.
- Forte: PARA dùng được cho mọi loại thông tin số, trên file system, cloud storage như Google Drive hay Dropbox, và app ghi chú.

## 1. Bốn nhóm

| Nhóm | Định nghĩa của Forte | Ví dụ của Forte | Ví dụ của bạn |
| --- | --- | --- | --- |
| Projects | Nỗ lực ngắn hạn, trong công việc hoặc đời sống, nhắm tới một mục tiêu cụ thể | TODO: kiểm tra bài có ví dụ project không | TODO |
| Areas | Những phần quan trọng của công việc và cuộc sống, cần để ý liên tục | Health, Finances, Kids, Car, Home, Marketing, Engineering | TODO |
| Resources | Các chủ đề bạn quan tâm và đang tìm hiểu | Graphic design, Coffee, Notetaking, Photography | TODO |
| Archives | Mọi thứ từ ba nhóm trên đã hết active, nhưng có thể muốn giữ để tra lại | | TODO |

- Forte: lỗi hay gặp là ghi area như thể project. Ví dụ của bài là một danh sách toàn việc không bao giờ xong, như "strategic planning" hay "vacations". Bài gọi những thứ đó là area.
- TODO: một ví dụ của bạn cho thấy khác biệt giữa project và area, ví dụ "chạy một giải marathon" và "sức khoẻ".

## 2. Xếp theo mức độ hành động, không theo chủ đề

- Forte: PARA xếp theo actionability (mức độ hành động), tức theo các project và mục tiêu bạn đang cam kết lúc này.
- Forte, lý do thứ nhất: folder chủ đề kiểu môn học ("Marketing", "Psychology") quá rộng. Giữa một ngày bận, không ai có thời gian lục tìm trong đó. Mọi thứ của một project nên nằm một chỗ.
- Forte, lý do thứ hai: một danh sách theo area không cho thấy còn bao nhiêu việc, và không bao giờ xong, nên dễ mất động lực. Project thì xong rồi tới project mới, tạo ra một nhịp thắng lợi đều đặn.
- TODO: ví dụ của bạn: trước PARA, Drive của bạn xếp theo chủ đề thế nào, và tìm lại một file khó ra sao.

## 3. Tài liệu đi vào Archives

- Forte: Archives chứa project đã xong hoặc tạm dừng, area không còn active hay không còn liên quan, và resource bạn không còn quan tâm.
- Forte: bài khuyên tách mỗi area thành các project cụ thể.
- Ngoài bài của Forte: chiều ngược lại, một resource trở thành tài liệu của project khi project bắt đầu. Bài không mô tả bước này. Quy tắc của bạn cho chỗ này nằm ở [bài về luồng tài liệu](/notes/document-flow/).

```mermaid
flowchart LR
  P["Projects<br/>có mục tiêu, sẽ xong"] -->|"xong hoặc tạm dừng"| AR(["Archives"])
  A["Areas<br/>cần để ý liên tục"] -->|"hết active"| AR
  R["Resources<br/>chủ đề đang tìm hiểu"] -->|"hết quan tâm"| AR
  A -.->|"tách thành"| P
```

_Bốn nhóm của PARA và đường đi vào Archives. Sơ đồ của mình, dựng từ bài của Forte. Mũi tên nét đứt là lời khuyên tách area thành project._

## 4. Lỗi thường gặp

- Forte: xếp theo chủ đề rộng kiểu môn học, như đã nói ở mục 2.
- Forte: hệ thống quá phức tạp. Bài viết: "Your system has to give you time, not take time." Nếu hệ thống phức tạp như cuộc sống của bạn, việc duy trì nó sẽ lấy hết thời gian.
- Forte: dùng việc "sắp xếp" để trì hoãn. Bài cho rằng phần lớn cái gọi là sắp xếp thật ra là trì hoãn đội lốt.
- TODO: lỗi bạn đã mắc khi chuyển sang PARA, và cách bạn sửa.

## 5. PARA không trả lời hết

- Ngoài bài của Forte: PARA nói một tài liệu nằm ở đâu. Nó không nói khi nào nên chắt lọc tài liệu thành ghi chú, hay khi nào biến nó thành flashcard. Phần đó ở [bài về luồng tài liệu](/notes/document-flow/).
- Ngoài bài của Forte, cần kiểm tra nguồn: PARA là một phần của phương pháp "Building a Second Brain" của Forte, cùng với CODE (Capture, Organize, Distill, Express). Bài về PARA không nhắc tới CODE.

## Tài liệu tham khảo

- Tiago Forte, [The PARA Method: The Simple System for Organizing Your Digital Life in Seconds](https://fortelabs.com/blog/para/) (Forte Labs, 2023, cập nhật 2026).
- TODO: sách _The PARA Method_ của Forte, nếu bạn đọc.
