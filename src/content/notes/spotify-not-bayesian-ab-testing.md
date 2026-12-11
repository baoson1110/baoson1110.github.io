---
title: 'Bayesian A/B testing không phải một thứ: vì sao Spotify vẫn dùng frequentist'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ mỗi lời hứa của Bayesian A/B testing cần configuration nào mới thành sự thật.'
pubDate: 2026-12-11
type: article
source:
  title: 'Why Spotify Is Not Using Bayesian A/B Testing'
  author: 'Mattias Frånberg, Mårten Schultzberg (Spotify Engineering)'
  url: https://engineering.atspotify.com/2026/9/why-spotify-is-not-using-bayesian-a-b-testing
tags: ['Experimentation', 'A/B Testing', 'Bayesian', 'Sequential Testing']
topic: experimentation
order: 50
related: ['spotify-fixed-power-designs', 'ab-testing-intuition-busters']
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Bài gốc:" là ý lấy từ bài Spotify (đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với bài trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài bài:" là ý của mình, bài gốc không nói vậy. Mọi công thức trong bài này là ngoài bài: bài gốc không có công thức.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc, hoặc bài gốc không đủ chi tiết.
Peeking: link sang bài fixed-power design. Winner's curse và false positive risk: link sang bài A/B Testing Intuition Busters.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: "Bayesian A/B testing" là cả một họ configuration với guarantee khác nhau. Configuration mặc định trên nhiều platform không cho gì hơn frequentist, có khi tệ như peeking. Configuration thật sự có lợi thì tốn công duy trì.
- Bài gốc: bài dựa trên paper của hai tác giả (arXiv 2608.12949). Paper kết luận hai framework gần nhau hơn nhiều so với những gì cuộc tranh luận gợi ý.

## 1. Một họ configuration, không phải một phương pháp

- Bài gốc: nhiều platform thương mại đã thêm Bayesian mode, ví dụ GrowthBook, LaunchDarkly, PostHog, Amplitude, Optimizely, VWO, Statsig, Eppo. Lý do thường được nêu là Bayesian hiện đại, linh hoạt, dễ diễn giải, và xử lý peeking cùng multiple testing một cách tự nhiên.
- Bài gốc: mỗi configuration gồm ba thành phần: stopping rule, prior và likelihood. Câu hỏi đúng là configuration nào đạt goal của experiment program, không phải "Bayes hay không".
- Bài gốc: ví dụ goal bài nêu: hạn chế số feature không có effect bị ship, ước lượng impact tới một độ chính xác định trước, hoặc tối thiểu một cost function theo thời gian.
- Bài gốc: các configuration và guarantee của chúng, viết lại thành bảng:

| Configuration | Guarantee theo bài |
| --- | --- |
| Flat prior, dừng khi posterior probability vượt ngưỡng (mặc định trên hầu hết platform) | false positive rate giống frequentist peeking |
| Dừng theo Bayes factor | kiểm soát false positive rate kể cả khi peek |
| Empirical Bayes prior được calibrate từ experiment cũ | shrink estimate chống winner's curse, chặn false discovery rate |
| Stopping rule theo decision theory | lúc kiểm soát được error rate, lúc không |

- Bài gốc: error rate không chỉ là chuyện của người theo frequentist. Program nào cũng sinh false positive và false negative. Câu hỏi là có muốn kiểm soát chúng không, và configuration có tham số để kiểm soát không.
- Cần kiểm tra: phần mở đầu của bài nói năm bước nhưng danh sách chỉ có bốn.

## 2. Bốn lời hứa, và điều kiện để chúng đúng

Gợi ý cấu trúc: mỗi lời hứa có ba phần: lời hứa thường nghe, điều kiện thật sự cần, và lời hứa viết lại cho đúng.

### 2.1 "Bayesian không cần sửa peeking"

- Bài gốc: lý do thường được dẫn là likelihood principle: posterior vẫn là một belief update hợp lệ, bất kể dừng lúc nào và vì sao. Bài nói điều này đúng, nhưng chỉ là một guarantee hẹp. Error rate, độ chính xác và chất lượng quyết định vẫn phụ thuộc prior và stopping rule.
- Bài gốc: configuration Bayesian được thiết kế để kiểm soát peeking là Bayes-factor stopping. Bài nói hai tác giả không biết platform nào cung cấp nó.
- Bài gốc: Figure 1 so false positive rate khi peek của năm configuration: fixed-sample, group sequential test (GST), flat prior với posterior-probability stopping, và hai bản Bayes-factor stopping. Theo caption, cả ba bản Bayesian đều tuân theo likelihood principle, nhưng chỉ hai trong số đó giữ false positive rate dưới $\alpha$.
- Cần kiểm tra: lần đọc tự động không đọc được hình. Có lẽ hai bản giữ được $\alpha$ là hai bản Bayes-factor, nhưng phải xem hình để chắc.
- Ngoài bài, TODO: simulation A/A: flat prior, kiểm tra $P(B > A) > 0.95$ mỗi ngày, đếm tỉ lệ experiment bị gọi là thắng. So với con số peeking trong bài fixed-power design.

