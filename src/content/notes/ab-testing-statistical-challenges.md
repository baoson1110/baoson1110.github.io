---
title: 'Năm thách thức thống kê của A/B testing online'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ bản đồ năm vấn đề thống kê của online experiment, mỗi vấn đề kèm các method chính và câu hỏi còn mở.'
pubDate: 2026-12-11
type: article
source:
  title: 'Statistical Challenges in Online Controlled Experiments: A Review of A/B Testing Methodology'
  author: 'Larsen, Stallrich, Sengupta, Deng, Kohavi, Stevens (The American Statistician, 2024)'
  url: https://arxiv.org/abs/2212.11366
tags: ['Experimentation', 'A/B Testing', 'CUPED', 'Sequential Testing', 'Interference']
topic: experimentation
order: 10
related: ['spotify-fixed-power-designs', 'delta-method-metric-analytics']
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Paper:" là ý lấy từ paper (bản arXiv v5, đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với paper trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài paper:" là ý của mình, paper không nói vậy.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc.
Bài này là "home" của CUPED và của tổng quan sequential testing trong loạt bài. Peeking: link sang bài fixed-power design. Delta method: paper này không nhắc, link sang bài delta method khi nói về ratio metric.
Bài này dài vì paper là một review. Có thể tách thành hai hoặc ba bài nếu muốn.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: A/B test online trông đơn giản, nhưng ở quy mô lớn gặp năm vấn đề thống kê: effect quá nhỏ, effect khác nhau giữa các nhóm, effect dài hạn khác ngắn hạn, muốn dừng sớm, và user ảnh hưởng lẫn nhau. Paper gom các method chính cho từng vấn đề và liệt kê câu hỏi còn mở.
- Paper: mục đích tự nêu của paper là review methodology, tóm tắt literature và đưa ra các bài toán mở, để statistician trong học thuật biết tới và bắc cầu với industry. Tác giả nói paper "may be" là một trong những review đầu tiên có hệ thống về chủ đề này.

## 1. Khung chung

- Paper: framework là potential outcomes. $Y_i(1)$ và $Y_i(0)$ là response của unit $i$ khi nhận treatment và control. Effect cần ước lượng và estimator thường dùng là:

  $$
  \tau = \frac{1}{n}\sum_{i=1}^{n} \mathbb{E}\left[Y_i(1) - Y_i(0)\right],
  \qquad
  \hat\tau = \frac{1}{n_1}\sum_{i: W_i = 1} Y_i - \frac{1}{n_0}\sum_{i: W_i = 0} Y_i
  $$

- Paper: một experiment có thể có hàng trăm metric. Phần lớn dùng để debug, một số là guardrail không được làm hại, và một số ít tạo thành OEC (overall evaluation criterion), đại lượng cần tối ưu.
- Paper: SUTVA là giả định response của một user không phụ thuộc vào việc user khác được gán nhóm nào. Section 2 tới 5 giả định SUTVA đúng. Section 6 bàn khi nó sai.
- Paper: vài con số bối cảnh. Thường hơn 50% ý tưởng không tạo ra cải thiện đáng kể, và ở vài domain tỉ lệ thất bại là 90% hoặc hơn. Các công ty lớn chạy hàng trăm experiment đồng thời, nên một user có thể nằm trong hàng trăm experiment cùng lúc.
- Bản đồ năm thách thức, viết lại thành bảng:

| Thách thức | Vì sao xảy ra | Method chính trong paper | Còn mở |
| --- | --- | --- | --- |
| ① Sensitivity | effect thật thường rất nhỏ, hoặc chỉ một phần user bị ảnh hưởng | biến đổi metric, CUPED, triggered analysis | covariate tương quan yếu, bias của triggering |
| ② Heterogeneous effects | effect khác nhau theo device, quốc gia, mức hoạt động | linear model có interaction, DML, causal tree và forest, knockoff | multiple testing khi effect nhỏ |
| ③ Long-term effects | novelty và primacy effect, chạy lâu thì mất user | model học hành vi user, surrogate | chưa có một framework chung |
| ④ Optional stopping | muốn dừng sớm treatment gây hại | SPRT, mSPRT, always-valid p-value, group sequential | nhiều metric, ratio metric, estimate không bias |
| ⑤ Interference | network và marketplace làm user ảnh hưởng lẫn nhau | cluster randomization, ego-cluster, switchback, budget-split | mất power, carryover |

_Bảng của mình, tóm từ cấu trúc của paper (Section 2 tới 6)._

