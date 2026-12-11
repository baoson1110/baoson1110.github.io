---
title: 'Difference-in-differences: vì sao p-value của OLS sai, và ba cách sửa'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ cách chọn giữa averaging, clustered standard errors và permutation test theo số unit.'
pubDate: 2026-12-11
type: article
source:
  title: 'How to Accurately Test Significance with Difference in Difference Models'
  author: 'Bradley Doll, Jeffrey Li, Tolga Oztan (Spotify Engineering)'
  url: https://engineering.atspotify.com/2023/9/how-to-accurately-test-significance-with-difference-in-difference-models
tags: ['Causal Inference', 'Difference-in-Differences', 'Time Series', 'Experimentation']
topic: experimentation
order: 70
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Bài gốc:" là ý lấy từ bài Spotify (đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với bài trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài bài:" là ý của mình, bài gốc không nói vậy.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc, hoặc bài gốc không đủ chi tiết.
Bài này là "home" của khái niệm DiD trong loạt bài: bài Uber causal inference link về đây.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: DiD dễ hiểu, nhưng p-value mặc định của OLS sai khi data là time series có autocorrelation. Chọn cách sửa theo số unit.
- Bài gốc: kết luận của bài là permutation test cân bằng power và false positive tốt nhất khi có ít unit, còn clustered standard errors tốt hơn khi có nhiều unit. Averaging chặn false positive tốt nhưng mất nhiều power.

## 1. Khi không chạy được A/B test

- Bài gốc: hai tình huống bài nêu là một cú sốc ngoài tầm kiểm soát (COVID) và một sự kiện không thể chia control (Spotify Wrapped hằng năm).
- Bài gốc: ví dụ chính của bài là chạy marketing ngoài platform cho một podcast. Không giới hạn marketing vào một nhóm user được, nên không A/B test được. So sánh trước và sau campaign có thể sai, vì lượng nghe thay đổi vì nhiều lý do khác: platform tăng trưởng, mùa vụ, tập mới phát hành.
- Bài gốc: control là một podcast khác không có campaign, đo cùng các thời điểm.
- TODO: một ví dụ của bạn, ví dụ một campaign hay một feature launch theo quốc gia không randomize được.

## 2. DiD và model hồi quy

- Bài gốc: DiD lấy hai lần hiệu. Lần một là sau trừ trước, cho từng nhóm. Lần hai là hiệu của treatment trừ hiệu của control:

  $$
  \hat\delta_{\text{DiD}} = (\bar Y_{T,\text{post}} - \bar Y_{T,\text{pre}}) - (\bar Y_{C,\text{post}} - \bar Y_{C,\text{pre}})
  $$

- Bài gốc: giả định là nếu không có campaign, control đi cùng trend với treatment. Bài nói control phải có cùng các trend với treatment, trừ effect của marketing.
- Bài gốc: cách ước lượng thường dùng là hồi quy, với $\beta_3$ là DiD estimate. Model này xử lý được nhiều series treatment hoặc control và thêm được covariate:

  $$
  Y = \beta_0 + \beta_1\,\text{IsTreatment} + \beta_2\,\text{IsPost} + \beta_3\,(\text{IsTreatment} \times \text{IsPost}) + \varepsilon
  $$

- TODO: tự vẽ một hình parallel trends: hai đường song song trước can thiệp, tách nhau sau can thiệp.

## 3. Autocorrelation làm standard error sai

- Bài gốc: khi data có autocorrelation dương, mỗi điểm một phần được giải thích bởi điểm trước, nên data chứa ít thông tin hơn số quan sát. Phần mềm vẫn tính như các điểm độc lập, nên standard error quá nhỏ và test báo significant quá dễ. Autocorrelation âm thì ngược lại: test quá conservative.
- Bài gốc: phát hiện bằng cách tính correlation của series với chính nó lệch một kỳ, hoặc dùng Durbin-Watson test.
- Bài gốc: simulation của bài tạo các series có autocorrelation dương, gán nửa số unit là treatment, và không thêm effect nào. Với $\alpha = 0.05$, test đúng phải báo false positive khoảng 5%. OLS mặc định cho false positive rate trên 30%, tức gấp hơn năm lần.
- Ngoài bài: công thức giải thích vì sao. Với AR(1) có hệ số $\rho$, variance của trung bình $n$ điểm xấp xỉ:

  $$
  \operatorname{Var}(\bar Y) \approx \frac{\sigma^2}{n}\cdot\frac{1+\rho}{1-\rho}
  $$

  OLS dùng $\sigma^2/n$, nên bỏ qua thừa số $(1+\rho)/(1-\rho)$. Ví dụ $\rho = 0.8$ cho thừa số 9.
- Ngoài bài: Bertrand, Duflo và Mullainathan (2004) là paper kinh điển về đúng vấn đề này trong kinh tế học. Bài gốc không dẫn.

## 4. Ba cách sửa