### 2.2 "Bayesian tự xử lý multiple metrics"

- Bài gốc: hai vấn đề. Thứ nhất, error rate được chặn mà không cần correction là false discovery rate, không phải false positive rate như người đọc thường nghĩ. Thứ hai, configuration cần thiết đòi hỏi hơn nhiều so với lời hứa.
- Bài gốc: cần Bayes-factor stopping cùng một empirical Bayes prior calibrate tốt. Prior này có một point mass ở 0 cho tỉ lệ metric không có effect trong lịch sử. Bài nói tỉ lệ này chính là một dạng multiplicity correction, không phải là không có correction.
- Bài gốc: prior calibrate kém thì không chặn được false positive rate.

### 2.3 "Bayesian chống winner's curse"

- Bài gốc: bài gọi đây là lời hứa ít vấn đề nhất. Prior informative nào cũng kéo estimate về phía prior mean, nên giảm winner's curse.
- Bài gốc: nhưng hầu hết team dùng prior mặc định là flat prior. Flat prior không shrink gì cả: posterior mean bằng maximum likelihood estimate, nên winner's curse y như frequentist.
- Bài gốc: trong simulation của bài, empirical Bayes prior calibrate tốt cho estimation error thấp nhất. Prior sai thì tệ hơn GST cả về độ chính xác lẫn khả năng phát hiện effect. Hai kiểu sai được thử là kho experiment chỉ chứa experiment thắng, và gộp nhiều program khác nhau. Ngay cả prior tốt nhất có thể (oracle) cũng không cho power cao hơn GST.
- Bài gốc: vì sao empirical Bayes khó làm trong thực tế:
  - _Cần nhiều experiment:_ bài nói có khi cần hơn 200 experiment đại diện.
  - _Không gộp được metric:_ sign-up rate gần như không nhúc nhích, còn click-through của recommendation thay đổi dễ. Gộp lại thì prior quá rộng cho metric này và quá hẹp cho metric kia. Tách riêng thì mỗi metric mới phải backfill prior.
  - _Drift:_ phân phối effect thay đổi khi program bão hoà và thế giới thay đổi.
- Bài gốc: kết luận có rào đón: với hầu hết tổ chức, độ phức tạp của việc duy trì prior "likely" lớn hơn lợi ích. Tổ chức có một program trưởng thành, metric ổn định và statistician duy trì prior thì có thể thu được lợi thật.

### 2.4 "Cần Bayes để làm decision theory"

- Bài gốc: với cost function cộng chi phí false positive, false negative và chi phí lấy mẫu, policy tối ưu hoặc gần tối ưu dùng ngưỡng Bayes factor. Ngưỡng đó cũng cho guarantee về error rate. Bài nói người frequentist chọn $\alpha$ và $\beta$ từ chi phí đã ngầm chọn một cost function, và người Bayesian đặt chi phí thì thừa hưởng error rate.
- Bài gốc: ngoại lệ là expected-loss stopping (whitepaper của VWO). Rule này dừng khi expected loss theo posterior đủ nhỏ, nên khi không có effect, cuối cùng nó vẫn ship variant. Với flat prior, false positive rate khoảng 50%. Rule này tối ưu nếu ship một variant không có effect thật sự không tốn gì. Khi chi phí đó lớn hơn vài phần trăm của một effect thật điển hình, nó không còn tối ưu.
- Bài gốc: nhiều team có thể lấy phần lớn giá trị bằng cách chọn $\alpha$ và power từ cost, mà không đổi framework.
- Cần kiểm tra: trong bài, đoạn decision theory dẫn "Figure 2" nhưng hình tương ứng có caption Figure 3.

## 3. Bayes và frequentist gần nhau hơn ta nghĩ

- Bài gốc: với flat prior và model normal hai nhóm, kết quả hai bên trùng nhau về số: posterior mean bằng MLE, $P(B \text{ beats } A)$ bằng 1 trừ one-sided p-value, và ngưỡng posterior 95% tương đương vùng bác bỏ one-sided.
- Ngoài bài: viết lại bằng công thức, với $\hat\delta$ là chênh lệch quan sát và $\text{SE}$ là standard error của nó:

  $$
  P(\delta > 0 \mid y) = \Phi\!\left(\frac{\hat\delta}{\text{SE}}\right) = 1 - p_{\text{one-sided}}
  $$

