---
title: 'Thiết kế TBS: anomaly detection lấy incident làm đơn vị báo động'
description: 'Ý tưởng và thiết kế của bản MVP một hệ thống phát hiện bất thường cho business metric của game: vấn đề của cách báo từng điểm dữ liệu, năm tầng lọc noise, severity theo tác động, và bộ công cụ điều tra nguyên nhân.'
pubDate: 2026-12-11
type: post
tags: ['Anomaly detection', 'Alerting', 'Root cause analysis', 'System design']
topic: anomaly-detection
order: 20
---

TBS là bản MVP của một hệ thống anomaly detection (phát hiện bất thường) cho các business metric của game mobile: revenue, ARPDAU (doanh thu trên mỗi người dùng hoạt động trong ngày), eCPM (doanh thu quảng cáo trên 1.000 lượt hiển thị), DAU, người dùng mới. Mỗi sáng TBS đọc dữ liệu từ warehouse, chấm từng chuỗi số theo ngày, gom những gì bất thường thành **incident** và báo vào kênh Slack của team sở hữu game.

Bài này nói về **vấn đề** mà TBS giải quyết, **hướng thiết kế**, và **những feature** mà một hệ thống như vậy cần có. Đây không phải hướng dẫn sử dụng. Mọi số trong bài là tham số thiết kế (ngưỡng, trọng số), không phải số liệu business.

## Tóm tắt

- **Vấn đề không nằm ở thuật toán phát hiện, mà ở đơn vị báo động.** Một hệ thống báo từng điểm lạ của từng chuỗi số sẽ bắn hàng chục cảnh báo rời rạc cho cùng một sự cố, và người đọc thôi tin.
- **TBS báo theo incident.** Những chuỗi số cùng dịch chuyển vì một nguyên nhân khả dĩ được gom thành một sự cố, chấm severity theo tác động tới business, rồi mới quyết định có làm phiền ai không.
- **Mỗi tầng của pipeline cắt một loại noise.** Slice quá nhỏ không được theo dõi, dữ liệu không đáng tin không được phán quyết, thay đổi quá nhỏ bị loại, nhiều ngày của một sự cố thành một đợt, và chỉ mức nặng mới gửi Slack ngay.
- **Phát hiện chỉ là nửa đầu.** Nửa sau là giúp người đọc trả lời ba câu hỏi: cái gì thay đổi, thay đổi ở đâu, và vì sao. Hệ thống xếp hạng và dẫn đường, còn kết luận là của người.

## 1. Vấn đề: phát hiện được, nhưng không ai tin

**Một hệ thống chỉ "phát hiện điểm lạ" dễ thành tiếng ồn.** Hệ thống cũ làm được việc phát hiện, nhưng có bốn kiểu lỗi lặp đi lặp lại.

- **Một sự cố, nhiều cảnh báo.** Khi eCPM tụt, eCPM của từng ad format (banner, rewarded, interstitial) và ARPDAU của banner cũng tụt theo. Mỗi chuỗi số bắn một signal riêng, nên cùng một ngày có năm cảnh báo cho cùng một chuyện. Thêm mỗi quốc gia, mỗi platform là thêm một lần nhân. Một sự cố kéo dài vài ngày lại bắn mỗi ngày một lần.
- **Mọi cảnh báo cùng một mức.** Một thay đổi dưới 2% của eCPM cũng được gắn mức MEDIUM, giống hệt một cú sụt lớn của revenue. Khi mọi thứ đều "medium", người đọc không biết nên mở cái nào trước.
- **Không có sàn thực tế.** Không có ngưỡng độ lớn tối thiểu (magnitude floor) hay ngưỡng volume tối thiểu, không có cooldown, không có cách chấm theo tác động. Một slice rất nhỏ dao động mạnh vẫn được báo. Một ngày thiếu dữ liệu bị điền bằng 0 và trông như một cú sụt.
- **Cấu hình và phản hồi không có chủ.** Mỗi tổ hợp "metric × dimension × filter" là một dòng cấu hình tạo tay, không có template hay người sở hữu. Nhãn đúng/sai của người dùng không ghi ai gắn, lúc nào, và không quay lại cải thiện hệ thống.

**Kết luận: đơn vị alert là "một điểm của một series".** Một series là một chuỗi số theo ngày của một metric trên một lát cắt dữ liệu. Vấn đề không phải thiếu thuật toán. Vấn đề là hệ thống báo từng điểm của từng series, thay vì báo từng sự cố của một game. Thiết kế mới bắt đầu từ việc đổi đơn vị đó.

## 2. Ai dùng, và họ hỏi gì

Hai nhóm người dùng hỏi hai loại câu hỏi khác nhau, nên cần hai lối vào khác nhau.

| | **PO** (Product Owner) | **DA** (Data Analyst) |
|---|---|---|
| Mục tiêu | Biết game có sự cố không, nặng không, cần làm gì | Tìm nguyên nhân, xác nhận thật hay giả, giữ hệ thống ít noise |
| Tần suất | Mỗi sáng, và khi có Slack alert | Hằng ngày, đào sâu khi có incident |
| Kỹ năng | Hiểu business, không đọc z-score | Hiểu thống kê, SQL, định nghĩa metric |
| Câu hỏi | "Có gì bất thường? Nặng không? Do đâu?" | "Slice nào gây ra? Có trùng release hay A/B test không? Model có sai không?" |
| Bắt đầu từ | Kênh Slack của team | Trang incident, trang khám phá dữ liệu, trang quản lý monitor |

**Mục tiêu đặt ra lúc thiết kế** là PO đọc hết alert của một ngày trong dưới 5 phút, và ít nhất 70% alert là thật. Đây là mục tiêu, chưa phải kết quả đo được.