### Averaging

- Bài gốc: lấy trung bình mỗi unit trong giai đoạn trước và sau, còn hai điểm mỗi unit. Autocorrelation biến mất, test thường dùng được.
- Bài gốc: false positive rate về khoảng 5%. Cái giá là data co lại rất nhiều, nên power giảm mạnh.

### Clustered standard errors

- Bài gốc: dùng toàn bộ data, mỗi time series là một cluster. Correlation trong cluster được ước lượng từ residual, nên autocorrelation càng lớn thì standard error càng lớn. Phần mềm thông dụng làm được, chỉ cần khai báo cluster.
- Bài gốc: lý thuyết chỉ đảm bảo standard error đúng khi số cluster tiến tới vô cùng. Với ít cluster, inference sai.
- Bài gốc: bài chỉ đưa trực giác và dẫn Cameron và Miller (2015) cho phần lý thuyết.

### Permutation test

- Bài gốc: không sửa autocorrelation, mà làm nó vô hại bằng cách so effect thật với các effect có thể xảy ra trên cùng data. Quy trình: ước lượng DiD → trừ effect khỏi series treatment ở giai đoạn sau → xáo nhãn treatment và control giữa các unit, ước lượng lại hàng nghìn lần → p-value là tỉ lệ ước lượng giả lập lớn bằng hoặc hơn effect thật.
- Bài gốc: với rất ít unit, số cách xáo nhãn quá ít nên test không bao giờ báo significant. False positive rate khi đó rất thấp, nhưng power cũng gần như không có.
- Ngoài bài, TODO: một đoạn code ngắn cho permutation test của bạn.

## 5. So sánh false positive và power

- Bài gốc, tóm lại theo số unit trong simulation của bài:

| Số unit | Averaging | Clustered SE | Permutation |
| --- | --- | --- | --- |
| Rất ít (1–5) | false positive đúng hoặc thấp hơn mức kỳ vọng | false positive cao | false positive rất thấp, gần như không báo significant |
| Ít (5–10), cần kiểm tra | đúng mức | vẫn cao | đúng mức |
| Nhiều | đúng mức | đúng mức | đúng mức, nhưng tốn compute |

- Bài gốc: simulation power dùng effect 10% tương đối ở giai đoạn sau. Mọi method đều mất power so với OLS mặc định, và đều dưới mức 80% ở quy mô data bài thử. Averaging mất nhiều power nhất. Clustered và permutation tương đương, trừ khi ít unit. Khi đó clustered có vẻ power cao hơn, nhưng vì nó báo significant quá dễ, bắt cả true lẫn false positive.
- Bài gốc: bài nói kết quả sẽ khác giữa các dataset, nên nên đọc kích thước tương đối, không phải con số chính xác.
- Cần kiểm tra: ở nhóm 5–10 unit, bài viết "permutation and clustering showed rates matching expectation", ngay sau câu nói clustering vẫn cao. Có lẽ là lỗi đánh máy của "averaging and permutation". Xem lại Figure 9 trước khi viết.
- Cần kiểm tra: bài không nói số lần simulation, số kỳ, mức autocorrelation hay số lần permutation (ngoài "thousands").
- Ngoài bài, TODO: tự chạy lại simulation với AR(1), $\rho$ cố định, số unit từ 2 đến 50. Vẽ false positive rate và power của bốn method (thêm OLS mặc định).

## 6. Chọn method nào

- Bài gốc: nhiều unit thì dùng clustered standard errors. Nếu nhiều tới mức power không thành vấn đề, averaging cũng được.
- Bài gốc: ít unit thì dùng permutation, và có thể chạy thêm method khác để đối chiếu. Ở quy mô lớn, bài khuyên tránh permutation vì tốn compute.
- Bài gốc: rất ít unit thì mọi method đều không đáng tin, và nên tìm thêm data.
- TODO: rule of thumb của bạn, và một lần bạn thấy p-value OLS mặc định đánh lừa.

## Tài liệu tham khảo

- [Bài gốc: How to Accurately Test Significance with DiD Models (Spotify Engineering, 2023)](https://engineering.atspotify.com/2023/9/how-to-accurately-test-significance-with-difference-in-difference-models)
- [Cameron & Miller (2015), A Practitioner's Guide to Cluster-Robust Inference](https://cameron.econ.ucdavis.edu/research/Cameron_Miller_JHR_2015_February.pdf)
- [Ferman, về cấu trúc cluster phức tạp hơn](https://arxiv.org/pdf/1909.01782.pdf). Cần kiểm tra: bài ghi "Ferman (2002)" nhưng link là arXiv 2019.
- [Durbin-Watson statistic](https://en.wikipedia.org/wiki/Durbin%E2%80%93Watson_statistic)
- Ngoài bài: Bertrand, Duflo & Mullainathan (2004), How Much Should We Trust Differences-in-Differences Estimates? TODO: thêm link.
