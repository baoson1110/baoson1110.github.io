---
title: 'Delta method trong metric analytics: ratio, cluster, quantile và missing data'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ cách tính variance đúng cho ratio metric và quantile metric mà không cần bootstrap.'
pubDate: 2026-12-11
type: article
source:
  title: 'Applying the Delta Method in Metric Analytics: A Practical Guide with Novel Ideas'
  author: 'Alex Deng, Ulf Knoblich, Jiannan Lu (KDD 2018)'
  url: https://arxiv.org/abs/1803.06336
tags: ['Experimentation', 'A/B Testing', 'Delta Method', 'Variance Estimation']
topic: experimentation
order: 30
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Paper:" là ý lấy từ paper (bản arXiv v4, đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với paper trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài paper:" là ý của mình, paper không nói vậy.
- "Cần kiểm tra:" là chỗ paper có vẻ in sai, hoặc lần đọc tự động không chắc.
Bài này là "home" của delta method trong loạt bài: các bài khác link về đây khi nói tới ratio metric.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: metric online là trung bình của rất nhiều user, nên xấp xỉ normal. Delta method biến các metric phức tạp (ratio, metric theo page khi randomize theo user, quantile, so sánh trước và sau) thành bài toán trung bình, với công thức đóng, chạy phân tán được và rẻ hơn bootstrap nhiều.
- Paper: tác giả giới thiệu delta method như một công cụ chung, dễ nhớ và hiệu quả cho metric analytics. Bốn ứng dụng trong paper đều đã chạy hằng ngày trên experimentation platform của nhóm tác giả.

## 1. Ý tưởng chính: model metric, không model data thô