## 2. Sensitivity: khi effect quá nhỏ

### Ví dụ của paper: hai công ty

- Paper: một trang e-commerce có 5% khách mua hàng trong một tuần experiment. Đơn trung bình 25 USD, độ lệch chuẩn 6 USD, nên mỗi khách chi trung bình 1.25 USD. Paper dùng công thức ước lượng nhanh $n = 16\sigma^2/\delta^2$ cho 80% power ở mức significance 5%.
  - _Công ty doanh thu 20 triệu USD một năm:_ thay đổi 5% (1 triệu USD) là đáng kể. Cần 147,456 user mỗi variant, khả thi với một startup nhỏ.
  - _Công ty doanh thu 50 tỉ USD một năm:_ thay đổi 0.02% (10 triệu USD) đã đáng kể. Cần 9.2 tỉ user mỗi variant, tức 18.4 tỉ user trong một tuần, nhiều hơn dân số Trái Đất.
- Paper: vì vậy paper nói quan niệm rằng experiment online không bao giờ thiếu sample là sai, kể cả với công ty có hàng trăm triệu user. Chạy lâu hơn cũng không phải cách tốt (xem section 4).
- Paper: thiếu power thường vì một trong ba lý do: effect đồng đều nhưng rất nhỏ, feature chỉ ảnh hưởng một phần user nên effect bị pha loãng, hoặc cần effect trên một nhóm nhỏ.
- Ngoài paper: số 16 đến từ $2(1.96 + 0.84)^2 \approx 15.7$. Link sang bài Intuition Busters, nơi công thức này được dẫn ra đầy đủ.

### Biến đổi metric

- Paper: với hàng chục hay hàng trăm metric, không có một phép biến đổi hợp cho tất cả. Các cách paper nêu: cắt bớt giá trị cực lớn (capping) cho metric lệch, đổi count và revenue thành biến nhị phân, kết hợp nhiều metric thành tổ hợp tuyến tính có trọng số, và chọn metric có "directionality" (luôn đi một hướng khi effect tốt và hướng ngược lại khi effect xấu) dựa trên các experiment cũ.

### CUPED

- Paper: control variate thay $Y_i$ bằng $Y_i^* = Y_i - \theta(X_i - \mu_x)$, với $X_i$ là covariate không bị treatment tác động. Chọn $\theta$ bằng hệ số OLS thì variance giảm theo bình phương correlation:

  $$
  \theta = \frac{\operatorname{Cov}(Y_i, X_i)}{\operatorname{Var}(X_i)},
  \qquad
  \operatorname{Var}(\bar Y^*) = (1 - \rho^2)\,\operatorname{Var}(\bar Y),
  \qquad \rho = \operatorname{Corr}(Y_i, X_i)
  $$

- Paper: CUPED (Deng et al., 2013) chọn $X_i$ là chính metric đó đo trước experiment. Nó giống ANCOVA nhưng không cần giả định linear model. Nó đã thành công cụ chuẩn, nhưng chỉ áp được cho user có data trước experiment.
- Paper: CUPED cho phép điều chỉnh phi tuyến, ví dụ học $Y$ từ các feature không bị treatment tác động bằng machine learning rồi phân tích phần dư. Khi covariate là biến phân loại, CUPED tương đương stratified sampling.
- Ngoài paper: ví dụ số. Correlation giữa metric trước và trong experiment là 0.7 thì variance còn $1 - 0.49 = 51\%$, tức cần khoảng một nửa số user để đạt cùng power.
- Paper: câu hỏi mở là làm gì khi không có covariate nào tương quan đủ mạnh. Paper nói synthetic control "show promise".
- TODO: correlation trước và trong experiment của các metric bạn hay dùng, và mức giảm variance bạn thấy trong thực tế.

### Triggered analysis

- Paper: ví dụ là đổi trang checkout. User không bao giờ tới checkout có effect bằng 0, và họ chỉ thêm noise. Chỉ phân tích user đã "trigger" (tới trang checkout) thì sample nhỏ hơn nhưng effect không bị pha loãng, nên dễ phát hiện hơn.
- Paper: user-trigger analysis giữ mọi event từ lần trigger đầu tiên, phổ biến nhất và không cần giả định về effect. Session-trigger analysis chỉ giữ session có trigger, variance thấp hơn nhưng chỉ đúng nếu effect bằng 0 ở session không trigger, điều khó kiểm chứng.
- Paper: để quy về effect trên toàn bộ user, với metric dạng cộng và chỉ khi effect ở phần không trigger bằng 0, effect bị pha loãng theo tỉ lệ user trigger:

  $$
  \tau_\Omega = \tau_\Theta \times \frac{n}{N}
  $$

  với $n$ user trigger trong $N$ user. Ratio metric và lift cần công thức khác, và paper nói các giả định này không nhất thiết thực tế.