- Bài gốc: mixture SPRT (mSPRT, một sequential test frequentist) chính là Bayes-factor stopping với cùng prior. Chọn mixing distribution để tối đa power tại minimum detectable effect, theo ngôn ngữ Bayesian, là đặt prior.
- Bài gốc: chuỗi lập luận: rule tối ưu cho nhiều cost function → ngưỡng Bayes factor → mSPRT → GST xấp xỉ tốt mSPRT. Vậy hai framework không đối lập.
- TODO: một hình của bạn cho chuỗi này.

## 4. Diễn giải có dễ hơn không

- Bài gốc: bài đồng ý là dễ hơn. "95% probability effect nằm giữa 0.2% và 1.1%" nghe tự nhiên hơn "95% confidence".
- Bài gốc: nhưng giá trị này bị thổi phồng. Với flat prior, mọi phát biểu xác suất ứng một-một với một đại lượng frequentist. Phát biểu chỉ khác khi có prior tốt, và prior tốt tốn công đặt, biện minh, duy trì và giải thích.
- Bài gốc: lợi thế thật bài thừa nhận: xác suất vượt một ngưỡng business, và xác suất một variant là tốt nhất. Bài đặt câu hỏi những con số này thay đổi quyết định thường xuyên tới đâu.
- Bài gốc: theo kinh nghiệm của hai tác giả, họ chưa thấy quyết định sản phẩm tệ đi vì ai đó đọc confidence interval như một phát biểu xác suất.

## 5. Vì sao Spotify chưa thêm Bayesian mode

- Bài gốc: mọi production experiment của Spotify phân tích bằng frequentist. Goal của họ: ít quyết định sai (ship thứ gây hại, hoặc ship và duy trì thứ không cải thiện gì), evidence đáng tin, kết quả khó đọc sai giữa các team, experiment dễ cấu hình và khó cấu hình sai.
- Bài gốc: hai mode song song nghĩa là hai cách lập kế hoạch, theo dõi và diễn giải, giữa các team phải phối hợp với nhau. Tới giờ, lợi ích chưa bù được chi phí đó.
- Bài gốc: configuration duy nhất bài thấy có lợi thế thật là empirical Bayes prior calibrate tốt, cho shrinkage và FDR control. Nhưng nó cần duy trì chất lượng trên mọi metric và program, và nếu sai có thể dẫn tới quyết định tệ và mất niềm tin.
- Bài gốc: bài cho rằng cuộc tranh luận framework chiếm sự chú ý lẽ ra dành cho câu hỏi khác: inference có nhất quán không, sample size calculator có khớp với cách áp decision rule không, experiment có tạo ra learning không.
- Bài gốc: lời khuyên cuối: bắt đầu từ experimentation program bạn muốn, rồi hỏi một configuration Bayesian cụ thể có cải thiện đáng kể không.

## 6. Góc nhìn của bạn

- TODO: tool bạn dùng có Bayesian mode không, configuration mặc định là gì (prior, stopping rule), và nó rơi vào hàng nào của bảng ở section 1.
- TODO: khi nào bạn thấy Bayesian thật sự giúp, ví dụ báo cáo cho stakeholder.

## Tài liệu tham khảo

- [Bài gốc: Why Spotify Is Not Using Bayesian A/B Testing (Spotify Engineering, 2026)](https://engineering.atspotify.com/2026/9/why-spotify-is-not-using-bayesian-a-b-testing)
- [Paper của hai tác giả, arXiv 2608.12949](https://arxiv.org/abs/2608.12949)
- [Bayes factor stopping](https://doi.org/10.1287/opre.2021.2135)
- [Optional stopping và Bayes factor](https://arxiv.org/abs/1602.05549)
- [Winner's curse và shrinkage trong A/B test](https://dl.acm.org/doi/10.1145/3292500.3330771)
- [Empirical Bayes với point mass, FDR](https://doi.org/10.1145/2740908.2743062)
- [Group sequential testing](https://doi.org/10.2307/2530245)
- [VWO SmartStats whitepaper (expected-loss stopping)](https://vwo.com/downloads/VWO_SmartStats_technical_whitepaper.pdf)
- [Spotify: Experiments with Learning](https://engineering.atspotify.com/2025/9/spotifys-experiments-with-learning-framework)
- [Spotify: Risk-aware product decisions with multiple metrics](https://engineering.atspotify.com/2024/03/risk-aware-product-decisions-in-a-b-tests-with-multiple-metrics)