Từ hai persona này ra năm user journey: PO triage (sàng lọc) buổi sáng từ Slack; DA điều tra nguyên nhân một incident; DA quản lý monitor (đăng ký, tune, mute); DA đánh giá và cải thiện model từ phản hồi; và ai cũng có thể khám phá chủ động một metric mà chưa có alert.

## 3. Bảy nguyên tắc thiết kế

Mọi quyết định ở các phần sau truy ngược về bảy nguyên tắc này.

1. **Incident là đơn vị alert.** Signal thô không bao giờ đi thẳng ra Slack.
2. **Ý nghĩa thống kê là điều kiện cần, chưa đủ.** Thay đổi còn phải đủ lớn về mặt thực tế (min effect của metric) và slice phải đủ lớn (min volume).
3. **Không có dữ liệu tốt thì không phán quyết.** Ngày thiếu dữ liệu, dữ liệu đến muộn hay lịch sử nhiều lỗ được ghi là "no verdict", không thành alert.
4. **Nhiều detector để phân loại và xác nhận, không để cộng dồn.** Mỗi loại bất thường có một rule riêng, và một spike cần detector chính cộng với các detector xác nhận đồng ý.
5. **Severity đo tác động, không đo độ hiếm.** Severity là độ lệch nhân tỉ trọng business của slice, nhân tầm quan trọng của metric, cộng thêm độ kéo dài.
6. **Quản lý bằng template, không tạo tay từng series.** Một monitor khai báo một lần rồi tự tách ra các series.
7. **Phản hồi đóng vòng.** Mỗi đánh giá của người dùng có tác giả, thời điểm, lý do, và đổ về số đo chất lượng cùng đề xuất tuning.

## 4. Pipeline: năm tầng, mỗi tầng cắt một loại noise

**Ý tưởng trung tâm: noise được cắt dần qua từng tầng, trước khi tới mắt người.** Mỗi tầng nhận đầu ra của tầng trước và loại bỏ một kiểu noise riêng.

```mermaid
flowchart TD
  W[("Warehouse")] -->|"bảng theo ngày"| F["① Fan-out"]
  F -->|"series"| E["② Evaluate"]
  E -->|"verdict của từng ngày"| A["③ Episode"]
  A -->|"anomaly"| I["④ Incident"]
  I -->|"incident + severity"| N["⑤ Notify"]
  N -->|"Critical, High"| S1(["Slack alert"])
  N -->|"Medium"| S2(["Daily digest"])
  N -->|"Low"| S3(["Chỉ hiện trên UI"])
```

_Hình 1. Năm tầng của pipeline và thứ đi qua mỗi tầng. Bảng dưới nói mỗi tầng cắt loại noise nào. Sơ đồ của mình, dựng từ tài liệu thiết kế của TBS._

| Tầng | Vào → ra | Noise bị cắt |
|---|---|---|
| **① Fan-out** | Monitor → các series | Slice quá nhỏ (dưới tỉ trọng tối thiểu, hoặc ngoài top N) không bao giờ được theo dõi. |
| **② Evaluate** | Series × ngày → verdict | Ngày dữ liệu không đủ tin nhận "no verdict". Ngày dưới min effect hoặc min volume bị loại (suppressed). |
| **③ Episode** | Các ngày bất thường liên tiếp → một anomaly | Năm ngày của cùng một sự cố là một anomaly, không phải năm signal. |
| **④ Incident** | Anomaly liên quan → một incident có severity | Metric con và slice con được gom vào một incident. |
| **⑤ Notify** | Incident → Slack | Chỉ mức cao gửi ngay. Mức trung bình vào bản tin hằng ngày. Mức thấp chỉ ở UI. Không gửi lại khi sự cố tiếp diễn. |

**Chạy lại không tạo gì mới.** Pipeline xử lý tuần tự từng ngày, và mỗi series nhớ ngày cuối cùng đã chấm. Vì vậy chạy lại một ngày không tạo thêm incident hay message nào. Dựng lại lịch sử (backfill) cũng cho đúng kết quả mà các lần chạy hằng ngày sẽ cho, và có test kiểm tra điều này. Tính chất này cho phép backtest một cấu hình trên quá khứ và tin rằng nó phản ánh đúng cái sẽ xảy ra khi chạy thật.

## 5. Detection: ngày này có khác lịch sử của chính nó không?

Với mỗi series và mỗi ngày, TBS trả lời một câu hỏi: **ngày này có khác thường so với lịch sử của chính series không, và khác đủ nhiều để đáng quan tâm không?** Hai vế của câu hỏi được tách thành hai bước riêng: các rule thống kê trả lời vế đầu, các gate trả lời vế sau.

### 5.1 Expected value học từ chính series

**Expected là giá trị TBS dự kiến cho ngày đó, chỉ dùng dữ liệu trước ngày đó.** Nó có ba phần.

- *Mức (level):* median của 14 ngày bình thường gần nhất, sau khi đã khử yếu tố ngày trong tuần.
- *Hệ số ngày trong tuần:* mỗi thứ có hệ số nhân riêng, học từ 8 tuần gần nhất, vì thứ Bảy của một game thường khác thứ Ba. Ngày lễ trong lịch của game được coi như Chủ nhật.
- *Độ dao động σ:* ước lượng robust (MAD, ít bị kéo bởi ngày bất thường) của phần dư tương đối, tức observed / expected − 1, trong 56 ngày. σ có sàn 1% của expected.

**Mọi ngưỡng tính bằng bội số của σ.** Nhờ vậy một series vốn ồn có ngưỡng rộng, một series ổn định có ngưỡng hẹp, và cùng một bộ tham số dùng được cho mọi metric. Sàn 1% giữ cho một series gần như phẳng không bắn vì những dao động rất nhỏ.

