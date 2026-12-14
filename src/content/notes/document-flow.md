---
title: 'Cách mình tổ chức tài liệu: từ ghi chú nháp tới flashcard'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ mỗi công cụ giữ vai trò gì và một tài liệu đi qua chúng ra sao.'
pubDate: 2026-12-14
type: post
tags: ['Knowledge Management', 'PARA']
related: ['para-method']
---

<!--
Scaffold. Mỗi section có vài bullet định hướng:
- "README:" là quy ước đang chạy, lấy từ README của Drive và rulebook của Obsidian vault (đọc ngày 2026-12-14).
- "README của site này:" là README của repo website (đọc ngày 2026-12-14).
- "Skill:" là cách một skill Claude của bạn đang làm việc đó (đọc ngày 2026-12-14).
- "Bạn:" là câu trả lời của bạn trong chat ngày 2026-12-14.
- "TODO:" là phần cần viết từ kinh nghiệm của bạn.
- "Gợi ý:" là đề xuất của mình. Hệ thống hiện tại chưa làm vậy. Giữ, sửa hoặc xoá.
- "Ngoài README:" là nhận xét của mình, README không nói vậy.
Bài public: không ghi đường dẫn tuyệt đối, email, tên subfolder trong Areas, tên project trên Linear.
Xoá comment này và các bullet TODO khi viết xong.
-->

<!--
GHI CHÚ ĐỂ REVISIT KHI VIẾT CONTENT CHÍNH THỨC (ghi ngày 2026-12-14, xoá khi viết xong)
Comment này không hiện trên trang, nhưng repo là public: không thêm thông tin riêng vào đây.

A. Quyết định còn mở
1. Article clip từ web: giữ trong vault/inbox hay chuyển vào Drive cho cùng logic inbox? Gợi ý của mình là giữ trong vault và thống nhất quy tắc thay vì chỗ để: bản gốc không phải Markdown vào 00_Inbox của Drive, nguồn đã là Markdown vào vault/inbox. Lý do: clip đã là Markdown nên vào Drive chỉ thêm một chặng và một bản copy; Drive chạy stream mode nên chép sang vault là tải về rồi copy khác ổ; ảnh của clip được Obsidian xử lý trong vault. Bạn chưa chốt (mục 5).
2. Cách đánh số tầng: bạn từng gọi Apple Notes là tầng 1 và Obsidian là tầng 2, còn bài đang đánh số theo vòng đời ① ghi chú, ② lưu bản gốc, ③ chắt lọc, ④ ghi nhớ, ⑤ chia sẻ. Chọn một cách và dùng thống nhất trong bảng, diagram và tiêu đề các mục.
3. Tên bước ①: "Ghi chú" hay "Ghi nháp". Note ở lại Apple Notes nên bài đang dùng "Ghi chú". Tiêu đề bài vẫn còn chữ "ghi chú nháp".
4. Chữ "harness": tạm chưa dùng. Hai lựa chọn cho sau này: một mục gom các chốt an toàn của AI (không xoá, _to_revive, move_log, git riêng của wiki, compile từng nguồn một), hiện đang rải ở mục 4 và 5; hoặc một bài riêng tên "Document Harness" về cách để AI làm việc trên tài liệu. Tiêu đề bài này nên giữ dạng mô tả.
5. Reading Lab và wiki Obsidian cùng có thể giữ tóm tắt của một chương sách. Cần một quy tắc chia việc, ví dụ sách đọc kỹ từng chương vào Reading Lab, wiki chỉ giữ concept và link sang (mục 5).
6. Ranh giới giữa note trong Apple Notes và note .md của project hay area trên Drive (mục 3).
7. Phép thử Linear và Reminders: việc cần plan và theo dõi tiến độ vào Linear, việc làm một lần gắn với thời điểm hay nơi chốn vào Reminders. Đây là gợi ý của mình, cần bạn xác nhận (mục 8).
8. Hàng đợi link cần đọc (vault/bookmarks) có vào buổi dọn hằng tuần không (mục 9).
9. Anki: vì sao làm thẻ thẳng từ PDF thay vì từ tóm tắt trong Reading Lab (mục 6).
10. Độ dài: bài có 10 mục. Nếu quá dài, cân nhắc tách mục Hành động (Linear, Reminders, habit tracker) thành bài riêng, vì chúng không giữ tài liệu.
11. Topic: hai bài chỉ dùng chung tag Knowledge Management và PARA, chưa có topic. Tạo topic khi có thêm bài cùng chủ đề. Sau khi publish, có thể thêm link tới hai bài vào trang project "Second brain" (trường links cần URL tuyệt đối).

