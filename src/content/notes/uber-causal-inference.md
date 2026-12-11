---
title: 'Causal inference ở Uber: chọn method theo loại data và câu hỏi'
description: 'TODO: một câu nói người đọc sẽ nhận được gì, ví dụ một bản đồ method causal inference cho data experiment và data quan sát, mỗi method kèm giả định của nó.'
pubDate: 2026-12-11
type: article
source:
  title: 'Using Causal Inference to Improve the Uber User Experience'
  author: 'Totte Harinen, Bonnie Li (Uber Engineering)'
  url: https://www.uber.com/us/en/blog/causal-inference-at-uber/
tags: ['Causal Inference', 'Experimentation', 'CUPED', 'Uplift Modeling']
topic: experimentation
order: 60
related: ['spotify-did-significance', 'ab-testing-statistical-challenges']
---

<!--
Dàn ý. Mỗi section có vài bullet định hướng:
- "Bài gốc:" là ý lấy từ bài Uber (2019, đọc tự động một lần ngày 2026-12-11). Kiểm tra lại với bài trước khi publish.
- "TODO:" là phần bạn viết, từ kinh nghiệm hoặc góc nhìn của bạn.
- "Ngoài bài:" là ý của mình, bài gốc không nói vậy. Bài gốc không có công thức và không có số liệu kết quả: mọi công thức ở đây là ngoài bài.
- "Cần kiểm tra:" là chỗ lần đọc tự động không chắc, hoặc bài gốc có lỗi.
DiD: link sang bài Spotify DiD. CUPED: link sang bài review "Statistical Challenges in Online Controlled Experiments".
Xoá comment này và các bullet TODO khi viết xong.
-->

## Tóm tắt

- TODO: 3–4 câu: causal inference trả lời "X có gây ra Y không", không chỉ "X đi cùng Y". Bài Uber chia method theo hai loại data (experiment và quan sát), rồi theo tình huống cụ thể. Mỗi method dựa trên một giả định không kiểm chứng được, nên phải nói rõ giả định.
- Bài gốc: bài là bài thứ hai trong một loạt bài của Uber Labs (nhóm applied behavioral science). Bài trước nói về mediation modeling.

## 1. Vì sao cần causal inference

- Bài gốc: regression đo thay đổi của X đi kèm thay đổi của Y thế nào. Causal inference hỏi X có gây ra thay đổi của Y không, nên giải thích được vì sao Y đổi. Bài ghi công Donald Rubin và Judea Pearl cho việc phát triển lĩnh vực này.
- Bài gốc: ví dụ về trải nghiệm user: nếu ticket hỗ trợ tăng vì user bối rối với một feature chứ không phải vì không hài lòng, thì nên sửa cách truyền đạt chứ không sửa feature.
- Bài gốc: ví dụ về business: quy đổi thứ khó đo như mức hài lòng ra metric business để xếp ưu tiên, hoặc đo tác động ngắn và dài hạn của chương trình như Uber Pro.
- Bài gốc: hai câu hỏi mở đầu bài đặt ra. Một email campaign gửi cho mọi khách hàng trong một market thì không có control ngẫu nhiên, vậy đo effect thế nào? Trong một A/B test mà không phải ai ở treatment cũng nhận treatment, effect trên người thật sự nhận là bao nhiêu?
- TODO: một câu hỏi causal từ công việc của bạn mà A/B test không trả lời được.

## 2. Bản đồ method

- Bài gốc: hai nhóm method, cho data experiment và cho data quan sát. Bài nói các method không loại trừ nhau, và bản đồ không đầy đủ.

```mermaid
flowchart TD
  Q{{"Có randomization không?"}}
  subgraph EXP["① Có experiment"]
    E1["Hai nhóm lệch nhau từ trước<br/>→ CUPED<br/>(randomization hỏng hẳn → propensity score)"]
    E2["Treatment không tới hết người được gán<br/>→ CACE, khung IV"]
    E3["Effect khác nhau giữa các segment<br/>→ HTE: uplift modeling, quantile regression"]
    E4["Muốn biết vì sao X gây ra Y<br/>→ mediation modeling"]
  end
  subgraph OBS["② Chỉ có data quan sát"]
    O1["Đo được mọi confounder<br/>→ propensity score: matching, IPTW, doubly robust"]
    O2["Có một ngưỡng quyết định treatment<br/>→ regression discontinuity"]
    O3["Có time series quanh một sự kiện<br/>→ interrupted time series, synthetic control"]
    O4["Có nhóm không bị tác động, trước và sau<br/>→ difference-in-differences"]
    O5["Có biến chỉ tác động qua X<br/>→ instrumental variables, front-door"]
  end
  C(["Mọi method dựa trên giả định không test được<br/>→ causal graph, sensitivity analysis, simulation với effect biết trước"])
  E1 ~~~ E2 ~~~ E3 ~~~ E4
  O1 ~~~ O2 ~~~ O3 ~~~ O4 ~~~ O5
  Q -->|có| EXP
  Q -->|không| OBS
  EXP -.->|giả định| C
  OBS -->|giả định| C
  classDef key fill:#ffe9a8,stroke:#c98a00,stroke-width:2px,color:#000
  classDef win fill:#d4f5d4,stroke:#2e8b57,stroke-width:2px,color:#000
  class Q key
  class C win
```

