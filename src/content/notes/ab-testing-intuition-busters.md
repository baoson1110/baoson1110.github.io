---
title: 'Năm trực giác sai về A/B testing'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ vì sao p-value 0.05 không có nghĩa 5% khả năng sai, và vì sao post-hoc power vô dụng.'
pubDate: 2026-12-11
type: article
source:
  title: 'A/B Testing Intuition Busters: Common Misunderstandings in Online Controlled Experiments'
  author: 'Ron Kohavi, Alex Deng, Lukas Vermeer (KDD 2022)'
  url: https://doi.org/10.1145/3534678.3539160
tags: ['Experimentation', 'A/B Testing', 'Statistical Power', 'False Positive Risk']
topic: experimentation
order: 20
related: ['spotify-fixed-power-designs']
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Paper:" là ý lấy từ paper (bản của tác giả, 11 trang gồm phụ lục, đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với paper trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài paper:" là ý của mình, paper không nói vậy.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc.
Bài này là "home" của false positive risk, power thấp và winner's curse trong loạt bài. Peeking: link sang bài fixed-power design.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: năm khái niệm nghe rất hợp lý, được nhiều tool và agency quảng bá, nhưng sai, có khi sai nặng. Một ví dụ thật xuyên suốt bài cho thấy cả năm cùng lúc.
- Paper: mục tiêu của paper là mô tả từng hiểu lầm, trực giác đứng sau nó, rồi dùng lập luận thống kê để bác bỏ. Paper cũng đưa khuyến nghị để platform làm cho các lỗi này khó xảy ra hơn.

## 1. Ví dụ xuyên suốt: lift 337%

- Paper: một case study công khai trên GuessTheTest (2021) so hai landing page, chia 50/50, chạy 35 ngày:

| Variant | Visitors | Conversions | Conversion rate |
| --- | --- | --- | --- |
| Control | 82 | 3 | 3.7% |
| Treatment | 75 | 12 | 16.0% |

- Paper: bài case study báo lift 337%, p-value 0.009 và "observed power" 97%. Fisher's exact test, hợp hơn với số nhỏ, cho p = 0.013. Tác giả nói họ tin chắc kết quả này không đáng tin.
- Paper: sau góp ý của tác giả và người khác, trang này thêm ghi chú rằng experiment thiếu power và gợi ý chạy lại.
- TODO: dùng ví dụ này làm sợi chỉ đỏ: mỗi section dưới đây quay lại nó với một câu hỏi mới.

## 2. Trực giác sai thứ nhất: p = 0.05 nghĩa là 5% khả năng là false positive

- Paper: hiểu lầm là p-value 0.05 nghĩa là kết quả có 5% khả năng là false positive. Nhiều tool hiển thị "confidence" bằng $(1 - p) \times 100\%$, và người dùng đọc nó là xác suất kết quả đúng. Paper dẫn nhiều định nghĩa sai như vậy từ tài liệu của vendor và sách về A/B testing.
- Paper: p-value là xác suất thấy kết quả bằng hoặc cực đoan hơn kết quả quan sát, khi giả định mọi điều kiện của model, gồm cả $H_0$, đều đúng. Cách hiểu sai đảo ngược điều kiện, tức hỏi $P(H_0 \mid \text{kết quả})$ thay vì $P(\text{kết quả} \mid H_0)$.
- Paper: false positive risk (FPR) là xác suất một kết quả significant thật ra là false positive. Bayes' rule cho FPR theo prior $\pi = P(H_0)$, mức significance $\alpha$ và power $1 - \beta$:

  $$
  \text{FPR} = P(H_0 \mid \text{significant}) = \frac{\alpha\,\pi}{\alpha\,\pi + (1-\beta)(1-\pi)}
  $$

- Paper: một số tác giả cho rằng hầu như không bao giờ có prior đáng tin. Tác giả paper phản biện rằng công ty chạy nhiều experiment có thể ước lượng prior khá tốt từ lịch sử.
- Paper: bảng FPR theo success rate công bố của các công ty, với 80% power và ngưỡng 0.025 (chỉ đếm cải thiện significant trong test hai phía). Paper nói các success rate này tính theo cách khác nhau và không ai biết số thật, nhưng đủ để ước lượng thô:

| Nguồn | Success rate | FPR |
| --- | --- | --- |
| Microsoft | 33% | 5.9% |
| Avinash Kaushik | 20% | 11.1% |
| Bing | 15% | 15.0% |
| Booking.com, Google Ads, Netflix | 10% | 22.0% |
| Airbnb Search | 8% | 26.4% |

- Paper: con số trên là FPR trung bình cho mọi kết quả có p ≤ 0.05. Kết quả có p rất nhỏ có FPR thấp hơn, kết quả sát ngưỡng có FPR cao hơn. Nhiều variant, lặp lại cùng một ý tưởng, và linh hoạt trong xử lý data đều làm FPR tăng thêm.
- Paper: cách khắc phục: hạ ngưỡng xuống 0.01 hoặc 0.005, và với kết quả bất ngờ thì áp Twyman's law: con số trông thú vị hay khác thường thường là sai. Chỉ chấp nhận kết quả bất ngờ khi p-value rất nhỏ, và nên chạy lại.
- Paper: áp vào ví dụ: lift hơn 300% lên conversion tổng là điều tác giả chưa từng thấy trong hàng chục nghìn A/B test họ đã làm. Với power khoảng 3% (section 3), ngay cả success rate cao nhất trong bảng (33%) cũng cho FPR 63%. Muốn FPR xuống 5% với power đó, cần $\alpha$ khoảng 0.0016, nhỏ hơn nhiều so với 0.009.
- Ngoài paper, TODO: tự tính lại bảng bằng công thức trên (ví dụ Microsoft: $\alpha = 0.025$, $\pi = 2/3$, power 0.8 cho khoảng 5.9%), và thêm một hàng với success rate của team bạn nếu biết.

## 3. Trực giác sai thứ hai: experiment power thấp mà significant thì vẫn tin được

- Paper: power là xác suất phát hiện effect khi effect có thật. Với 80% power và $\alpha = 0.05$, hai nhóm bằng nhau, số user mỗi variant là:

  $$
  n = \frac{2\,(z_{1-\alpha/2} + z_{1-\beta})^2\,\sigma^2}{\delta^2} \approx \frac{16\,\sigma^2}{\delta^2}
  $$

  vì $2(1.96 + 0.84)^2 = 15.68$, làm tròn lên 16.