B. Việc trong hệ thống cần làm trước, để bài mô tả đúng
1. _restructure/HUONG-DAN-SU-DUNG.md trên Drive vẫn gọi Apple Notes là "Nháp tạm". README của Drive đã sửa ngày 2026-12-14, file này chưa.
2. Bảng vai trò ở mục 1 README của Drive chưa có website.
3. Gốc của vault/inbox còn khoảng 17 note lẻ chưa vào subfolder (đếm ngày 2026-12-14). Dọn trước khi viết mục 9, để ví dụ về nhịp dọn là thật.
4. Skill dọn inbox Drive không đụng vào vault, nên phần vault/inbox của buổi dọn hằng tuần hiện là việc làm tay. Quyết định có cần skill hay checklist riêng không.

C. Kiểm tra fact trước khi publish
1. Mọi bullet "README:", "README của site này:" và "Skill:" được đọc ngày 2026-12-14. Hệ thống đã đổi ngay trong ngày đó (dòng Apple Notes, lịch dọn), nên đọc lại README và skill lúc viết.
2. Các bullet "Bạn:" ghi lại câu trả lời trong chat. Kiểm tra lại cách diễn đạt có đúng ý bạn không.
3. Bài para-method: các ý "Forte:" lấy từ một lần đọc tự động bài của Forte. Kiểm tra lại câu trích, ví dụ Projects còn thiếu, và câu về CODE đang ghi "cần kiểm tra nguồn".
4. Còn thiếu: tên app habit tracker, cách bạn dùng Urgent và Flag, nhịp ôn Anki, một báo cáo dọn inbox thật (đã ẩn tên file cá nhân).
5. Diagram: mỗi lần sửa, mở lại trên dev server (Mermaid 12) và xem toàn bộ. Layout nhạy với các mũi tên đi vào subgraph và các link ẩn ~~~. Thêm hoặc bớt node có thể làm các nhóm lệch sang hai bên.

D. Lưu ý khi viết
1. Bài public: không ghi đường dẫn tuyệt đối (có username), email, tên subfolder trong Areas, tên project trên Linear, tên file cá nhân. Ảnh chụp màn hình phải che những thứ đó.
2. Không viết ký hiệu đô-la trần: KaTeX sẽ coi đó là công thức và build lỗi. Giá tiền viết có dấu gạch chéo ngược phía trước.
3. Mỗi khái niệm một thuật ngữ, định nghĩa ở lần đầu: bản gốc, bản chính thức, chắt lọc, promote. Nhấn rõ rằng promote lên Obsidian là trích bản .md, bản gốc vẫn ở Drive.
4. Dùng ví dụ một cuốn sách PDF đi trọn luồng (mục 2) làm xương sống, rồi các mục sau quay lại ví dụ đó.
5. Mỗi quy tắc đi kèm lý do vì sao, không chỉ mô tả.
6. Khi viết thật, bỏ hết các nhãn README:, Bạn:, Skill:, Gợi ý:, Ngoài README: và viết lại bằng giọng của bạn.
7. Frontmatter: description còn TODO, pubDate đổi sang ngày publish thật.
8. Chỉ commit và push khi bạn quyết định: mỗi lần push lên main là deploy public. Hiện hai file này chưa commit, nằm trong worktree blog-document-organization-e0c427.
-->

## Tóm tắt

- TODO: 3–4 câu: vấn đề trước đây, nguyên tắc chính, và một tài liệu đi qua hệ thống thế nào.
- README: nguyên tắc cốt lõi là mỗi tài liệu chỉ có một bản chính thức. Chỗ khác cần tài liệu đó thì link tới, không copy.
- README: mỗi công cụ giữ đúng một vai trò. Bảng ở mục 2 liệt kê các vai trò đó.

## 1. Vì sao cần một hệ thống

- TODO: tình trạng trước khi dọn: file nằm ở đâu, bao nhiêu bản trùng, mất bao lâu để tìm lại một file.
- README: các dấu hiệu cần dọn ngay là file nằm ở gốc Drive, cùng một cuốn sách ở hai nơi, folder lồng kiểu `X/X/`, file có hậu tố `(1)` hoặc tiền tố `Copy of`, và file zip nằm cạnh folder đã giải nén.
- TODO: mục tiêu của bạn, ví dụ tìm lại một tài liệu trong dưới một phút, hoặc đọc được mọi thứ trên iPad.

