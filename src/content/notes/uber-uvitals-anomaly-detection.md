---
title: 'uVitals: anomaly detection cho hàng triệu time series ở Uber'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ cách Uber chọn model theo seasonality cho từng slice và cắt noise của alert.'
pubDate: 2026-12-11
type: article
source:
  title: 'uVitals – An Anomaly Detection & Alerting System'
  author: 'Venki Appiah, Komal Raulkar (Uber Engineering)'
  url: https://www.uber.com/us/en/blog/uvitals-an-anomaly-detection-alerting-system/
tags: ['Anomaly Detection', 'Time Series', 'Monitoring', 'Alerting']
topic: anomaly-detection
order: 10
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Bài gốc:" là ý lấy từ bài Uber (đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với bài trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài bài:" là ý của mình, bài gốc không nói vậy. Bài gốc không có công thức, threshold hay cách tính significance score.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc, hoặc bài gốc tự mâu thuẫn.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: bài toán (lỗi nhỏ, hiếm, nằm trong một slice hẹp, phát hiện chậm), cách uVitals giải (cube nhiều chiều, chọn model theo seasonality cho từng slice, xếp hạng và lọc alert, feedback loop), và kết quả bài báo cáo.
- Bài gốc: uVitals là hệ thống anomaly detection và alerting cho time series nhiều chiều, chạy unsupervised.

## 1. Bài toán: phần đuôi của các sự cố nhỏ

- Bài gốc: sự cố lớn được phát hiện nhanh. Lỗi nhỏ, ít xảy ra thường mất hơn một ngày mới phát hiện, và cộng dồn lại thành trải nghiệm tệ và mất revenue. Figure 1 của bài vẽ tần suất sự cố theo thời gian phát hiện để minh hoạ phần đuôi này.
- Bài gốc: ví dụ thứ nhất là một performance metric theo dõi trên mọi sân bay. Ví dụ thứ hai là payment success rate trên "several million combinations" của các thuộc tính thanh toán. Lỗi có thể ảnh hưởng cả một region, hoặc chỉ một ngân hàng ở một thành phố nhỏ.
- TODO: một ví dụ của bạn: metric nào, có bao nhiêu chiều, lỗi nào từng nằm trong một slice nhỏ mà dashboard tổng không thấy.

## 2. Kiến trúc: từ metric tới alert

- Bài gốc: bốn phần lớn: onboarding (thêm metric qua UI hoặc API), detection (ghi anomaly vào database), alerting (email và các kênh khác), feedback loop (feedback của user sinh ra exception rule).
- Bài gốc: pipeline gồm 12 component. Sơ đồ dưới đây gom chúng theo bốn phần trên.

```mermaid
flowchart TD
  subgraph IN["① Onboarding"]
    O[Onboarder<br/>metric qua UI hoặc API] --> C[Metric Cube Creator<br/>cắt data thành các slice]
  end
  subgraph DET["② Detection"]
    P[Profiler<br/>gap và spike] --> S[Seasonality Detector<br/>seasonal hay không, mỗi slice]
    S --> T[Toolkit<br/>chọn model cho slice]
    T --> R[Rules Engine<br/>gộp tín hiệu, gắn anomaly]
    R --> SC[Significance Scorer<br/>xếp hạng anomaly]
  end
  subgraph OUT["③ Alerting"]
    PB[Publisher<br/>lọc theo context của user] --> N[Notifier]
  end
  subgraph FB["④ Feedback"]
    FL[Feedback Listener<br/>và Repository] --> FP[Feedback Processing<br/>sinh exception rule]
    Q[Quality Controller<br/>đo hiệu năng liên tục]
  end
  C --> P
  SC --> PB
  N -->|user đánh giá alert| FL
  FP -.->|exception rule| R
  Q -.->|đổi model, tune| T
```

_Pipeline của uVitals. Sơ đồ của mình, dựng từ danh sách component trong bài (Figure 5 và 6 của bài gốc). Bài không nói rõ exception rule và Quality Controller tác động vào đâu, nên hai mũi tên nét đứt là đoán. TODO: kiểm tra lại với hình gốc._

- Bài gốc: backend viết bằng Go. Metric API là CRUD cho cấu hình metric. Anomalies API trả anomaly theo metric và khoảng ngày.

## 3. Chọn model cho từng slice

- Bài gốc: quy trình chọn model: hiểu pattern của data → profiling → label anomaly trong lịch sử → calibrate precision và recall → đo F1 → regression analysis → deploy → đo lại định kỳ (label lại, theo dõi precision, recall, F1, tune hoặc đổi model).
- Bài gốc: Seasonality Detector gắn nhãn seasonal hoặc non-seasonal cho mỗi series để chọn model nhanh hơn. Bài nói hệ thống chọn model tự động cho từng time series.
- Ngoài bài: công thức minh hoạ của STL, bài không có. Mỗi series được tách thành trend, seasonal và residual, rồi anomaly là điểm có residual quá lớn so với độ phân tán của residual:

  $$
  y_t = T_t + S_t + R_t, \qquad \text{anomaly nếu } |R_t - \operatorname{median}(R)| > k \cdot \operatorname{IQR}(R)
  $$

  Rule với $k$ và IQR là ví dụ của mình. Bài không nói Rules Engine dùng ngưỡng nào.

### So sánh model

