---
title: 'Fixed-power design: vấn đề không phải là peek, mà là peek vào cái gì'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ khi nào được dừng experiment dựa trên required sample size mà vẫn dùng t-test bình thường.'
pubDate: 2026-12-11
type: article
source:
  title: "Fixed-Power Designs: It's Not IF You Peek, It's WHAT You Peek at"
  author: 'Mårten Schultzberg (Spotify Engineering)'
  url: https://engineering.atspotify.com/2024/5/fixed-power-designs-its-not-if-you-peek-its-what-you-peek-at
tags: ['Experimentation', 'A/B Testing', 'Sequential Testing', 'Power Analysis']
topic: experimentation
order: 40
related: ['ab-testing-statistical-challenges']
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Bài gốc:" là ý lấy từ bài Spotify (đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với bài trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài bài:" là ý của mình, bài gốc không nói vậy.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc, hoặc bài gốc không đủ chi tiết.
Bài này là "home" của khái niệm peeking trong loạt bài A/B testing: các bài khác link về đây.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: bài toán (không ước lượng được sample size trước), giải pháp (fixed-power design), kết quả chính (vẫn dùng fixed-sample inference được, ít nhất khi sample lớn).
- Bài gốc: thông điệp chính là không phải kiểu peeking nào cũng làm tăng false positive rate của fixed-sample inference. Điều quan trọng là stopping rule nhìn vào phần nào của data.

## 1. Bài toán: không biết trước cần bao nhiêu user

- Bài gốc: power analysis trước experiment cần variance từ historical data. Historical data có thể không mô tả đúng outcome distribution của experiment sắp chạy.
- Bài gốc: lý do bài đưa ra là user base đa dạng và thay đổi liên tục, experiment ở market mới hoặc trên user mới khó so với lịch sử, và historical data không chứa treatment effect của variant chưa từng test. Bài gọi giả định homogeneous treatment effect là "unrealistic".
- Bài gốc: hai cách quen thuộc đều có giá. Sequential test thường kém nhạy hơn và làm bias estimator. A/A test kéo dài thời gian mà vẫn không đảm bảo sample size đúng.
- Bài gốc: ở quy mô hàng chục nghìn experiment, nếu required sample size hoá ra lớn hơn nhiều so với kế hoạch thì có thể không kéo dài hoặc tăng traffic được, vì đụng experiment khác.
- TODO: một ví dụ từ experiment của bạn, khi power analysis trước experiment lệch xa so với thực tế.

## 2. Hai câu hỏi của mọi design: khi nào dừng, khi nào phân tích

- Bài gốc: fixed-sample design chốt sample size trước bằng power analysis, thu đủ data rồi phân tích một lần.
- Bài gốc: sequential design không chốt sample size. Một stopping rule dựa trên data quyết định khi nào dừng. Dạng phổ biến nhất, thường gọi là "sequential testing", dừng khi kết quả significant.
- Bài gốc: nhiều người khuyên dùng sequential test để bắt regression, nhưng không dùng cho quyết định ship, vì vấn đề power và bias.
- Ngoài bài, TODO: một đoạn ngắn giải thích "peeking" cho người mới: xem p-value mỗi ngày và dừng khi p < 0.05 làm false positive rate vượt xa 5%. Nên tự chạy một simulation A/A nhỏ để có con số của riêng bạn.

## 3. Fixed-power design là gì

- Bài gốc: theo bài, nhiều công ty trong thực tế dùng một design lai. Họ phân tích bằng fixed-sample test, nhưng chạy tới khi sample size hiện tại vượt required sample size ước lượng từ data đã có. Nordin và Schultzberg (2024) gọi đây là fixed-power design.
- Bài gốc: dừng theo required sample size tương đương dừng theo độ rộng confidence interval, vì cả hai đều là một phép biến đổi của variance của estimator.
- Ngoài bài: công thức minh hoạ, bài gốc không có công thức. Với difference in means, hai nhóm bằng nhau, $\hat\sigma_n^2$ là variance ước lượng từ $n$ user đầu tiên và $\delta$ là effect muốn detect:

  $$
  \hat n^{*}_{n} = \frac{2\,(z_{1-\alpha/2} + z_{1-\beta})^2\,\hat\sigma_n^2}{\delta^2},
  \qquad
  \text{dừng tại } n \text{ đầu tiên mà } n \ge \hat n^{*}_{n}
  $$