## 2. Toàn cảnh: mỗi công cụ một vai trò

| Bước | Công cụ | Giữ gì |
| --- | --- | --- |
| ① Ghi chú | Apple Notes | Ý nghĩ, ghi chú cá nhân. Note ở lại đây. |
| ② Lưu bản gốc | Google Drive, xếp theo PARA | Sách, paper, slide, khoá học, báo cáo, file Google, note `.md` của project và area. Không giữ article trên web, vì URL đã là bản gốc. |
| ③ Chắt lọc | Obsidian vault trên iCloud | Wiki `.md` chắt lọc từ nguồn, do Claude duy trì. Không giữ PDF, note cá nhân hay note project. |
| ③ Chắt lọc | Reading Lab trên iCloud | Tóm tắt chương sách và bài học HTML, đọc trên iPad |
| ④ Ghi nhớ | Anki | Deck theo chương sách, và deck từ vựng |
| ④ Ghi nhớ | English Vocab trên iCloud | Sổ từ vựng tiếng Anh |
| ⑤ Chia sẻ | Website này | Tóm tắt chương sách (bản copy từ Reading Lab), bài blog và trang project (bản chính thức nằm trong repo của site) |
| Hành động | Linear | Việc được lên plan rõ ràng, thường về công việc và phát triển bản thân |
| Hành động | Reminders | Việc linh tinh hằng ngày |
| Hành động | Habit tracker | Tiến độ các thói quen cần duy trì |

_Vai trò của từng công cụ. TODO: viết lại caption. Nguồn từng dòng: Drive, Obsidian và Reading Lab theo README; Apple Notes, Linear và Reminders theo câu trả lời của bạn; Anki và English Vocab theo hai skill làm flashcard và từ vựng; website theo README của site._

- TODO: một ví dụ đi trọn luồng, để người đọc thấy một tài liệu cụ thể đi qua từng bước. Ví dụ: một cuốn sách PDF tải về, nằm trong `00_Inbox`, được AI đổi tên và chuyển vào `30_Resources/Books/<chủ đề>/`, được tóm tắt từng chương trong Reading Lab, rồi vài chương thành thẻ Anki.

```mermaid
flowchart TD
  subgraph S1["① Ghi chú"]
    N["Apple Notes<br/>ý nghĩ, ghi chú cá nhân"]
  end
  subgraph S2["② Lưu bản gốc: Google Drive"]
    I["00_Inbox<br/>file mới, chưa phân loại"]
    P["PARA<br/>Projects · Areas · Resources · Archive"]
    I -->|"AI dọn hằng tuần"| P
  end
  subgraph S3["③ Chắt lọc"]
    V["Obsidian: vault/inbox → staging<br/>bản .md của nguồn"]
    W["Obsidian: wiki<br/>summaries · concepts · topics"]
    RL["Reading Lab<br/>tóm tắt chương, đọc trên iPad"]
    V -->|"Claude compile"| W
  end
  subgraph S4["④ Ghi nhớ"]
    A["Anki<br/>deck theo chương sách"]
    EV["English Vocab<br/>sổ từ vựng"]
    EV -->|"sinh deck từ vựng"| A
  end
  subgraph S6["⑤ Chia sẻ: website"]
    BK["Books<br/>bản copy từ Reading Lab"]
    BL["Blog<br/>bản chính thức nằm trong repo"]
  end
  subgraph S5["Hành động"]
    L["Linear<br/>việc có plan"]
    R["Reminders<br/>việc linh tinh hằng ngày"]
    H["Habit tracker<br/>thói quen"]
  end
  WEB(["Article trên web"]) -->|"clip thẳng"| S3
  P -->|"trích .md, tóm tắt chương"| S3
  P -.->|"một vài sách PDF"| S4
  N ~~~ I
  P ~~~ V
  W ~~~ EV
  RL -->|"script import"| S6
  A ~~~ BK
  BL ~~~ L
```

_Đường đi của một tài liệu. Sơ đồ của mình, dựng từ README của Drive, rulebook của vault và câu trả lời của bạn. Mũi tên nét đứt là luồng chỉ một phần tài liệu đi qua. Apple Notes không có mũi tên ra, vì note ở lại đó. Nhóm Hành động không giữ tài liệu: Linear chỉ chạm Drive qua tên folder trong `10_Projects` (mục 8)._