**Baseline không được học từ chính sự cố.** Đây là điểm hệ thống cũ thiếu, và có hai cơ chế.

- *Loại điểm bất thường:* ngày lệch quá 3σ bị loại khỏi phần tính baseline trong 28 ngày. Nếu không, sự cố sẽ "dạy" model rằng nó là bình thường, và khi metric phục hồi thì chính sự phục hồi lại trông như một bất thường mới.
- *Chấp nhận mức mới:* nếu độ lệch kéo dài (khoảng 80% của 14 ngày gần nhất đều lệch), TBS coi đó là **new normal** và baseline thích nghi theo. Một thay đổi có chủ đích và lâu dài không bị báo mãi.

### 5.2 Ba rule, mỗi rule một kiểu thay đổi

**Gộp nhiều detector bằng phép "cái nào bắn cũng được" (union) sẽ nhân noise lên.** Mỗi detector có tỉ lệ báo nhầm riêng, và union cộng chúng lại. TBS làm ngược lại: mỗi **kiểu** bất thường có một rule, và rule đòi các detector đồng ý với nhau.

![Ba kiểu thay đổi mà ba rule bắt, trên dữ liệu giả lập](./figures/tbs-anomaly-detection-design/fig-three-rules.svg)

_Hình 2. Ba kiểu thay đổi mà ba rule bắt. Trục dọc là độ lệch so với expected, với σ = 3%. Ở panel trend, độ lệch được tính so với mức trước khi trôi; trong TBS, rule trend so median 7 ngày gần nhất với 14 ngày trước đó, vì level của expected sẽ dần đi theo một độ trôi chậm. Dữ liệu giả lập và vị trí các marker được vẽ tay để minh hoạ từng rule, không do code của TBS tính. Ngưỡng theo policy mặc định._

| Rule | Bắt kiểu thay đổi | Điều kiện (policy mặc định) |
|---|---|---|
| **Point** · spike / sharp drop | Một ngày lệch hẳn | Ra ngoài ±3.5σ quanh expected (vùng xám, gọi là single-day range), **và** ít nhất 2 trong 3 detector xác nhận đồng ý. |
| **Shift** · sustained drop / increase | Mức của series dời đi và ở lại, kể cả khi không ngày nào ra khỏi vùng xám | CUSUM (tổng cộng dồn các độ lệch cùng hướng) vượt 6σ, **và** ít nhất 3 trong 4 ngày gần nhất lệch quá 2σ cùng hướng (đường chấm). |
| **Trend** · gradual increase / decline | Mức trôi dần một hướng, không ngày nào nổi bật | Median trượt 7 ngày trôi đều (Kendall tau ≥ 0.7) và bất thường so với độ trôi thường thấy của chính series, và không một ngày nào chiếm quá nửa độ trôi. |

**Ba detector xác nhận của rule point** nhìn cùng một ngày từ ba góc: so với hôm qua (day-over-day), so với cùng thứ tuần trước (week-over-week), và so với Bollinger band 20 ngày. Rule đòi **hai** phiếu vì Bollinger band gần như luôn đồng ý với detector chính, nên một phiếu chứng minh rất ít. Một policy thử nghiệm thêm isolation forest (một mô hình học "ngày bình thường trông thế nào") làm detector xác nhận thứ tư.

**Trong CUSUM, một ngày đơn lẻ không tự kích hoạt được rule shift.** Mỗi ngày bị trừ đi 0.75σ trước khi cộng dồn, và độ lệch của một ngày bị cắt ở 4σ. Như vậy rule shift chỉ bắn khi nhiều ngày cùng lệch, đúng với định nghĩa "mức mới ở lại".

**Rule trend loại các bậc nhảy.** Một bậc nhảy đột ngột là shift, không phải trend. Điều kiện "không ngày nào chiếm quá nửa độ trôi" giữ cho hai rule không bắn trùng một chuyện.

### 5.3 Gate: ý nghĩa thống kê khác ý nghĩa thực tế

**Một rule bắn chưa đủ để thành anomaly.** Ngày đó còn phải qua hai gate.

- **Min effect.** Độ lệch so với expected, tính bằng phần trăm, phải lớn hơn min effect của metric (mặc định 5%). Một thay đổi 1% có thể rất "hiếm" với một series cực ổn định, nhưng không ai cần bị đánh thức vì 1%. Min effect là nơi người sở hữu metric nói "dưới mức này thì kệ nó".
- **Min volume.** Volume thường ngày của slice (median 28 ngày trước đó) phải trên min volume của metric. Volume được so với mức **thường ngày**, không phải mức của chính ngày đó. Nhờ vậy một slice sụt về 0 vẫn được bắt, thay vì bị coi là "quá mỏng".

**Ngày bị gate loại không biến mất.** Nó có trạng thái suppressed, hiện trên biểu đồ là "dropped by a gate", và được đếm trong noise funnel ở trang chất lượng. Người dùng thấy được vì sao một ngày trông lạ mà không thành alert.

**Một sự cố không bị cắt đôi vì một ngày yếu.** Một ngày dưới min effect nhưng vẫn lớn hơn một nửa min effect được phép kéo dài một anomaly đang mở, dù không được mở anomaly mới.

### 5.4 No verdict: từ chối phán quyết khi dữ liệu không đủ tin

TBS không chấm một ngày khi ngày đó không có dữ liệu, khi có ít hơn 35 ngày dữ liệu trong 56 ngày trước, khi hơn 20% số ngày đó bị trống, hoặc khi chưa tính được expected. Ngày như vậy được ghi là **no verdict** và không bao giờ thành anomaly, nên một series mới hay một slice thưa không thể gây alert giả.