## 3. Heterogeneous treatment effects

- Paper: ví dụ là chuyển quảng cáo chữ sang video ngắn. Traffic tăng đều ở treatment, trừ user Safari. Team muốn biết effect theo browser, và muốn kiểm tra lift có tập trung ở vài segment (quốc gia, mức hoạt động, device, thời gian) không.
- Paper: ba khó khăn: effect nhỏ nên thiếu power để thấy effect của nhóm con, so nhiều nhóm làm tăng type I error, và các nhóm con không được randomize nên lẫn correlation với causation.
- Paper: đại lượng cần ước lượng là CATE, $\tau(x) = \mathbb{E}[Y_i(1) - Y_i(0) \mid X_i = x]$. Model bán tham số của Robinson (1988) viết lại bài toán thành hồi quy phần dư, nên mở đường cho machine learning:

  $$
  Y_i - m(X_i) = \tau(X_i)\,\big(W_i - e(X_i)\big) + \varepsilon_i,
  \qquad m(x) = \mathbb{E}[Y_i \mid X_i = x],\quad e(x) = \Pr(W_i = 1 \mid X_i = x)
  $$

- Paper: các method chính: double machine learning (DML, fit $m$ và $e$ trên một phần data rồi ước lượng CATE trên phần còn lại), causal tree và causal forest (không cần tuyến tính nhưng khó diễn giải hơn và phải chia nhỏ thêm data), và Lasso với knockoff để kiểm soát false discovery rate khi chọn covariate.
- Paper: hạn chế: nhiều method dựa trên giả định khó kiểm chứng, và với effect nhỏ thì knockoff có thể quá conservative.
- Ngoài paper: link sang bài Uber causal inference, phần HTE và uplift modeling.

## 4. Effect dài hạn

- Paper: ví dụ của Bing. Nhóm thấy nhiều quảng cáo hơn có engagement khác hẳn nhóm thấy ít. So sánh lại sau khi experiment kết thúc không dùng được, vì nhiều user ở nhóm nhiều quảng cáo đã bỏ Bing, nên chỉ còn những người ở lại.
- Paper: effect ngắn hạn có thể khác dài hạn. Novelty effect là hứng thú ban đầu rồi giảm dần. Primacy effect là phản ứng ban đầu không tốt rồi tăng dần khi user quen. Vì vậy nên xem effect là một hàm của thời gian, $\tau(t)$.
- Paper: chạy lâu hơn không phải cách tốt. Chi phí cao hơn. Với identity theo cookie, experiment dài có thể mất "upwards of 75%" user vì cookie churn. User quay lại có thể nhận cả hai variant, và dùng nhiều device hay dùng chung device làm data lẫn lộn.
- Paper: các hướng thay thế: jackknife điều chỉnh bias do user nặng vào experiment sớm hơn, model của Google cho việc user "học" cách click sau khi đổi số quảng cáo, và surrogate (dùng outcome ngắn hạn có quan hệ nhân quả với outcome dài hạn, kết hợp data experiment với data quan sát dài hạn).
- Paper: paper nói chưa có một framework chung cho effect dài hạn, và surrogate là hướng "shows promise".
- TODO: một lần bạn thấy effect đổi chiều theo thời gian.

## 5. Optional stopping và sequential testing

- Paper: peeking là theo dõi p-value liên tục rồi dừng ở lần significant đầu tiên. Paper nói nó làm tăng false positive rate nghiêm trọng, nhưng không đưa con số. Dù vậy, dừng sớm treatment gây hại là cực kỳ quan trọng.
- Ngoài paper: link sang bài fixed-power design để thấy kiểu peeking nào thì không sao.
- Paper: SPRT của Wald so likelihood ratio với hai ngưỡng $B = \beta/(1-\alpha)$ và $A = (1-\beta)/\alpha$. Vượt $A$ thì bác bỏ và dừng, dưới $B$ thì chấp nhận và dừng, ở giữa thì lấy thêm data. Trung bình nó cần khoảng một nửa số quan sát so với test cố định cùng power:

  $$
  \Lambda_n = \prod_{i=1}^{n} \frac{f(y_i \mid \theta_1)}{f(y_i \mid \theta_0)}
  $$