- TODO: số thứ tự tầng. Mô tả của bạn gọi Apple Notes là tầng 1 và Obsidian là tầng 2, nhưng Drive nằm giữa hai tầng đó. Bài này đánh số theo vòng đời của tài liệu (ghi chú, lưu bản gốc, chắt lọc, ghi nhớ, chia sẻ). Giữ cách này hay đổi lại?

## 3. Ghi chú: Apple Notes

- TODO: bạn ghi gì vào Apple Notes, trên thiết bị nào, và vì sao chọn Apple Notes, ví dụ vì mở nhanh trên iPhone.
- Bạn: note ở lại trong Apple Notes, không chuyển sang Obsidian.
- Ngoài README: vì note không đi đâu, Apple Notes là nơi giữ ghi chú cá nhân, không chỉ là nháp. Bài này gọi bước ① là "Ghi chú" thay cho "Ghi nháp". TODO: giữ tên nào.
- TODO: ranh giới giữa một note trong Apple Notes và một note `.md` của project hay area trên Drive. README nói từ 2026-11-25 Drive giữ các note `.md` đó.

## 4. Lưu bản gốc: Google Drive theo PARA

- TODO: một câu giới thiệu PARA, rồi link sang [bài giới thiệu PARA](/notes/para-method/).
- README: Drive là tầng raw, tức nơi chứa bản gốc. Kiến thức đã chắt lọc nằm ở Obsidian.
- README: Drive có năm folder cấp 1: `00_Inbox`, `10_Projects`, `20_Areas`, `30_Resources` và `40_Archive`. Tiền tố số giữ thứ tự của chúng. Folder `_to_revive` giữ file được đề xuất xoá, chờ bạn xem lại.
- README: cây quyết định cho một file mới có bốn bước.
  1. File thuộc một project đang chạy thì vào `10_Projects/<tên project>/`.
  2. File gắn với một trách nhiệm dài hạn, như CV, thuế hay tài chính cá nhân, thì vào `20_Areas/<area>/`.
  3. File là tài liệu tham khảo, dùng lại được sau khi project kết thúc, thì vào `30_Resources/<loại>/<chủ đề>/`.
  4. Chưa biết thì để trong `00_Inbox/` và quyết định trong buổi dọn hằng tuần.
- README: phép thử cho tài liệu tham khảo của một project là câu hỏi "Khi project kết thúc, file này còn hữu ích cho việc khác không?". Nếu có, file vào `30_Resources` và project chỉ link tới. Nếu không, file nằm trong folder project.
- README: `10_Projects` chỉ có project đang chạy trên Linear, và chỉ khi project đó có file thật. Không tạo sẵn folder rỗng.
- README: `30_Resources` xếp theo loại trước (Books, Papers, Courses, Reports, Notes, Diagrams, Templates), rồi mới theo chủ đề. Chỉ thêm chủ đề mới khi có ít nhất 5 file không vừa chủ đề nào. Mỗi nhánh sâu tối đa 3 cấp dưới folder PARA.
- Ngoài README: Forte định nghĩa Resources là các chủ đề, còn bạn xếp theo loại tài liệu trước. TODO: vì sao bạn chọn vậy.

### Inbox và buổi dọn của AI

- README: file mới tải về mà chưa phân loại thì vào `00_Inbox`. File đã rõ chỗ thì vào thẳng folder của nó theo cây quyết định. Sau mỗi buổi dọn hằng tuần, inbox phải rỗng.
- README: AI agent move ngay những file "rõ ràng", không cần bạn duyệt. Một file rõ ràng khi chỉ có một chỗ đúng theo cây quyết định, và folder đích đã tồn tại.
- README: file "chưa chắc" được để nguyên, và agent hỏi bạn. Chưa chắc nghĩa là cần tạo folder mới, khớp nhiều chỗ, tên file không đủ thông tin, file cá nhân, hoặc trùng tên với file đã có.
- README: agent đổi tên file khi move, và chỉ dựa trên tên file, không mở file. Ví dụ, nó bỏ tiền tố `Copy of`, và đổi tên sách thành dạng `Tác giả - Tên sách (Năm).pdf`.
- README: một lần move là một lần rename trong cùng Drive. Nhờ vậy file giữ được ID, link chia sẻ và lịch sử phiên bản. Mỗi lần move được ghi vào một log, nên hoàn tác được.
- README: agent không bao giờ xoá file. File cần xoá được đưa vào `_to_revive` và gắn tag Finder `To Delete`. Bạn tự xoá sau khi xem lại hằng tháng.
- TODO: một ví dụ báo cáo sau một buổi dọn thật, đã ẩn tên file cá nhân. Bạn mất bao lâu để trả lời các file "chưa chắc"?
- TODO: vì sao bạn không để AI tự quyết mọi file.