- Paper: áp vào ví dụ: baseline conversion 3.7%, nên $\sigma^2 = 3.7\% \times 96.3\% \approx 3.56\%$. Muốn phát hiện thay đổi tương đối 10% thì $\delta = 0.37\%$. Kết quả là cần 41,642 user mỗi variant. Experiment có khoảng 80 user mỗi variant, nên power để phát hiện thay đổi 10% chỉ khoảng 3%. Paper nói experiment như vậy vô nghĩa.
- Paper: vì sao 10% đã là lớn: ở Bing, cải thiện revenue hằng tháng từ nhiều experiment cộng lại thường chỉ ở mức một chữ số thấp. Chọn effect 10% cho một experiment đơn lẻ là giả định effect lớn, nên 41,642 user là mức tối thiểu. Effect thực tế nhỏ hơn sẽ cần nhiều user hơn.
- Paper: hai hậu quả khi power thấp. Thứ nhất, với power dưới 0.1, xác suất kết quả significant có dấu sai tiến tới 50%. Thứ hai, effect của kết quả significant bị phóng đại (winner's curse). Paper dẫn ước lượng rằng trong neuroscience, nơi power thường 8% tới 31%, effect ban đầu bị thổi phồng 25% tới 50%.
- Paper: bảng FPR ở trên, tính lại với power thấp hơn:

| Nguồn | Success rate | FPR @ 80% | FPR @ 50% | FPR @ 20% |
| --- | --- | --- | --- | --- |
| Microsoft | 33% | 5.9% | 9.1% | 20.0% |
| Avinash Kaushik | 20% | 11.1% | 16.7% | 33.3% |
| Bing | 15% | 15.0% | 22.1% | 41.5% |
| Booking.com, Google Ads, Netflix | 10% | 22.0% | 31.0% | 52.9% |
| Airbnb Search | 8% | 26.4% | 36.5% | 59.0% |

  Paper nói với power 20% và success rate như hai hàng dưới cùng, hơn một nửa các kết quả significant là false positive.
- Paper: bằng chứng từ khoa học: Open Science Collaboration (2015) chạy lại 100 nghiên cứu tâm lý học, chỉ 36% significant so với 97% ở bản gốc. Median power trong một tổng hợp các nghiên cứu neuroscience được ước lượng "conservatively" là 21%.
- Paper: khuyến nghị platform không khuyến khích chạy experiment thiếu power. Theo paper, nhiều khả năng sẽ không thấy gì significant, và nếu thấy thì có lẽ là false positive với effect bị phóng đại.
- Ngoài paper: link sang bài Bayesian của Spotify, phần winner's curse và shrinkage.

## 4. Trực giác sai thứ ba: tính power sau experiment

- Paper: hiểu lầm là lấy effect quan sát làm effect thật rồi tính "observed power". Đảo công thức power cho thấy post-hoc power chỉ là một hàm của p-value:

  $$
  1 - \beta = \Phi\!\left(z_{1-p/2} - z_{1-\alpha/2}\right)
  $$

- Paper: hệ quả: p = 0.05 luôn cho post-hoc power 50%, và mọi kết quả không significant đều có post-hoc power dưới 50%. Vài điểm trên đường cong của paper: p = 0.01 cho 73%, p = 0.1 cho 38%, p = 0.5 cho 10%.
- Paper: áp vào ví dụ: p = 0.009 cho post-hoc power 74%, nghe có vẻ ổn, trong khi power tính trước experiment chỉ 3%. Với experiment power thấp, p-value dao động rất mạnh giữa các lần chạy, nên post-hoc power là ước lượng rất nhiễu.
- Cần kiểm tra: case study tự báo observed power 97%, còn paper tính ra 74%. Paper không giải thích chênh lệch này.
- Paper: nghịch lý của Hoenig và Heisey: hai experiment cùng không significant, cái thứ nhất có observed power cao hơn. Trực giác nói cái thứ nhất ủng hộ $H_0$ mạnh hơn. Thật ra nó có p-value nhỏ hơn, tức bằng chứng chống $H_0$ mạnh hơn.
- Paper: khuyến nghị platform không hiển thị post-hoc power. Thay vào đó, yêu cầu người chạy khai báo minimum effect quan tâm trước experiment và tính power từ đó.

## 5. Trực giác sai thứ tư: nhiều tuỳ chọn phân tích thì càng tốt

- Paper: giai thoại: một team báo cáo tăng significant ở một metric chính. Khi xem scorecard, p-value không significant, chỉ thành significant khi bật tuỳ chọn "extreme outlier removal". Platform vô tình cho người dùng thử nhiều cách phân tích, tức là multiple comparisons.
- Paper: loại outlier phải không phụ thuộc vào giả thuyết. Paper dẫn một nghiên cứu cho thấy loại outlier riêng trong từng variant, thay vì trên toàn bộ data, có thể đẩy false positive rate lên tới 43%.
- Paper: peeking là một dạng khác của cùng vấn đề: theo dõi gần real-time rồi dừng khi significant làm tăng type I error đáng kể.
- Paper: "researcher degrees of freedom" và "garden of forking paths": tự do chọn khi nào dừng, loại quan sát nào, chia segment nào để báo cáo, làm false positive rate thực tế tăng mạnh, kể cả khi không ai cố tình p-hack.
- Paper: khuyến nghị: chuẩn hoá cách xử lý data trên platform. Mọi ngoại lệ như loại outlier phải khai báo trước trong cấu hình experiment, có lịch sử thay đổi. Giả thuyết mới về một segment nên khai báo trước và kiểm tra bằng một lần chạy lại.
- Ngoài paper: link sang bài fixed-power design để phân biệt kiểu peeking nguy hiểm với kiểu không sao.

## 6. Trực giác sai thứ năm: control lớn hơn thì tốt hơn

- Paper: trực giác là nhiều treatment dùng chung một control, và control lớn thì variance nhỏ. Với $k$ treatment bằng nhau, tỉ lệ control tối ưu là:

  $$
  x = \frac{1}{\sqrt{k} + 1}
  $$

  Ví dụ $k = 3$ thì control 36.6% và mỗi treatment 21.1%, thay vì 25% đều. Khi ramp-up, treatment bắt đầu ở 2% và 98% còn lại trông như control hiển nhiên.
- Paper: ba lý do thực tế khiến cách này hỏng:
  - _Triggering:_ khó tính trigger riêng cho từng treatment khi dùng chung control, nhất là khi các treatment bắt đầu vào thời điểm khác nhau.
  - _Cookie churn:_ user ở variant nhỏ dễ bị lẫn sang variant lớn khi bị randomize lại, gây sample ratio mismatch (SRM, tỉ lệ user quan sát lệch khỏi tỉ lệ thiết kế).
  - _Tài nguyên chung:_ cache giữ nhiều entry hơn cho variant lớn, nên variant lớn chạy nhanh hơn.
- Paper: kết quả mới của paper: với metric lệch (revenue, count nhiều số 0, conversion rate rất thấp) và hai nhóm không đều, t-test không giữ đúng type I error ở cả hai phía. Trong simulation A/A với một metric dạng count (khoảng 5% user khác 0, như số đêm đặt phòng), treatment 10% và control 90%, phía trái bác bỏ 5.42% và phía phải 0.85%, trong khi mỗi phía phải là 2.5%. Với hai nhóm 10% bằng nhau, hai phía là 2.35% và 2.30%. Metric thứ hai của paper (conversion rate 0.01%) cho kết quả tương tự.
- Paper: khi hai nhóm bằng nhau, skewness (độ lệch của phân phối) của hiệu số gần 0. Khi control lớn hơn nhiều, skewness của hiệu số tiến gần skewness của metric ở treatment. Paper tính rằng muốn hội tụ về normal như khi chia đều, cần khoảng 400 lần nhiều user hơn.
- Ngoài paper: lý do là khi hai nhóm cùng cỡ, phần lệch của hai trung bình bằng nhau và triệt tiêu trong hiệu số. Khi control lớn, trung bình của control gần normal hơn nhiều, nên phần lệch của treatment không còn gì để triệt tiêu.
- Paper: với hai tới bốn treatment, control chung tối ưu chỉ giảm variance "less than 10%". Tác giả cho rằng lợi ích đó không đáng so với các vấn đề trên, và khuyên không dùng control chung lớn. Khi ramp-up với control lớn hơn nhiều, nên áp correction.
- TODO: tool của bạn có cho chia variant không đều không, và bạn có từng thấy SRM vì vậy không.

## 7. Khuyến nghị cho platform

- Paper, gom lại thành bảng:

| Trực giác sai | Platform nên làm |
| --- | --- |
| p-value là xác suất sai | hiển thị FPR hoặc posterior bên cạnh p-value, hạ ngưỡng cho kết quả bất ngờ, chạy lại |
| Power thấp vẫn tin được | không khuyến khích chạy experiment thiếu power |
| Post-hoc power | không hiển thị, bắt khai báo minimum effect trước experiment |
| Nhiều tuỳ chọn phân tích | chuẩn hoá xử lý data, khai báo trước mọi ngoại lệ, lưu lịch sử cấu hình |
| Control chung lớn | chia đều, áp correction khi ramp-up |

- TODO: tool bạn dùng đang làm được những dòng nào.

## Tài liệu tham khảo

- [Paper: Kohavi, Deng & Vermeer (2022), KDD](https://doi.org/10.1145/3534678.3539160)
- [Bản của tác giả, có phụ lục](https://bit.ly/ABTestingIntuitionBusters)
- [Bảng tính và simulation của tác giả](https://bit.ly/ABTestingIntuitionBustersExtra)
- Colquhoun (2017), về false positive risk. TODO: thêm link.
- Gelman & Carlin (2014), Type S và Type M error. TODO: thêm link.
- Kohavi, Tang & Xu (2020), Trustworthy Online Controlled Experiments.