- Bài gốc: Figure 1 của bài vẽ đường required sample size ước lượng của 50 experiment khi data đến dần. Experiment dừng khi đường này cắt xuống dưới sample size hiện tại. Trong ví dụ đó, điểm dừng nằm rất gần true required sample size. Bài nói khi sample lớn, vùng cắt "will often be quite narrow".
- TODO: tự vẽ lại một figure kiểu này bằng simulation của bạn, thay vì dùng hình của bài.

## 4. Vì sao peek vào variance thì không sao

- Bài gốc: paper chứng minh hai kết quả cho fixed-power design. Difference-in-means estimator là consistent cho ATE. Confidence interval của fixed-sample test có coverage đúng mức danh nghĩa khi sample lớn (asymptotically). Vậy không cần correction.
- Bài gốc: lý do là stopping rule dựa trên một hàm của sample variance "much less problematic" so với stopping rule dựa trên significance.
- Ngoài bài, cần kiểm tra với paper: trực giác có thể là với data normal, sample mean và sample variance độc lập nhau, nên một rule chỉ nhìn variance không chọn thời điểm dừng theo hướng của effect.
- Bài gốc: paper cũng đề xuất phiên bản conservative cho sample nhỏ, cho cả fixed-power design và fixed-width CI design.
- Cần kiểm tra: blog chỉ tóm tắt kết quả. Đọc điều kiện chính xác của theorem trong arXiv 2405.03487 trước khi viết phần này.
- Ngoài bài, TODO: simulation trên data A/A với ba rule (fixed n, dừng khi significant, dừng khi $n \ge \hat n^{*}_{n}$). Đo false positive rate và coverage của CI cho mỗi rule.

## 5. So với sequential testing

- Bài gốc: always-valid sequential test cho inference đúng với mọi stopping rule. Bài đưa hai lý do để vẫn ưu tiên fixed-sample inference.
  - _Point estimator:_ dừng khi significant làm estimator bị bias và overestimate effect.
  - _Power:_ experiment thường phải chạy một thời gian tối thiểu, ví dụ để qua novelty effect hoặc đủ chu kỳ các ngày trong tuần. Nếu không định dừng sớm thì sequential test lãng phí power. Nếu cấm dừng trong phần lớn experiment mà test không tính tới điều đó, test trở nên rất conservative.
- Bài gốc: bảng so sánh ba design, viết lại bằng lời của mình:

| | Sequential design | Fixed-sample design | Fixed-power design |
| --- | --- | --- | --- |
| Sample size | quyết định bởi stopping rule | chốt trước từ historical data | ước lượng lại trong lúc chạy |
| Dừng sớm | được, theo significance hay hàm bất kỳ của data | không | khi sample hiện tại vượt required sample size |
| Estimator | bias nếu dừng sớm | unbiased | consistent |
| Confidence interval | coverage ít nhất bằng mức danh nghĩa, nhưng conservative nếu không dùng tới quyền dừng sớm | coverage đúng | coverage đúng khi sample lớn |

- Ngoài bài: link sang bài về paper "Statistical Challenges in Online Controlled Experiments" (Larsen et al., cũng là nguồn bài Spotify dẫn) cho phần tổng quan về sequential testing.

## 6. Áp dụng

- Bài gốc: quy trình gợi ý là làm power analysis trước experiment, cập nhật nó trong lúc chạy, dừng khi đủ, rồi phân tích bằng fixed-sample inference. Lợi ích phụ là biết sớm data có khớp với kế hoạch không.
- Bài gốc: thách thức còn lại là design này cho phép điều chỉnh trong lúc chạy, nhưng không giải quyết bài toán lập kế hoạch ban đầu.
- Bài gốc: công cụ experimentation của Spotify (Confidence) hiển thị required sample size và effect đang được power trong lúc experiment chạy.
- TODO: tool bạn dùng có hiển thị required sample size trong lúc chạy không, và bạn sẽ đặt rule dừng thế nào.
- TODO: khi nào bạn vẫn chọn sequential test (ví dụ guardrail để bắt regression sớm).

## Tài liệu tham khảo

- [Bài gốc: Fixed-Power Designs (Spotify Engineering, 2024)](https://engineering.atspotify.com/2024/5/fixed-power-designs-its-not-if-you-peek-its-what-you-peek-at)
- [Nordin & Schultzberg (2024), paper gốc của fixed-power design](https://arxiv.org/abs/2405.03487)
- [Larsen et al. (2024), Statistical Challenges in Online Controlled Experiments](https://doi.org/10.1080/00031305.2023.2257237)
- [Fan et al. (2004)](https://doi.org/10.1081/BIP-120037195)
- [Spotify (2023): Choosing a sequential testing framework](https://engineering.atspotify.com/2023/03/choosing-sequential-testing-framework-comparisons-and-discussions/)