## 5. Chắt lọc: Obsidian và Reading Lab

### Obsidian: wiki do Claude viết

- README: "promote" lên Obsidian không phải là chuyển file. PDF vẫn ở Drive. Khi muốn chắt lọc một tài liệu, bạn trích một bản `.md` vào `vault/inbox/`, với trường `source_file` trỏ về file trên Drive. Không copy PDF vào vault.
- README: article trên web không lưu vào Drive, vì URL đã là bản gốc. Bạn clip `.md` thẳng vào `vault/inbox/articles/`, với trường `source_url`. Ngoại lệ là bài sau paywall hoặc có thể bị gỡ: bài đó được lưu PDF vào Drive.
- Gợi ý: giữ article clip trong vault, không chuyển sang Drive. Cái cần thống nhất là quy tắc, không phải chỗ để: bản gốc không phải Markdown thì vào `00_Inbox` của Drive, nguồn đã là Markdown thì vào `vault/inbox`, và cả hai inbox được dọn trong cùng một buổi hằng tuần (README đã có từ 2026-12-14). TODO: chọn và viết lại thành câu của bạn.
- README: vault có ba tầng. `inbox` là chỗ bạn thả nguồn mới. `staging` giữ các nguồn đang chờ hoặc đã compile, và không ai được sửa chúng. `wiki` là phần Claude viết và duy trì.
- README: mỗi lần compile một nguồn, Claude viết một trang summary, tạo hoặc cập nhật các trang concept, thêm link chéo, rồi cập nhật các trang topic và domain.

| Loại trang | Một trang là |
| --- | --- |
| summaries | Bản ghi của một nguồn, với sách là một chương |
| concepts | Một ý nguyên tử, dùng được từ nhiều nguồn |
| topics | Một bài tổng hợp so sánh hoặc nối ít nhất hai concept |
| domains | Trang mục lục cho một lĩnh vực, tạo khi có ít nhất 5 concept cùng lĩnh vực |

_Bốn loại trang của wiki, theo rulebook của vault._

- README: Claude compile từng nguồn một. Một nguồn thường chạm tới 5–15 trang, và việc xem lại sau mỗi nguồn giữ cho một ý sai không lan sang các lần compile sau.
- README: thư mục wiki có lịch sử git riêng, chỉ nằm trên máy, để hoàn tác trọn một lần compile.
- TODO: vì sao chọn Obsidian, vì sao lưu trên iCloud, ví dụ để đọc trên iPhone và iPad.
- TODO: vì sao để LLM viết wiki thay vì tự ghi chép, và bạn kiểm tra nó thế nào.
- TODO: tiêu chí của bạn: tài liệu nào đáng chắt lọc, tài liệu nào chỉ nằm ở Drive.
- TODO: ảnh chụp graph view hoặc một trang concept.

### Reading Lab: tóm tắt từng chương sách

- README: Reading Lab nằm trên iCloud Drive và giữ HTML học tập để đọc trên iPad. Nó không nằm trên Google Drive vì app Google Drive trên iOS hiển thị HTML kém.
- README của site này: mỗi chương được tóm tắt thành một file `.md` trong Reading Lab, và file đó là bản chính thức. Mục [Books](/notes/books/) của site là bản copy sinh ra từ các file đó.
- TODO: một tóm tắt chương trông thế nào, và bạn đọc nó lúc nào.
- Gợi ý: wiki Obsidian cũng có trang summary cho từng chương sách. Một chương đã có trong Reading Lab mà lại được compile vào wiki thì hai nơi cùng giữ tóm tắt của chương đó. Cần một quy tắc, ví dụ sách đọc kỹ từng chương thì vào Reading Lab, còn wiki chỉ giữ concept và link sang Reading Lab. TODO: quy tắc của bạn.

## 6. Ghi nhớ: Anki và English Vocab

### Anki

- Bạn: thẻ Anki hiện được làm thẳng từ PDF sách.
- Skill: mỗi deck đi theo chương. Mỗi thẻ là một ý chính của sách, viết bằng tiếng Anh đơn giản.
- TODO: sách nào được làm thành flashcard, và tiêu chí chọn.
- TODO: vì sao làm thẻ từ PDF thay vì từ tóm tắt trong Reading Lab.
- TODO: nhịp ôn của bạn và số thẻ mỗi ngày.