- Paper: mSPRT lấy trung bình likelihood ratio theo một mixing density $h$, nên test được giả thuyết đối "khác 0". Từ đó có always-valid p-value: dừng lúc nào cũng giữ được type I error. Optimizely đã triển khai cách này.

  $$
  \Lambda_n^{H} = \int \prod_{i=1}^{n} \frac{f(y_i \mid \theta)}{f(y_i \mid \theta_0)}\, h(\theta)\, d\theta,
  \qquad p_n = \min\{p_{n-1},\ 1/\Lambda_n^{H}\}
  $$

- Paper: hạn chế của mSPRT: tính tối ưu chỉ chứng minh cho exponential family nên không gồm ratio metric, ghép cặp quan sát tuỳ ý, giả định độc lập có thể sai, và estimate vẫn có thể bị bias.
- Paper: group sequential method từ clinical trial đang được dùng nhiều hơn trong online experiment, và paper gọi việc điều chỉnh chúng cho online là một hướng mới nhưng nhiều triển vọng.
- Paper: cái giá chung: sequential test chưa hợp để theo dõi nhiều metric cùng lúc, và sample nhỏ hơn thì phân tích theo segment chắc chắn thiếu power.
- Ngoài paper: link sang bài Bayesian của Spotify, nơi mSPRT được chỉ ra là Bayes-factor stopping với mixing distribution đóng vai prior.

## 6. Interference

- Paper: hai ví dụ. LinkedIn thử một feature nhắn tin: bạn của user treatment có khoảng 50% khả năng ở control, nhưng vẫn nhắn nhiều hơn vì phải trả lời. Lyft thử thuật toán giá mới: treatment đặt nhiều chuyến hơn, nên control còn ít tài xế hơn. Cả hai làm so sánh trực tiếp bị lệch.
- Paper: ví dụ bằng model trong supplementary. Gọi $S_i$ là tỉ lệ bạn bè của $i$ được treatment:

  $$
  Y_i = \alpha + \beta W_i + \gamma S_i + \varepsilon_i
  $$

  Effect khi treatment tất cả so với không ai là $\beta + \gamma$. Khi randomize cân bằng, cả hai nhóm có $\mathbb{E}[S_i] = 0.5$, nên difference in means chỉ ước lượng được $\beta$ và lệch đúng $\gamma$.
- Paper: các cách thiết kế: cluster randomization (chia network thành cụm rồi randomize theo cụm, mất nhiều power vì ít cụm), ego-cluster (một user cùng một phần bạn bè, nhiều cụm hơn nên ít mất power hơn), switchback cho marketplace (cả market đổi qua lại giữa treatment và control theo thời gian, cần thời gian đệm để tránh carryover), và budget-split cho auction quảng cáo.
- Paper: cách phân tích: model hoá interference để giữ randomize theo user, nhưng model đúng interference không dễ.
- TODO: interference có xảy ra trong sản phẩm của bạn không, ví dụ leaderboard, chia sẻ, hay tài nguyên chung.

## 7. Những gì paper không bàn, và các câu hỏi còn mở

- Paper: phạm vi là một treatment so với control theo frequentist. Các chủ đề paper chỉ nhắc tới trong supplementary: Bayesian method, quantile metric, bandit, interleaving, factorial design, tương tác giữa các experiment chạy đồng thời, đạo đức của experiment, và causal inference từ data quan sát.
- Paper: câu hỏi mở cuối cùng là data. Không có hợp tác với industry thì khó phát triển và kiểm tra method, và experiment thường là data độc quyền.
- Cần kiểm tra: paper không nhắc delta method, SRM chỉ được nhắc lướt, và không có con số về mức giảm variance của CUPED hay mức tăng false positive của peeking.
- TODO: chọn hai hoặc ba thách thức bạn gặp nhiều nhất để viết sâu, phần còn lại để ở mức bảng.

## Tài liệu tham khảo

- [Paper: Larsen et al., arXiv 2212.11366](https://arxiv.org/abs/2212.11366)
- [Bản The American Statistician (2024)](https://doi.org/10.1080/00031305.2023.2257237)
- Deng et al. (2013), CUPED. TODO: thêm link.
- Johari et al. (2022), always-valid inference. TODO: thêm link.
- Kohavi, Tang & Xu (2020), Trustworthy Online Controlled Experiments.