**Dữ liệu đến muộn cũng là dữ liệu không đáng tin.** Mỗi metric khai báo số ngày cần chờ để dữ liệu ổn định (data delay). Ngày chưa đủ delay không được xét, vì một ngày dữ liệu nạp dở trông giống hệt một cú sụt.

### 5.5 Sensitivity và policy

**Sensitivity là một núm vặn duy nhất cho người không đọc σ.** Mỗi monitor chọn Low, Medium hoặc High, tương ứng nhân các ngưỡng quyết định với 1.25, 1.0 hoặc 0.8. Sensitivity chỉ đổi ngưỡng thống kê của ba rule. Nó không đổi min effect hay min volume, vì đó là ngưỡng thực tế do người sở hữu metric quyết định.

**Policy gom các ngưỡng thành bộ dùng lại được.** Policy mặc định dùng cho hầu hết metric. Policy "volatile" dành cho series hay giật như installs hay chi phí UA: σ tính trên cửa sổ dài hơn và ngưỡng rộng hơn. Policy khai báo kế thừa (`extends`), nên một policy mới chỉ ghi phần khác với policy gốc.

## 6. Từ ngày bất thường đến incident

### 6.1 Episode: nối các ngày thành một đợt

**Một anomaly là một đợt bất thường của một series.** Nó mở khi có một ngày bất thường đã qua gate, kéo dài khi có thêm ngày bất thường cùng hướng, và đóng sau 3 ngày bình thường liên tiếp. Ngày no verdict không tính và không làm gián đoạn chuỗi đó. Một ngày bất thường ngược hướng đóng đợt hiện tại và mở đợt mới.

**Loại của anomaly được xếp lại mỗi ngày khi nó còn mở.** Một spike kéo dài từ 3 ngày trở lên thành sustained drop hay sustained increase. Khi đóng, anomaly có một trong hai kết cục: **recovered** (metric quay lại gần mức cũ) hoặc **new normal** (metric ổn định ở mức mới và baseline đã thích nghi).

### 6.2 Grouping: gom những gì đi cùng nhau

Hai anomaly vào cùng một incident khi thoả cả bốn điều kiện.

1. **Cùng game.**
2. **Liên quan với nhau.** Hoặc chúng thuộc cùng một monitor đã bật chế độ "một incident khi nhiều series cùng dịch chuyển". Hoặc chúng là metric lân cận (cùng metric, quan hệ cha–con, hoặc anh em cùng cha) trên các slice tương thích. Hai slice tương thích khi không ghim cùng một dimension vào hai giá trị khác nhau; slice tổng (Total) tương thích với mọi slice.
3. **Chồng nhau về thời gian**, cho phép lệch tối đa 2 ngày.
4. **Bắt đầu trong vòng 4 ngày quanh ngày bắt đầu của incident.**

**Điều kiện 4 neo incident vào lúc khởi phát.** Nếu không có nó, một incident kéo dài vài tuần sẽ "nuốt" mọi thứ xảy ra sau đó, kể cả những sự cố mới không liên quan. Một series bắt đầu dịch chuyển muộn hơn sẽ thành incident mới và được báo riêng.

**Slice rộng được xếp trước.** Nhờ vậy series Total thường "neo" incident, và các slice của nó gia nhập theo. Một anomaly mới khớp với một incident vừa kết thúc sẽ mở lại incident đó. Một anomaly nối hai incident với nhau sẽ gộp chúng vào incident cũ hơn.

**Quan hệ dùng để gom phải hẹp.** TBS có hai đồ thị quan hệ giữa các metric, và chúng tách biệt có chủ đích. Đồ thị "moves with" (cha, con, anh em) chỉ dùng để gom incident. Metric tree đầy đủ (mục 8.1) chỉ dùng để điều tra. Khi thử dùng metric tree để gom, các monitor bị nối với nhau qua cây và một incident nuốt gần một nửa số anomaly trong lần thử. Một quan hệ đủ rộng để giải thích nguyên nhân thì quá rộng để gom sự cố.

### 6.3 Severity: đo tác động, không đo độ hiếm

**Mỗi anomaly có một severity score từ 0 đến 100.** Score là tổng có trọng số của bốn thành phần, nhân với trọng số theo tier (tầm quan trọng) của metric:

$$
\text{score} = 100 \cdot w_{\text{tier}} \cdot \big(0.6\, I + 0.2\, L + 0.1\, S + 0.1\, P\big)
$$

Trong đó $\Delta$ là độ lệch so với expected (tính bằng %), $e$ là min effect của metric, và mỗi thành phần bị chặn ở 1:

| Thành phần | Trọng số | Công thức | Đo gì |
|---|---|---|---|
| $I$ · business impact | 60% | $\min\!\big(\lvert\Delta\rvert \cdot \text{share} \,/\, 4e,\ 1\big)$ | Độ lệch nhân tỉ trọng của slice trong game |
| $L$ · độ lệch của slice | 20% | $\min\!\big(\lvert\Delta\rvert \,/\, 4e,\ 1\big)$ | Slice tự nó lệch bao nhiêu, để một slice sụt hẳn vẫn được ghi nhận |
| $S$ · độ mạnh thống kê | 10% | $\min\!\big(\lvert z\rvert \,/\, 8,\ 1\big)$ | Ngày đỉnh hiếm đến đâu với series |
| $P$ · độ kéo dài | 10% | $\min\!\big(\text{số ngày} \,/\, 7,\ 1\big)$ | Sự cố kéo dài bao lâu |

Trọng số tier là 1.0 cho tier 1, 0.8 cho tier 2, và 0.6 cho tier 3.