- Paper: với data lớn, metric xấp xỉ normal theo central limit theorem. Vì vậy có thể model thẳng metric, thay vì model từng user, và dùng công thức đóng tính trên các summary statistic như tổng và tổng bình phương. Các tổng này tính phân tán được.
- Paper: delta method là khai triển Taylor bậc một. Nếu $\sqrt{n}(T_n - \theta)$ hội tụ về $N(0, 1)$, thì $\phi(T_n)$ cũng xấp xỉ normal quanh $\phi(\theta)$:

  $$
  \phi(T_n) - \phi(\theta) \approx \phi'(\theta)\,(T_n - \theta)
  \quad\Rightarrow\quad
  \sqrt{n}\,\{\phi(T_n) - \phi(\theta)\} \to N\!\left(0,\ \phi'(\theta)^2\right)
  $$

- Paper: phần khó trong thực tế là tìm đúng hàm $\phi$ biến một trung bình đơn giản thành metric cần đo. Theo tác giả, các paper trước thường xem bước này là chi tiết kỹ thuật hoặc đẩy vào phụ lục.
- TODO: một ví dụ mở bài, ví dụ CTR tính theo page trong khi randomize theo user, và câu hỏi "variance của nó là bao nhiêu".

## 2. Percent change: tỉ số của hai trung bình

- Paper: hiệu tuyệt đối khó diễn giải vì phụ thuộc thang đo, nên thường báo cáo thay đổi tương đối $(\bar Y - \bar X)/\bar X$. Cách cổ điển để có confidence interval cho tỉ số là Fieller interval, chuẩn nhưng cồng kềnh.
- Paper: delta method tuyến tính hoá tỉ số thành trung bình của các pseudo-observation, rồi cho interval:

  $$
  \frac{\bar Y}{\bar X} - 1 \ \pm\ \frac{z_{\alpha/2}}{\sqrt{n}\,\bar X}\sqrt{s_y^2 - 2\frac{\bar Y}{\bar X}s_{xy} + \frac{\bar Y^2}{\bar X^2}s_x^2}
  $$

- Paper: interval này là giới hạn của Fieller interval khi sample lớn. Paper cũng đưa một phiên bản có bias correction và một phiên bản Edgeworth cho phân phối lệch.
- Paper: simulation với ba model (normal, Poisson, Bernoulli), $n$ từ 20 tới 2000, 10,000 dataset mỗi ô. Từ $n = 200$, mọi method đều đạt coverage gần 95%. Với $n \le 50$, Fieller "seems" chính xác hơn ở vài model (ví dụ normal), các method khác tương đương, nhất là sau bias correction.
- Paper: khuyến nghị dùng delta method có bias correction (Algorithm 1), vì đơn giản và minh bạch. Algorithm 1: tính trung bình, variance, covariance → tính bias term → point estimate → variance → interval.
- Cần kiểm tra: lần đọc tự động thấy vài chỗ có thể in sai. Hệ số $g$ của Fieller có $n$ ở tử số dù text nói $g \to 0$. Bias term trong prose chia cho $(n\bar X)^2$ còn Algorithm 1 chia cho $n\bar X^2$. Algorithm 1 cộng bias term vào point estimate, trong khi khai triển bậc hai cho thấy có lẽ phải trừ. Kiểm tra với bản KDD hoặc tự khai triển trước khi viết công thức bias correction.
- Ngoài paper, TODO: một ví dụ số tính tay, ví dụ revenue per user ở hai nhóm, và đoạn code Python cho interval trên.

## 3. Randomize theo user, đo theo page

- Paper: randomization unit là đơn vị được chia ngẫu nhiên, analysis unit là đơn vị metric được tính. Khi analysis unit nhỏ hơn, ví dụ randomize theo user nhưng metric theo page, các page của cùng một user tương quan với nhau, và công thức variance i.i.d. sai.
- Paper: công thức cổ điển chỉ đúng khi mọi cluster cùng kích thước $m$ và cùng variance, với $K$ cluster, $\tau^2$ là variance giữa cluster và $\rho$ là intra-cluster correlation:

  $$
  \operatorname{Var}(\bar Y) = \frac{\sigma^2 + \tau^2}{K m}\,\{1 + (m-1)\rho\}
  $$

  Paper nói công thức này có giá trị thực tế hạn chế, vì cluster thật khác nhau về kích thước.
- Paper: delta method viết metric thành tỉ số của tổng theo cluster trên số quan sát theo cluster, $\bar Y = \bar S / \bar N$, rồi dùng lại công thức ratio:

  $$
  \operatorname{Var}(\bar Y) \approx \frac{1}{K\mu_N^2}\left(\sigma_S^2 - 2\frac{\mu_S}{\mu_N}\sigma_{SN} + \frac{\mu_S^2}{\mu_N^2}\sigma_N^2\right)
  $$

- Paper: công thức cho thấy variance của kích thước cluster $\sigma_N^2$ đóng góp đáng kể. Paper khuyên nên làm kích thước cluster đồng đều nếu được, nếu không effect nhỏ sẽ khó phát hiện.
- Paper: simulation với 1,000 cluster ba cỡ và click Bernoulli, ground truth 0.667. Công thức i.i.d. cho standard error 0.00522, trong khi độ lệch chuẩn thật là 0.00895, tức là đánh giá thấp variance. Mixed effect model cho standard error ổn (0.00956) nhưng estimate là 0.547, lệch xa 0.667. Delta method cho estimate 0.667 và standard error 0.00908.
- Paper: lý do mixed effect model bị lệch là nó cho mọi cluster trọng số bằng nhau, nên ước lượng trung bình của các trung bình cluster, không phải trung bình của toàn bộ page. Hai cái chỉ trùng khi không có heterogeneity hoặc mọi cluster cùng cỡ.
- Ngoài paper: cùng ý với clustered standard errors trong bài Spotify DiD: quan sát trong cùng cluster tương quan, nên phải tính variance ở mức cluster.
- TODO: một ví dụ của bạn, ví dụ metric theo session hay theo level khi randomize theo user.

## 4. Quantile metric

- Paper: quantile dùng cho phần đuôi, ví dụ percentile 95 hay 99 của thời gian tải trang, và median là thay thế robust cho mean. Variance của sample quantile phụ thuộc mật độ $f$ tại quantile chưa biết:

  $$
  \sqrt{n}\,\{X_{(\lfloor np \rfloor)} - F^{-1}(p)\} \to N\!\left[0,\ \frac{p(1-p)}{f\{F^{-1}(p)\}^2}\right]
  $$

- Paper: hai cách quen thuộc đều có vấn đề. Ước lượng mật độ ở phần đuôi, nơi mật độ gần 0, thì sai một chút ở mật độ thành sai nhiều ở variance. Bootstrap cần sort lại data nhiều lần, mà sort trên hệ phân tán cần shuffle data qua mạng, nên quá đắt ở quy mô lớn.
- Paper: outer confidence interval tránh được cả hai. Nó tính hai thứ hạng $L$ và $U$ từ phân phối binomial của số quan sát nằm dưới quantile, rồi lấy giá trị tại hai thứ hạng đó làm hai đầu interval. Khi data theo cluster, phần variance được thay bằng công thức delta method ở section 3.
- Paper: hai phiên bản. Pre-adjustment tính quantile trước, rồi tính variance theo cluster, rồi lấy hai thứ hạng: chính xác hơn nhưng cần hai lượt qua data. Post-adjustment lấy cả ba thứ hạng trong một lượt rồi nhân hệ số hiệu chỉnh: rẻ hơn, vì sort chiếm phần lớn chi phí nên ba quantile tốn gần bằng một.
- Paper: simulation lấy percentile 95, 10,000 lần chạy. Với 100 cluster, bootstrap chỉ đạt coverage 0.904 (normal) và 0.855 (log-normal), thấp hơn rõ so với outer CI pre-adjustment (0.947 và 0.920). Từ 1,000 cluster, mọi method đều tốt. Trong simulation chưa tối ưu của tác giả, outer CI nhanh hơn bootstrap khoảng 20 lần.
- Paper: khuyến nghị post-adjustment cho data lớn, pre-adjustment khi sample vừa hoặc nhỏ và độ chính xác quan trọng nhất.
- TODO: quantile metric nào bạn theo dõi, và bạn đang tính interval bằng cách nào.

## 5. So sánh trước và sau khi có user vắng mặt

- Paper: ví dụ là số lượt truy cập trung bình mỗi user theo tuần. Muốn đặt alert khi metric giảm mà không báo động giả, cần variance của chênh lệch giữa hai tuần, gồm cả covariance giữa hai tuần. Khó ở chỗ không phải user nào cũng xuất hiện mọi tuần, và user tích cực xuất hiện nhiều hơn, nên dữ liệu thiếu không ngẫu nhiên.
- Paper: cách làm là data augmentation. Mỗi user và mỗi tuần lưu cặp $(I_{it}, X_{it})$, với $I_{it} = 1$ nếu user xuất hiện và $X_{it} = 0$ nếu không. Metric của tuần thành tỉ số $\bar X_t / \bar I_t$, không còn dữ liệu thiếu, và delta method cho covariance giữa các tuần.
- Paper: áp vào cross-over design (nhóm một nhận treatment rồi control, nhóm hai ngược lại). Model trung bình gần như ví dụ sách giáo khoa. Phần khó nằm ở ma trận covariance, và delta method tính nó theo cách phân tán được.
- Paper: simulation với user ít gắn bó vắng mặt nhiều hơn, 1,000 lần chạy. Ground truth 6.592. Mixed effect model cho 7.129, lệch lên. Delta method cho 6.593.
- Paper: "working hypothesis" của tác giả là mixed effect model giả định cùng một effect cho user có đủ data và user chỉ xuất hiện một lần, rồi lấy trung bình có trọng số nghiêng về nhóm có đủ data.
- Cần kiểm tra: Table 4 và Table 5 của paper không khớp nhau về variance của mixed model (standard error 0.1261 bình phương là khoảng 0.0159, nhưng Table 5 ghi 0.00161).

## 6. Khi nào dùng, khi nào không

- Paper: delta method không thay thế được thiết kế experiment chặt chẽ và model xác suất cẩn thận. Cấu hình cluster tối ưu và cách randomize để lại cho nghiên cứu sau.
- TODO: bảng tra nhanh: loại metric → công thức variance → khi nào cần bootstrap.
- TODO: code. Link code của paper (aka.ms/exp/deltamethod) giờ không còn trỏ đúng, nên tự viết một bản Python ngắn cho ratio metric và cluster metric, kèm simulation kiểm tra coverage.

## Tài liệu tham khảo

- [Paper: Deng, Knoblich & Lu (2018), arXiv 1803.06336](https://arxiv.org/abs/1803.06336)
- [Bản KDD 2018](https://doi.org/10.1145/3219819.3219919). Cần kiểm tra: venue lấy từ kết quả tìm kiếm, bản arXiv không ghi.
- Ngoài paper: Deng, Lu & Litz (2017), Trustworthy analysis of online A/B tests: pitfalls, challenges and solutions. TODO: thêm link.
