---
title: 'Firebase Personalization: set-up, CMAB và cách đọc data trả về'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ cách chạy Remote Config personalization từ set-up đến phân tích kết quả trong BigQuery.'
pubDate: 2026-12-11
type: post
tags: ['Firebase', 'Remote Config', 'Personalization', 'CMAB', 'Experimentation']
topic: experimentation
order: 80
---

<!--
Scaffold. Mỗi section có vài bullet định hướng:
- "Docs:" là fact lấy từ Firebase docs (đọc ngày 2026-12-11), link ở cuối bài. Kiểm tra lại trước khi publish.
- "TODO:" là phần cần viết từ kinh nghiệm của bạn.
- "Ngoài docs:" là ý của mình, Firebase không nói vậy.
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: bài toán là gì, Firebase Personalization giải quyết thế nào, kết quả chính bạn thấy.
- TODO: bối cảnh của bạn: loại app, parameter nào được personalize, objective là gì.

## 1. Personalization là gì, khi nào dùng thay cho A/B test

- Docs: personalization tự chọn giá trị Remote Config cho từng user để tối ưu một objective. Docs gọi nó là "an automatic, individualized, continuously-improving, and perpetual A/B test".
- Docs: A/B test hợp hơn khi cần biết một variant có cải thiện statistically significant so với variant khác trước khi rollout, hoặc khi muốn tự review kết quả. Personalization hợp hơn khi không cần review thủ công.
- TODO: bảng so sánh A/B Testing và Personalization theo các cột: cách chia user, mục tiêu, thời gian chạy, kết quả đọc được.

| | Firebase A/B Testing | Personalization |
| --- | --- | --- |
| Chia user | TODO | TODO |
| Mục tiêu | TODO | TODO |
| Thời gian chạy | TODO | TODO |
| Kết quả | TODO | TODO |

## 2. CMAB hoạt động thế nào

- Docs: thuật toán là một contextual multi-armed bandit (CMAB). Mỗi alternative value (còn gọi là variant) là một arm.
- Docs: mỗi personalization học giá trị tốt nhất cho từng user riêng. Lúc đầu "context" chỉ là random sampling hoặc uncertainty, sau đó exploration và observation dần tạo ra context thật. Docs không liệt kê các signal cụ thể.
- Docs: stickiness window là 24 giờ, tức thời gian thuật toán explore một alternative value. Docs không nói rõ window này tính riêng cho từng user.
- TODO: giải thích exploration và exploitation bằng một ví dụ của bạn.
- Ngoài docs, TODO: công thức chọn arm tổng quát của contextual bandit, với $x_t$ là context của user tại lần $t$ và $\hat{\mu}(x, a)$ là reward ước lượng của arm $a$. Firebase không công bố thuật toán cụ thể, nên ghi rõ đây là mô hình minh hoạ.

$$
a_t = \arg\max_{a \in \mathcal{A}} \hat{\mu}(x_t, a)
$$

```mermaid
flowchart TD
  F[App fetch<br/>Remote Config] --> G{Group?}
  G -->|P13N| P[CMAB chọn arm<br/>theo context]
  G -->|BASELINE| B[Arm ngẫu nhiên,<br/>giữ cố định]
  P --> A[SDK log<br/>personalization_assignment]
  B --> A
  A --> O[User dùng app,<br/>log objective event]
  O --> M[Model học<br/>từ Analytics]
  M -.->|lần fetch sau| P
```

_Vòng lặp của một personalization. Sơ đồ của mình, dựng từ docs (overview, About, BigQuery). TODO: kiểm tra lại với data thật._

## 3. Set-up

### Điều kiện trước

- Docs: Google Analytics phải được bật (Settings > Integrations).
- Docs: SDK tối thiểu để log các event cần cho việc học:

| Platform | Remote Config SDK tối thiểu |
| --- | --- |
| iOS | 7.5.0 |
| Android | 20.0.3 (Firebase BoM 26.4.0) |
| C++ | 7.1.1 |
| Unity | 7.1.0 |

- Docs: app phải log objective event, và nên log thêm các Analytics event khác để personalization có context tốt hơn.
- Docs: segment nên có ít nhất 10,000 user và hơn 1,000 lần objective event mỗi tuần.

### Các bước trên console

- Docs: mở parameter (biểu tượng bút chì), chọn **Add new > Personalization**, rồi nhập từ hai alternative value trở lên, cùng kiểu dữ liệu với parameter.
- Docs: chọn objective có sẵn (User engagement time, Ad clicks, Ad impressions) hoặc gõ tên một custom event rồi chọn **Create event**.
- Docs: chọn cách đếm. COUNT đếm số event. SUM cộng một event parameter kiểu int, double hoặc float, thường tên là `value`.
- Docs: thêm tối đa hai secondary metric. Chúng không ảnh hưởng thuật toán.
- Docs: chọn targeting condition. Condition "User exists" nhắm tới mọi user của app.
- Docs: nhóm Baseline (holdout) chiếm khoảng 20% so với nhóm personalized, và kết quả được scale lên để so sánh. Docs không nói tỉ lệ này có chỉnh được không.
- TODO: screenshot từng bước và parameter thật bạn đã dùng.