**Ví dụ trong tài liệu của TBS.** ARPDAU là metric tier 1 với min effect 5%, nên một độ lệch đạt tối đa khi bằng $4e = 20\%$. Giả sử ARPDAU giảm 12% trên một slice chiếm 50% game, ngày đỉnh có z = 5, và đợt bất thường kéo dài 2 ngày.

- Impact $I = \min(12 \times 0.5 / 20,\ 1) = 0.30$.
- Độ lệch của slice $L = \min(12 / 20,\ 1) = 0.60$.
- Độ mạnh thống kê $S = 5 / 8 = 0.625$.
- Độ kéo dài $P = 2 / 7 \approx 0.29$.
- Score $= 100 \times 1.0 \times (0.18 + 0.12 + 0.0625 + 0.029) \approx 39$, tức mức **Medium**.

**Độ hiếm chỉ chiếm 10%.** Một slice nhỏ lệch rất "hiếm" vẫn ở mức thấp, vì impact của nó nhỏ. Một slice lớn lệch vừa phải có thể lên High. Đây là khác biệt cốt lõi với cách chấm theo p-value.

**Hai quy tắc giới hạn.** Thay đổi theo hướng tốt (revenue tăng, chi phí giảm) không bao giờ vượt Medium: nó có thể vào bản tin, nhưng không gọi ai dậy. Metric tier 3 tối đa 60 điểm, nên không bao giờ thành Critical.

**Score của incident.** Score của incident bằng score của anomaly nặng nhất, cộng 3 điểm cho mỗi metric khác bị ảnh hưởng (cộng tối đa 10). Anomaly nặng nhất là headline: tiêu đề, biểu đồ mặc định và message Slack nói về nó.

| Mức | Score | Đi đâu |
|---|---|---|
| **Critical** | ≥ 80 | Slack alert ngay |
| **High** | ≥ 55 | Slack alert ngay |
| **Medium** | ≥ 30 | Bản tin hằng ngày (daily digest) |
| **Low** | < 30 | Chỉ ghi nhận trên UI |

**Người dùng không đóng incident bằng tay.** Metric quyết định: incident kết thúc khi mọi anomaly của nó đã đóng, với kết cục recovered hoặc new normal. Người dùng chỉ có thể acknowledge (nhận xử lý), cho verdict, hoặc mute.

## 7. Slack: ít message nhưng đáng đọc

**Mỗi game có một kênh Slack, và mục tiêu là ít message nhưng message nào cũng đáng đọc.** Các feature dưới đây đều phục vụ mục tiêu đó.

- **Một thread cho mỗi incident.** Alert đầu tiên mở thread. Mọi cập nhật sau đó (escalated khi incident nặng lên một mức, resolved khi kết thúc) đi vào thread, không tạo message mới trên kênh.
- **Bản tin hằng ngày cho mức trung bình.** Mỗi game một message mỗi ngày, chỉ gửi khi có incident mới cần xem. Dòng cuối của bản tin đếm số incident đang diễn ra, số incident mức thấp được ghi nhận mà không báo, và số lần detector bắn nhưng bị gate loại.
- **Ngân sách alert.** Mỗi game nhận tối đa 3 alert mới mỗi ngày dữ liệu. Alert thứ tư trở đi chuyển vào bản tin, kèm ghi chú vượt ngân sách. Escalation không tính vào ngân sách, vì một sự cố đang nặng lên không nên bị chặn.
- **Mute có thời hạn và có lý do.** Mute tắt Slack cho một game hoặc một metric cho tới hết một ngày do người mute chọn, và bắt buộc ghi lý do vào audit log. Detection vẫn chạy bình thường trong lúc mute, chỉ việc gửi bị tắt. Mute dành cho thay đổi đã biết trước như một đợt sale hay một thí nghiệm lớn. Một monitor ồn thì phải tune, không phải mute.
- **Nút verdict ngay trong message.** Message có các nút "Open incident", "Real issue", "False alarm", "Expected". Các nút mở trang incident với hộp thoại verdict đã chọn sẵn. Bấm trong Slack chưa ghi gì: người dùng vẫn lưu verdict, kèm lý do, trên trang incident.
- **Message nói đủ để quyết định.** Tiêu đề có mức, game, metric và loại bất thường. Thân message có độ lệch so với expected, slice, ngày bắt đầu, tỉ trọng của slice, và các series khác trong cùng incident.

**Gửi sau khi commit, để không gửi trùng.** Mỗi ngày được quyết định trọn vẹn rồi ghi vào database (message ở trạng thái pending), sau đó mới gửi. Mỗi kết quả gửi được ghi ngay sau khi Slack trả lời. Một lần chạy lỗi giữa chừng vì vậy không để lại message nào đã gửi mà database không biết, và lần chạy sau quyết định lại từ đầu. Chỉ một lần chạy được phép diễn ra tại một thời điểm, nhờ một lock trên database.

## 8. Điều tra: cái gì, ở đâu, vì sao

**Phát hiện chỉ trả lời "có chuyện".** Trang incident được thiết kế theo thứ tự một DA thường hỏi: **cái gì** thay đổi, **ở đâu**, và **vì sao**. Mỗi câu hỏi có một công cụ riêng. Nguyên tắc chung là hệ thống xếp hạng và dẫn đường, còn kết luận về nguyên nhân là của người.

### 8.1 Metric tree: thành phần nào dịch chuyển

**Metric tree tách một metric theo công thức của nó.** Ví dụ revenue bằng DAU nhân ARPDAU, và ARPDAU từ quảng cáo bằng số impression trên mỗi DAU nhân eCPM. Khi revenue giảm, cây cho biết phần giảm đến từ việc có ít người chơi hơn, mỗi người xem ít quảng cáo hơn, hay mỗi quảng cáo được trả ít tiền hơn.