_Bản đồ method. Sơ đồ của mình, dựng từ cấu trúc bài (Figure 1 và 2 của bài gốc là hai flowchart riêng cho hai loại data). Câu chữ trong từng ô là của mình. TODO: đối chiếu với hai flowchart gốc._

## 3. Khi đã có experiment

### Hai nhóm lệch nhau từ trước: CUPED

- Bài gốc: CUPED thường dùng để giảm variance, nhưng Uber thấy nó cũng có ích để giảm bias khi hai nhóm lệch nhau từ trước experiment. Cách làm: dự đoán outcome sau experiment từ data trước experiment, lấy đó làm baseline của mỗi người, rồi điều chỉnh outcome theo baseline.
- Bài gốc: bài nói DiD là trường hợp đặc biệt của CUPED, khi hệ số của data trước experiment bằng 1.
- Ngoài bài: công thức CUPED, với $X$ là metric trước experiment:

  $$
  Y^{\text{cuped}}_i = Y_i - \theta\,(X_i - \bar X), \qquad \theta = \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)}
  $$

  Đặt $\theta = 1$ thì so sánh $Y - X$ giữa hai nhóm, tức là DiD.
- Bài gốc: nếu randomization hỏng hẳn, bài khuyên xem experiment như data quan sát và dùng propensity score matching hoặc IPTW.

### Treatment không tới hết người được gán: CACE

- Bài gốc: ví dụ email. Chỉ so người mở email với nhóm không nhận email thì bị selection bias. So cả nhóm được gán với nhóm không gán (intention-to-treat, ITT) thì effect bị pha loãng. CACE điều chỉnh ITT theo tỉ lệ compliance để có effect trên nhóm thật sự nhận treatment.
- Bài gốc: CACE được đặt trong khung instrumental variables, với việc gán nhóm là instrument. Giả định cần có là việc gán nhóm chỉ tác động lên outcome thông qua việc thật sự mở email.
- Ngoài bài: khi người ở control không thể nhận treatment, CACE là ITT chia cho tỉ lệ compliance:

  $$
  \text{CACE} = \frac{E[Y \mid Z=1] - E[Y \mid Z=0]}{E[D \mid Z=1] - E[D \mid Z=0]}
  $$

  với $Z$ là nhóm được gán và $D$ là có nhận treatment hay không. Ví dụ: ITT là 0.5 đơn vị và 25% người mở email thì CACE là 2.

### Effect khác nhau giữa các segment: HTE

- Bài gốc: khách hàng của Uber đa dạng, nên treatment hợp với nhóm này có thể không hợp với nhóm khác. Đại lượng cần ước lượng là CATE, effect có điều kiện theo covariate quan sát được.
- Bài gốc: quy trình bốn bước: chạy A/B test → train model HTE trên data experiment → tìm treatment tốt nhất cho từng segment → chạy experiment thứ hai với treatment cá nhân hoá để xác nhận.
- Bài gốc: hai cách ước lượng bài nêu là uplift modeling (phổ biến ở Uber) và quantile regression.
- Cần kiểm tra: bài nói Uber đã cài một số thuật toán uplift modeling trong một Python package, nhưng không nêu tên. Ngoài bài: có thể đó là CausalML, Uber open-source sau bài này vài tháng. Tìm nguồn trước khi viết vậy.

### Muốn biết vì sao: mediation

- Bài gốc: mediation tách total effect thành phần đi qua cơ chế giả thuyết (average causal mediation effect) và phần đi qua mọi đường khác (average direct effect). Dùng để kiểm tra giả định sản phẩm, so nhiều cơ chế, quy đổi thứ khó đo, và chia một goal dài hạn thành các bước ngắn hạn.
- TODO: quyết định có viết thêm về mediation không, hay chỉ link sang bài mediation của Uber.