### Chọn alternative value và objective

- Docs: chọn các giá trị mà bạn kỳ vọng tạo ra khác biệt lớn. Các giá trị càng khác nhau thì thuật toán học càng nhanh.
- Docs: thuật toán chỉ nhìn objective, nên objective phải bao trọn hành vi bạn muốn tối ưu.
- TODO: ví dụ của bạn về một objective chọn sai, chẳng hạn ad clicks tăng nhưng retention giảm, và cách dùng secondary metric làm guardrail.

## 4. Chạy và theo dõi

- Docs: user bắt đầu nhận giá trị personalized sau vài giờ, nhưng hệ thống cần tới 14 ngày để học về user và đạt hiệu quả tốt nhất. Docs khuyên chạy khoảng 14 ngày, lý tưởng là chạy mãi.
- Docs: xoá một personalization là không lấy lại được. Rollback hoặc import một template không có personalization cũng sẽ xoá nó.
- TODO: checklist QA trước khi publish, ví dụ kiểm tra event trong DebugView và SDK version của build đang chạy.
- TODO: bạn theo dõi gì trong 14 ngày đầu.

## 5. Đọc kết quả

### Trên console

- Docs: trang Personalizations hiển thị Total lift (chênh lệch phần trăm so với nhóm Baseline), biểu đồ theo ngày và tổng, kết quả của từng giá trị trong nhóm Baseline, và hai tab goal và additional metrics.
- Docs: docs không nói về confidence interval hay ngưỡng significance.
- Docs: nếu sau 14 ngày không có kết quả dương, có lẽ các giá trị không tạo ra khác biệt đáng kể, và docs gợi ý dừng personalization.
- Ngoài docs, TODO: kiểm tra Firebase tính lift theo trung bình mỗi user hay theo tổng. Một cách hiểu có thể là:

$$
\text{lift} = \frac{\bar{y}_{\text{P13N}} - \bar{y}_{\text{BASELINE}}}{\bar{y}_{\text{BASELINE}}}
$$

### Trong BigQuery

- Docs: mỗi lần gán personalization cho user, SDK log event `personalization_assignment`. BigQuery export của Analytics đã có sẵn event này. Data có thể trễ tới một ngày.
- Docs: các event parameter chính:

| Parameter | Kiểu | Ý nghĩa |
| --- | --- | --- |
| `personalization_id` | STRING | UUID của personalization |
| `group` | STRING | `P13N` hoặc `BASELINE` |
| `arm_index` | INTEGER | thứ tự alternative value, từ 0 đến 4 |
| `arm_key` | STRING | tên parameter |
| `arm_value` | STRING | giá trị được gán |

- Query khởi đầu, viết lại từ mẫu trong docs. TODO: thay `PROJECT_ID`, `PROPERTY_ID` và khoảng ngày.

```sql
WITH assignments AS (
  SELECT
    user_pseudo_id,
    TIMESTAMP_MICROS(event_timestamp) AS assigned_at,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'personalization_id') AS personalization_id,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'group') AS p_group,
    (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'arm_index') AS arm_index,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'arm_value') AS arm_value
  FROM `PROJECT_ID.analytics_PROPERTY_ID.events_*`
  WHERE event_name = 'personalization_assignment'
    AND _TABLE_SUFFIX BETWEEN '20261101' AND '20261130'
)
SELECT
  personalization_id,
  p_group,
  arm_index,
  arm_value,
  COUNT(*) AS assignments,
  COUNT(DISTINCT user_pseudo_id) AS users
FROM assignments
GROUP BY 1, 2, 3, 4
ORDER BY 1, 2, 3;
```

- TODO: join assignment với objective event xảy ra sau thời điểm gán, rồi so sánh P13N với BASELINE.
- Ngoài docs, TODO kiểm tra trên data: vì stickiness window là 24 giờ, một user P13N có thể có nhiều assignment với arm khác nhau. Nếu đúng vậy, cần gắn mỗi objective event với assignment gần nhất trước nó, thay vì gắn cả user với một arm.
- Ngoài docs, ý tưởng: nhóm BASELINE nhận một giá trị ngẫu nhiên cố định, nên có thể đọc nó như một A/B test giữa các arm. So sánh P13N với arm tốt nhất của BASELINE cho biết personalization có hơn việc chọn một giá trị cố định không.
- TODO: cách tính confidence interval của bạn (bootstrap, delta method hay cách khác) và lý do chọn.

## 6. Những điều mình rút ra

- TODO: 3–5 bài học từ các lần chạy thật.
- TODO: khi nào bạn sẽ không dùng personalization.

## Tài liệu tham khảo

- [Remote Config personalization: overview](https://firebase.google.com/docs/remote-config/personalization)
- [Get started with personalization](https://firebase.google.com/docs/remote-config/personalization/get-started)
- [About personalization (thuật toán và kết quả)](https://firebase.google.com/docs/remote-config/personalization/about)
- [Personalization data in BigQuery](https://firebase.google.com/docs/remote-config/personalization/bigquery)
- [Personalization use cases](https://firebase.google.com/docs/remote-config/personalization/use-cases)