```mermaid
flowchart TD
  R["Revenue"] -->|"formula: product"| D["DAU"]
  R -->|"formula: product"| A["ARPDAU"]
  A -->|"formula: sum"| AA["ARPDAU từ quảng cáo"]
  A -->|"formula: sum"| AI["ARPDAU từ IAP và subscription"]
  AA -->|"formula: product"| IM["Impressions / DAU"]
  AA -->|"formula: product"| E["eCPM"]
  NU["New users"] -.->|driver| D
  FR["Fill rate"] -.->|driver| IM
```

_Hình 3. Một nhánh rút gọn của metric tree. Cạnh liền là cạnh formula, cạnh chấm là cạnh driver. Mỗi metric còn những cách tách và driver khác không vẽ ở đây. Sơ đồ của mình, dựng từ cấu hình metric của TBS._

**Cây có hai loại cạnh, và chúng được đọc khác nhau.**

- *Cạnh formula:* metric cha tính được chính xác từ các con, bằng tổng, tích hoặc tỉ số. Mỗi con có một phần trăm đóng góp vào thay đổi của cha, và các phần trăm cộng lại đủ 100%.
- *Cạnh driver:* con ảnh hưởng tới cha nhưng không có công thức, ví dụ fill rate ảnh hưởng tới số impression trên mỗi DAU. Cạnh này chỉ cho biết con có cùng dịch chuyển không và bắt đầu khi nào. Nó không có phần trăm, vì không có công thức nào để chia.

**Formula chỉ có khi được khai báo, không được suy ra.** "ARPDAU = revenue / DAU" và "revenue = DAU × ARPDAU" là cùng một đẳng thức. Suy cả hai chiều sẽ tạo vòng lặp, nên cây chọn một chiều: metric cha là metric gần mục tiêu business hơn.

**Công thức được kiểm tra ngay lúc đọc.** Khi các con đọc từ những bảng khác nhau, công thức có thể không khớp tuyệt đối. Nếu giá trị thật của cha và giá trị tính từ công thức lệch nhau quá 1%, UI hiện thêm một dòng Residual: phần thay đổi mà công thức không giải thích được. Khi các thành phần kéo ngược nhau, chia phần trăm sẽ gây hiểu nhầm, nên mỗi dòng hiện thay đổi theo đơn vị của chính nó.

**Shadow series: theo dõi ngầm các nhánh con.** Khi một team đăng ký monitor cho một metric, các metric con trong cây được chấm ngầm mỗi ngày, với baseline và lịch sử anomaly riêng. Nhờ vậy khi có incident, mỗi nhánh đã có sẵn câu trả lời "bất thường từ ngày nào". Shadow series không bao giờ tự alert, nên việc theo dõi thêm không làm tăng noise. Ở cuối nhánh, khi không còn metric nào để tách, TBS gợi ý những đòn bẩy không phải metric cần kiểm tra, ví dụ placement hay tần suất hiển thị quảng cáo.

### 8.2 Drill-down theo dimension: thay đổi tập trung ở đâu

**Câu hỏi là dimension nào giải thích được thay đổi.** Với mỗi dimension (country, platform, ad format, ad network…), TBS so sánh 7 ngày đầu của anomaly với cùng các ngày trong tuần của 4 tuần trước. Đó là lúc nguyên nhân tác động. TBS tính phần đóng góp của từng giá trị vào tổng thay đổi.

**"Explains" đo khoảng cách giữa phân bố đóng góp và phân bố kích thước.** Nếu mọi giá trị của một dimension đều dịch chuyển đúng theo tỉ trọng của nó, dimension đó không giải thích gì (0%). Nếu một giá trị gánh toàn bộ thay đổi, dimension đó giải thích tất cả (100%). Các dimension được xếp hạng theo chỉ số này.

**Rate effect và mix effect được tách riêng cho metric tỉ lệ.** ARPDAU có thể giảm vì doanh thu trên mỗi người dùng ở từng nước đều giảm (rate). Nó cũng có thể giảm vì người dùng dịch sang những nước có ARPDAU thấp hơn (mix). Hai trường hợp cần xử lý khác hẳn nhau, nên phân rã phải tách được chúng.

**Drill-down đệ quy.** Bấm một giá trị để ghim nó, ví dụ country = US. Các dimension còn lại được xếp hạng lại bên trong phạm vi mới. Lặp lại cho đến khi không còn dimension nào giải thích thêm.

### 8.3 Other apps: riêng game này hay chung thị trường

**Một sự cố chung cả thị trường cần phản ứng khác hẳn một sự cố riêng.** Tab này đặt cùng metric, cùng slice, cùng khoảng ngày của các app khác trong warehouse cạnh nhau. Người dùng tự chọn app để so, kể cả app chưa đăng ký monitor. Mỗi app được chấm theo lịch sử của chính nó.

**Điểm chung của các app cùng dịch chuyển gợi ý nguyên nhân.**

| Điểm chung | Nghiêng về |
|---|---|
| Nhiều app, một quốc gia | Thị trường: ngày lễ, sự kiện, chính sách |
| Nhiều app, một ad network hay ad format | Phía network: demand, bidding, chính sách |
| Nhiều app, một platform | Store, hệ điều hành, một SDK |
| Mọi app, mọi metric, cùng một ngày | Pipeline dữ liệu: kiểm tra ngày đó đã nạp xong chưa |
| Chỉ app này | Nguyên nhân riêng: quay lại metric tree và change log |