## 4. Khi chỉ có data quan sát

- Bài gốc: ví dụ xuyên suốt là đơn Uber Eats giao trễ ảnh hưởng thế nào tới engagement sau đó. So sánh thẳng có thể dẫn tới kết luận vô lý là giao trễ làm khách dùng nhiều hơn. Lý do là số đơn đã đặt là confounder: người đặt nhiều thì dễ gặp đơn trễ hơn, và cũng gắn bó hơn.

```mermaid
flowchart LR
  O[Số đơn đã đặt] --> D[Gặp đơn giao trễ]
  O --> E[Engagement sau đó]
  D -->|effect cần đo| E
```

_Confounder trong ví dụ giao trễ. Sơ đồ của mình, vẽ lại từ mô tả Figure 3 của bài gốc._

- Bài gốc: cách xử lý là kiểm soát số đơn đã đặt, ví dụ chỉ so những người cùng có năm đơn. Chọn biến cần kiểm soát đòi hỏi researcher làm việc chặt với người hiểu domain.
- Bài gốc: các method bài liệt kê, mỗi cái một giả định:
  - _Propensity score:_ xác suất nhận treatment theo covariate. Dùng để matching hoặc IPTW. Doubly robust kết hợp outcome model và IPTW, đúng nếu một trong hai model đúng, điều bài gọi là vẫn là đòi hỏi lớn.
  - _Regression discontinuity:_ ví dụ surge pricing và tỉ lệ đặt xe quanh ngưỡng của surge multiplier. Giả định là người ở sát hai bên ngưỡng giống nhau về confounder.
  - _Interrupted time series:_ so time series trước và sau một sự kiện, bằng synthetic control hoặc Bayesian structural time series.
  - _Difference-in-differences:_ giả định là nếu không có treatment, khoảng cách giữa hai nhóm không đổi. Dùng nhiều cho campaign hay feature launch ở một thành phố. Link sang bài Spotify DiD cho phần inference.
  - _Instrumental variables:_ instrument chỉ tác động lên outcome qua biến nguyên nhân. Bài gợi ý một loại bug hay outage có thể thoả điều kiện này, và nói tìm instrument là việc khó.
  - _Front-door:_ dùng được khi toàn bộ effect đi qua một biến trung gian, cùng một số điều kiện khác.
- Bài gốc: mọi method trên dựa trên giả định không test được. Ví dụ propensity score matching cần đưa mọi confounder vào model, và khó biết điều đó có đúng không.
- Bài gốc: ba cách giảm rủi ro: causal graph để viết giả định ra rõ ràng cùng với hiểu biết domain, sensitivity analysis, và test bằng simulation với effect biết trước.

## 5. Hướng tiếp theo

- Bài gốc: causal inference đang là hướng nghiên cứu sôi động trong machine learning, ví dụ ước lượng counterfactual cho time series và HTE trong experiment.
- Bài gốc: Uber đang xây platform và tool để scale causal inference, và lập một cộng đồng nội bộ về chủ đề này.

## 6. Góc nhìn của bạn

- TODO: method nào bạn dùng nhiều nhất, và giả định nào bạn thấy hay bị vi phạm nhất.
- TODO: một checklist ngắn trước khi tin một kết quả causal từ data quan sát.

## Tài liệu tham khảo

- [Bài gốc: Using Causal Inference to Improve the Uber User Experience (Uber Engineering, 2019)](https://www.uber.com/us/en/blog/causal-inference-at-uber/)
- [Uber: Mediation Modeling at Uber](https://www.uber.com/us/en/blog/mediation-modeling/)
- [Uber: Analyzing Experiment Outcomes (quantile regression)](https://www.uber.com/us/en/blog/analyzing-experiment-outcomes/)
- [Uber: Experimentation platform (XP)](https://www.uber.com/us/en/blog/xp/)
- Deng et al. (2013), CUPED. TODO: thêm link.
- Angrist, Imbens & Rubin (1996), instrumental variables và CACE. TODO: thêm link.
- Wager & Athey (2018), causal forests. TODO: thêm link.
- Cần kiểm tra: nhiều link method trong bài gốc (regression discontinuity, IV, DiD, synthetic control, IPTW, front-door) trỏ nhầm về cùng một trang Wikipedia. Đừng copy các link đó, dùng danh sách tài liệu ở cuối bài gốc.