### English Vocab

- Skill: sổ từ vựng có bốn bảng: từ, cụm giao tiếp, phrasal verb và khung câu. Một script sinh một deck Anki từ cả bốn bảng, mỗi bảng thành một deck con.
- TODO: bạn thêm từ mới lúc nào, và ôn thế nào.

## 7. Chia sẻ: website

- README của site này: tóm tắt chương sách được viết trong Reading Lab, và file `.md` ở đó là bản chính thức. Một script import sinh bản copy vào repo của site, rồi site hiển thị chúng ở mục [Books](/notes/books/). Bản copy không được sửa trực tiếp trong repo.
- README của site này: bài blog và trang project được viết thẳng trong repo, mỗi bài một file Markdown. Với chúng, repo chính là bản chính thức.
- Ngoài README: vậy website giữ hai vai trò. Với sách, nó chỉ hiển thị bản copy. Với bài blog, nó vừa hiển thị vừa là nơi lưu. Bài nên nói rõ điều này, để không có vẻ trái với nguyên tắc một bản chính thức.
- README của site này: mỗi lần push lên nhánh `main`, site được build và deploy lên GitHub Pages.
- TODO: vì sao bạn viết lên website, và tài liệu nào đáng được đưa ra ngoài.
- TODO: bài này và bài về PARA là ví dụ: chúng đi từ đâu tới đây.

## 8. Hành động: Linear, Reminders và habit tracker

- Ngoài README: ba công cụ này không giữ tài liệu. Chúng giữ việc cần làm và thói quen, nên mục này ngắn.
- Bạn: Linear giữ những việc được lên plan rõ ràng, thường liên quan tới công việc và phát triển bản thân.
- README: Linear giữ task và trạng thái project, không lưu file. Folder trong `10_Projects` mang đúng tên project trên Linear. Project xong hoặc bị huỷ trên Linear thì folder của nó chuyển sang `40_Archive`.
- Bạn: Reminders nhắc những việc linh tinh hằng ngày, như đồ cần mua, hay đi tới một nơi để làm giấy tờ. Các list là Shopping, Todo và Housework. Urgent và Flag là mức ưu tiên, không phải list.
- Gợi ý: một phép thử cho người đọc. Việc cần plan và theo dõi tiến độ thì vào Linear. Việc làm một lần, gắn với một thời điểm hay một nơi, thì vào Reminders.
- TODO: khi nào một việc là Urgent, khi nào chỉ Flag.
- TODO: habit tracker là app nào, theo dõi những habit nào, và vì sao không dùng reminder lặp lại.

## 9. Nhịp dọn

| Tần suất | Việc |
| --- | --- |
| Hằng tuần, khoảng 15 phút | `00_Inbox` về rỗng. `vault/inbox` không còn file lẻ ở gốc, mỗi nguồn nằm trong subfolder theo loại. File mới tải về ở gốc Drive về đúng chỗ. File gắn tag `To Delete` vào `_to_revive`. |
| Hằng tháng | Xem lại mọi file gắn tag `To Delete` và tự xoá những gì chắc chắn bỏ. Gốc Drive chỉ còn các folder chuẩn. |
| Hằng quý | Project đã xong chuyển vào `40_Archive`. Kiểm tra file trùng trong `30_Resources`. Cập nhật danh sách chủ đề. |

_Lịch dọn, theo README của Drive._

- README: từ 2026-12-14, buổi dọn hằng tuần gồm cả `00_Inbox` của Drive và `vault/inbox` của Obsidian.
- Gợi ý: thêm hàng đợi link cần đọc vào cùng buổi dọn, để mọi chỗ nhận tài liệu mới nằm trong một checklist.
- TODO: một buổi dọn thật của bạn trông thế nào, mất bao lâu, và chuyện gì xảy ra khi bạn bỏ lỡ một tuần.

## 10. Những gì mình sẽ đổi

- TODO: điều chạy tốt và điều chưa ổn sau vài tháng dùng.
- Gợi ý: đếm số chỗ nhận tài liệu mới. Mỗi chỗ là một inbox phải dọn, nên càng ít chỗ thì hệ thống càng nhẹ.

## Tài liệu tham khảo

- [PARA: xếp tài liệu theo việc đang làm, không theo chủ đề](/notes/para-method/)
- Tiago Forte, [The PARA Method: The Simple System for Organizing Your Digital Life in Seconds](https://fortelabs.com/blog/para/)