**Câu hỏi thứ hai: game này có tách khỏi các app kia không?** TBS gán trọng số cho các app đã chọn sao cho tổ hợp của chúng bám theo game này trong 8 tuần trước sự cố, theo tinh thần của phương pháp synthetic control. Tổ hợp đó dự đoán game này lẽ ra ở mức nào trong lúc sự cố diễn ra. Khoảng cách giữa thực tế và dự đoán được so với khoảng cách mà cùng cách làm để lại ở 20 cửa sổ trước đó. Nếu ít hơn 1 trong 20 cửa sổ trước đó có khoảng cách xa đến vậy, game này đã tách khỏi các app kia.

**"Không tách" không có nghĩa là "không có gì xảy ra".** Hai cách đọc trả lời hai câu hỏi khác nhau và có thể không khớp. Trong một tuần lễ, mọi game cùng tăng: mỗi game bất thường so với lịch sử của chính nó, nhưng không game nào tách khỏi các game kia. Một nguyên nhân mà mọi app cùng chịu sẽ không hiện ở phép so này.

### 8.4 Change log: ngữ cảnh, không phải kết luận

**Change log đặt các thay đổi của team cạnh incident.** Đó là release, thí nghiệm, thay đổi cấu hình, UA hay ad ops. TBS đồng bộ log của team mỗi sáng trước khi chạy, cho thêm tay những gì chưa có nguồn, và xếp các thay đổi theo mức khớp với incident về thời điểm, phạm vi và loại metric.

**Thiết kế của feature này đến từ một phép đo cho kết quả âm.** Trước khi gọi một thay đổi là "nguyên nhân khả dĩ", TBS kiểm tra xem một thay đổi "khớp" có thật sự hay nằm cạnh incident hơn cạnh một ngày bình thường không. Phép thử dùng placebo: dời ngày bắt đầu của các incident thật về những ngày trước đó, nơi không có lý do gì để một thay đổi nằm ở đó, rồi so tỉ lệ có thay đổi khớp. Không ngưỡng nào tách được incident thật khỏi placebo. Phép đo này có giới hạn: các incident chưa có nhãn nguyên nhân, và log chỉ có của một team. Vì vậy kết quả nói "chưa thấy khác biệt", không nói "change log vô dụng".

**Từ đó ra bốn quyết định.**

- *Tên khối là "Changes around the start", không phải "likely cause".* Hệ thống không tuyên bố điều nó không đo được.
- *Mỗi thay đổi đi kèm xác suất tình cờ:* một thay đổi như vậy nằm cạnh một ngày bình thường thường xuyên đến đâu.
- *Nhãn "Stands out" chỉ dành cho trường hợp hiếm,* với ngưỡng chọn sao cho tình cờ hiếm khi vượt qua.
- *Nguyên nhân chỉ được ghi khi một người xác nhận* bằng nút "This is the cause". Việc báo thay đổi nổi bật vào thread Slack mặc định tắt, cho tới khi có verdict thật để đo.

**Score tính lúc đọc, không lưu.** Thay đổi thường được ghi vào log muộn vài ngày. Tính lúc đọc thì dòng ghi muộn tự hiện cạnh incident, không cần job tính lại và không có số cũ.

## 9. Governance: để mỗi team tự lo monitor của mình

**Vài chục metric nhân nhiều game nhân hàng nghìn tổ hợp dimension không thể quản lý bằng tay.** Phần governance của TBS có các lớp sau, từ chung nhất đến riêng nhất.

- **Data model (semantic layer).** Admin khai báo các bảng warehouse mà TBS được đọc, và vai trò của từng cột: cột ngày, dimension để lọc và tách, measure để cộng, hoặc bỏ qua. Metric được định nghĩa một lần trên đó, dưới hai dạng: tổng một cột, hoặc tổng cột này chia tổng cột kia.
- **Thuộc tính của metric.** Mỗi metric mang hướng tốt (tăng là tốt hay xấu), tier, min effect, min volume, data delay, các metric "moves with" để gom incident, và metric tree để điều tra. Những thuộc tính này quyết định cách phát hiện và báo động, nên chúng nằm ở metric chứ không ở từng monitor.
- **Monitor đăng ký như một câu hỏi.** "Theo dõi metric này, trên tập dữ liệu này, tách theo những chiều này." Một monitor gồm metric, filter, breakdown theo tối đa hai cột, top N slice, policy, sensitivity, và một group nói monitor dùng để làm gì. Monitor tự tách ra các series (fan-out) và tự bỏ slice quá nhỏ.
- **Owner của game tự đăng ký monitor trên UI.** Không cần sửa file cấu hình hay chờ một người trung gian.
- **Template cho một game mới.** Một bộ monitor chuẩn, ví dụ sức khoẻ toàn game, thị trường chính, và phía quảng cáo, áp cho một game bằng một lệnh. Mỗi entry thành một monitor bình thường mà team sửa, pause hay archive như mọi monitor khác. Template bỏ qua entry mà game đã theo dõi bằng monitor của mình.
- **SQL monitor cho những gì data model không diễn đạt được.** Ví dụ một tỉ lệ tính sẵn, một percentile, hay một bảng có cấu trúc khác. Monitor loại này được đăng ký bằng một câu SQL trả về chính time series, và được kiểm tra trước khi chạy.
- **Tune có kiểm soát.** Admin và owner chỉnh sensitivity, min effect, và một bộ ngưỡng nâng cao chọn lọc. Mọi thay đổi được validate theo khoảng cho phép, bắt buộc backtest trước khi áp, và ghi vào audit log.
- **Validate khi nạp cấu hình.** Tham chiếu sai, dimension không tồn tại hay vòng lặp kế thừa của policy làm việc nạp thất bại ngay, trước khi chạy.