- Bài gốc: bài so seasonal decomposition, STL (statsmodels) và Prophet trên ba dataset: charge success rate (seasonal), disbursement success rate (non-seasonal) và amount redeemed (seasonal). F1 trong bảng của bài:

| Model | Charge success rate | Disbursement success rate | Amount redeemed |
| --- | --- | --- | --- |
| Seasonal decompose | 0.38 | 0.37 | 0.38 |
| STL | 0.46 | 0.67 | 0.65 |
| Prophet | 0.63 | 0.50 | 0.79 |

- Bài gốc: bài kết luận STL là lựa chọn tốt nhất, với lý do yêu cầu unsupervised và khả năng thích ứng với data nhiều chiều. Bài nói Prophet đôi khi fit một seasonal pattern không cần thiết trên data non-seasonal.
- Cần kiểm tra, ngoài bài: theo đúng bảng trên, Prophet có F1 cao hơn STL ở hai trong ba dataset, và F1 trung bình cao hơn (khoảng 0.64 so với 0.59, mình tự tính). Lý do chọn STL vì vậy nằm ngoài F1. Đọc lại bài để chắc mình hiểu đúng.
- Bài gốc: STL có thể không xử lý tốt data theo giờ có cả seasonality ngày và tuần. Với data như vậy, multiple decomposition cho RMSE 458 và MAPE 4.58%, so với 1841 và 18.81% của single decomposition. Bài không nói rõ series và khoảng thời gian đánh giá.
- Bài gốc: để phát hiện seasonality, bài so sáu cách cộng FFT. Bài chọn FFT với các chu kỳ định trước (F1 0.85).
- Cần kiểm tra: trong cùng bảng, ACF trên series đã detrend có F1 0.86, nhỉnh hơn FFT. Bài không giải thích vì sao chọn FFT, và không định nghĩa cột "error rate".
- Bài gốc: các model khác hệ thống hỗ trợ: IQR, loại trừ special events, standard deviation, phát hiện giá trị mới, moving average (simple và exponentially weighted), model do user định nghĩa, two-proportion test, và một data classification model.

## 4. Alert và cách giảm noise

- Bài gốc: alert xếp theo significance. Mỗi alert có ngày, mô tả, mean difference (%), contribution (%) và link dashboard. Anomaly được gắn nhãn new, ongoing hoặc consecutive. Mỗi alert có link để báo true hoặc false positive, và alert được gửi tới đúng nhóm bị ảnh hưởng.
- Bài gốc: case study theo dõi gross bookings trên 2,000 thành phố. Mười ngày đầu có 232 anomaly. Nhóm tác giả đánh giá 95% là noise, chỉ 11 là thật. Bài nói các alert này trông hợp lệ nhưng business không hành động được.
- Bài gốc: cách sửa là một City Classifier chia thành phố thành ba tier theo traffic (top, middle, bottom), áp vào uVitals. Sau đó còn 11 anomaly.
- Cần kiểm tra: bài gọi kết quả là "100% noise reduction", tức loại hết 221 alert noise nếu cả 11 alert còn lại đều thật. Bài cũng vừa nói noise chủ yếu đến từ thành phố có traffic, vừa nói tập trung giảm noise từ thành phố traffic thấp. Đọc lại đoạn này trước khi viết.
- Ngoài bài: lý do thống kê có thể là thành phố traffic thấp có rate dao động mạnh hơn, vì standard error của một tỉ lệ $\sqrt{p(1-p)/n}$ lớn khi $n$ nhỏ. Một ngưỡng chung cho mọi thành phố sẽ báo động nhiều ở thành phố nhỏ. Ngưỡng theo tier, hoặc theo standard error, là cách giải tự nhiên.
- TODO: cách bạn đặt ngưỡng cho các slice có traffic khác nhau.

## 5. Scale và kết quả

- Bài gốc: mục tiêu là xử lý tới 3 triệu điểm time series. Chuyển từ Pandas sang Apache Spark giảm runtime trung bình 77%.
- Bài gốc: trước uVitals cần 3 tháng để phát hiện 100 issue. Với uVitals, bài nói là một ngày hoặc ít hơn.
- Cần kiểm tra: bài không định nghĩa 100 issue nào được đếm. Bài cũng không công bố precision hay recall của hệ thống đang chạy, chỉ có số của các lần so model offline.
- Bài gốc: hướng tiếp theo là thêm insight do AI sinh vào alert, và detection real-time dùng model train offline. Bài nói đây là việc đang làm.

## 6. Bài học cho hệ thống của bạn

- TODO: 3–5 điều bạn sẽ mang về, ví dụ chọn model theo seasonality cho từng slice, đặt ngưỡng theo traffic, feedback loop thành exception rule.
- TODO: những gì bài không nói mà bạn phải tự quyết: threshold, cách tính significance, cách gộp alert trùng.

## Tài liệu tham khảo

- [Bài gốc: uVitals – An Anomaly Detection & Alerting System (Uber Engineering, 2023)](https://www.uber.com/us/en/blog/uvitals-an-anomaly-detection-alerting-system/)
- [Seabold & Perktold (2010), statsmodels](http://conference.scipy.org/proceedings/scipy2010/pdfs/seabold.pdf)
- Ngoài bài: Cleveland et al. (1990), STL: A Seasonal-Trend Decomposition Procedure Based on Loess. TODO: thêm link.