**Explore cho câu hỏi chưa có monitor.** Trang Explore cho chọn metric, filter, breakdown bất kỳ và xem series với expected band, kể cả những ngày bị gate loại. Phép tính chạy tại chỗ, không lưu và không gửi Slack.

## 10. Feedback loop: con người duyệt, hệ thống đề xuất

**Verdict là nguồn của mọi số đo chất lượng.** Mỗi incident có thể được đánh giá là Real issue, False alarm hoặc Expected (thay đổi thật nhưng đã biết trước), kèm lý do và ghi chú. Verdict được lưu với tên người và thời điểm.

**Trang chất lượng biến verdict thành số đo.** Precision được tính theo game, metric, monitor, detector và severity. Trang còn có label coverage (bao nhiêu incident đã được đánh giá), số alert mỗi game mỗi ngày, và noise funnel từ detector hit thô đến message Slack.

**Đề xuất tuning đi từ lý do của verdict.** Hai ví dụ trong thiết kế:

- Nếu các false alarm của một monitor đều có lý do "quá nhỏ", và nâng min effect không làm mất real issue nào, TBS đề xuất nâng min effect.
- Nếu ít nhất một nửa số verdict của một monitor là false alarm, TBS đề xuất hạ sensitivity.

**Hệ thống không tự đổi ngưỡng.** Mọi đề xuất đi qua cùng một đường: DA chạy backtest với cấu hình mới, xem số incident dự kiến, rồi mới áp dụng, và thay đổi được ghi vào audit log.

## 11. Kiểm chứng thiết kế như thế nào

**Precision thật chỉ đo được từ verdict trên alert live.** Trước khi có đủ verdict, TBS được kiểm chứng bằng ba cách. Cả ba cho thấy cơ chế chạy đúng, nhưng không phải ước lượng độ chính xác ngoài mẫu.

- **Replay với ground truth giả lập.** Dữ liệu thật của vài game được chạy cùng hai game giả lập, có sự cố được tiêm vào và hiện tượng theo mùa. Cách này kiểm tra pipeline end-to-end và cho thấy noise bị cắt ở tầng nào. Giới hạn: ngưỡng được tune trên chính dữ liệu này, và các sự cố giả lập được thiết kế cùng lúc với detector.
- **Backtest trên các sự cố thật đã biết.** Luật chấm được viết **trước** khi xem kết quả: thế nào là "bắt được", tin Slack tới kênh ngày nào, và một rubric bốn mức cho phần điều tra nguyên nhân. Mức A là công cụ dẫn tới đúng nguyên nhân. Mức B là thu hẹp đúng nhưng đòn bẩy không có trong dữ liệu. Mức C là không thu hẹp được gì có ích. Mức D là dẫn sai hướng.
- **Placebo cho change log**, như đã kể ở mục 8.4.

**Backtest cho thấy công cụ điều tra thu hẹp tốt nhưng dừng ở biên của dữ liệu.** Metric tree, drill-down và Other apps chỉ ra được dòng doanh thu nào, thành phần nào, platform hay thị trường nào, và riêng app này hay cả ngành. Chúng dừng ở chỗ dữ liệu không có đòn bẩy, ví dụ nhà cung cấp thanh toán hay cấu hình mediation theo nước. Có một trường hợp công cụ dẫn sai hướng, tuỳ người điều tra mở anomaly nào: một đợt reset eCPM theo mùa của cả thị trường che mất lỗi riêng của app. Từ đó ra hai đề xuất, chưa làm và chưa backtest: thêm các hiện tượng theo mùa vào lịch, và gắn kết quả Other apps vào từng node của metric tree.

## 12. Giới hạn đã biết

- **Chỉ chấm theo ngày.** Sự cố được thấy sớm nhất vào sáng sau khi dữ liệu của ngày đó nạp đủ. Sự cố trong ngày không được bắt.
- **Chưa có mùa vụ theo năm.** Đà tăng eCPM của quý 4, đợt reset tháng 1, hay mùa tựu trường bị flag. Về thống kê thì đúng, còn về business thì đó là "expected". Cách xử lý hiện tại là verdict Expected và thêm mục vào lịch; hướng tiếp theo là thêm thành phần mùa vụ năm vào baseline.
- **Warehouse không báo dữ liệu đã nạp xong chưa.** Dữ liệu nạp dở theo từng slice (một platform về trước) làm tổng trông như sụt. Hiện chỉ data delay của metric che chắn việc này.
- **Structure break chưa thành alert.** Một view chẩn đoán dùng PCA trên phần dư của nhiều metric cùng lúc, để bắt những ngày mà từng metric vẫn bình thường nhưng quan hệ giữa chúng gãy. View này chưa tạo incident.
- **Đánh giá vẫn là in-sample.** Như mục 11, số đo đáng tin chỉ đến từ verdict trên alert live.

## 13. Điều rút ra

- **Đổi đơn vị trước khi đổi thuật toán.** Phần lớn noise của hệ thống cũ không đến từ detector yếu, mà từ việc mỗi điểm của mỗi series được báo riêng.
- **Tách "hiếm" khỏi "quan trọng".** Ngưỡng thống kê nói một ngày có lạ không. Min effect, min volume và severity theo impact nói nó có đáng làm phiền ai không. Trộn hai câu hỏi làm hỏng cả hai.
- **Cho phép hệ thống nói "không biết".** No verdict, "not apart", "Changes around the start" đều là cách nói thật về giới hạn của dữ liệu, thay vì đoán.
- **Công cụ điều tra dẫn đường, con người kết luận.** Metric tree, drill-down và Other apps thu hẹp không gian tìm kiếm. Phần còn lại cần người hiểu game.
