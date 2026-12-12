(() => {
  // Each lesson starts with an English key phrase and its Vietnamese meaning.
  // Its three rows are basic, applied, and advanced, with the correct choice first.
  const lessons = {
    10: `
1|Negation|Mệnh đề phủ định
Which sentence is a proposition?|Seven is prime.|Is seven prime?|Find a prime number.|What a large number!|“7 là số nguyên tố” có giá trị chân lý xác định nên là mệnh đề.
What is the negation of “Every student passed”?|At least one student did not pass.|No student passed.|At least one student passed.|Every student passed.|Phủ định của “mọi” là “tồn tại ít nhất một” trường hợp không thỏa.
Which statement is equivalent to “If n is a multiple of 6, then n is even”?|If n is odd, then n is not a multiple of 6.|If n is even, then n is a multiple of 6.|If n is not a multiple of 6, then n is odd.|Every even integer is a multiple of 6.|Mệnh đề phản đảo của P ⇒ Q là ¬Q ⇒ ¬P và tương đương với mệnh đề ban đầu.
2|Intersection and union|Giao và hợp của tập hợp
Which element belongs to both {1, 3} and {2, 3}?|3|1|2|4|Phần tử 3 có mặt trong cả hai tập.
What is {1, 2, 4} ∪ {2, 3}?|{1, 2, 3, 4}|{2}|{1, 3, 4}|{1, 2, 4}|Hợp lấy mọi phần tử xuất hiện trong ít nhất một tập và chỉ ghi mỗi phần tử một lần.
A class has 18 students in the maths club and 14 in the science club. Six are in both. How many are in at least one club?|26|20|32|38|Cộng 18 + 14 rồi trừ 6 học sinh bị đếm hai lần, được 26.
3|Solution of an inequality|Nghiệm của bất phương trình
Which point satisfies x + y ≤ 4?|(1, 2)|(3, 2)|(4, 1)|(0, 5)|Thay (1, 2) được 1 + 2 = 3 ≤ 4.
Which boundary line corresponds to 2x − y > 3?|2x − y = 3|2x + y = 3|x − 2y = 3|2x − y = 0|Giữ nguyên biểu thức và thay dấu bất phương trình bằng dấu bằng để tìm đường biên.
For which values of m does (2, −1) satisfy 3x + 2y ≥ m?|m ≤ 4|m ≥ 4|m < 4|m ≤ 8|Thay x = 2, y = −1 thì vế trái bằng 6 − 2 = 4, nên m ≤ 4.
4|Feasible region|Miền nghiệm của hệ bất phương trình
Which point satisfies both x ≥ 1 and y ≥ 2?|(2, 3)|(0, 3)|(2, 0)|(0, 0)|Điểm (2, 3) thỏa đồng thời cả hai điều kiện.
Which point satisfies x ≥ 0, y ≥ 0 and x + 2y ≤ 6?|(2, 2)|(4, 2)|(−1, 1)|(2, −1)|Hai tọa độ không âm và 2 + 2·2 = 6.
What is the maximum of 3x + 2y when x ≥ 0, y ≥ 0 and x + y ≤ 5?|15|10|12|25|Ba đỉnh của miền nghiệm là (0, 0), (5, 0), (0, 5). Giá trị tương ứng là 0, 15, 10.
5|Supplementary angles|Hai góc bù nhau, có tổng số đo 180°
What is sin 90°?|1|0|1/2|−1|Trên nửa đường tròn đơn vị, góc 90° có điểm (0, 1), nên sin 90° = 1.
What is cos 120°?|−1/2|1/2|√3/2|−√3/2|Vì 120° = 180° − 60°, cos 120° = −cos 60° = −1/2.
An obtuse angle θ has sin θ = 3/5. What is cot θ?|−4/3|4/3|−3/4|3/4|Góc tù có cos θ < 0, nên cos θ = −√(1 − 9/25) = −4/5. Chia cos cho sin được −4/3.
6|Included angle and cosine rule|Góc xen giữa và định lý côsin
Which expression gives the area of a triangle with sides a and b and included angle C?|½ab sin C|ab cos C|½ab cos C|ab/sin C|Công thức tính diện tích từ hai cạnh và góc xen giữa là S = ½ab sin C.
Two sides are 5 and 7 and their included angle is 60°. What is the square of the third side?|39|74|109|4|Định lý côsin cho c² = 25 + 49 − 2·5·7·½ = 39.
A triangle has sides 5, 5 and 8. What is the cosine of the angle opposite the longest side?|−7/25|7/25|−14/25|14/25|Theo định lý côsin, cos C = (25 + 25 − 64)/50 = −7/25.
7|Equal and opposite vectors|Vectơ bằng nhau và vectơ đối
Which endpoint is the terminal point of vector AB?|B|A|The midpoint of AB|Neither endpoint|Vectơ AB có điểm đầu A và điểm cuối B.
For which vectors is AB = CD?|The same length and direction|The same length but opposite directions|Different lengths and the same direction|Only vectors with the same starting point|Hai vectơ bằng nhau khi cùng hướng và cùng độ dài.
In parallelogram ABCD, which vector is opposite to AB?|CD|DC|AD|AC|AB và DC bằng nhau. Đổi thứ tự hai điểm của DC được CD, vectơ đối của AB.
8|Vector sum and difference|Tổng và hiệu của hai vectơ
What is AB + BC?|AC|CA|BA|CB|Theo quy tắc ba điểm, AB + BC = AC.
If u = (2, 3) and v = (1, −2), what is u − v?|(1, 5)|(3, 1)|(1, 1)|(−1, 5)|Trừ từng tọa độ: (2 − 1, 3 − (−2)) = (1, 5).
In parallelogram ABCD, what does AB + AD − AC equal?|The zero vector|BD|DB|AC|Quy tắc hình bình hành cho AB + AD = AC, nên hiệu bằng vectơ-không.
9|Scalar multiple|Tích của một số với vectơ
What is 3(1, −2)?|(3, −6)|(1, −6)|(3, 6)|(4, 1)|Nhân cả hai tọa độ với 3.
If u ≠ 0, which vector has the opposite direction to u and twice its magnitude?|−2u|2u|−u|u/2|Hệ số âm làm vectơ ngược hướng, giá trị tuyệt đối 2 làm độ dài gấp đôi.
Find k so that 2(1, −3) + k(2, 1) has second coordinate zero.|6|−6|3|−3|Tọa độ thứ hai của tổng là −6 + k. Cho bằng 0 được k = 6.
10|Vector components and midpoint|Tọa độ vectơ và trung điểm
What are the components of AB if A = (1, 2) and B = (4, 6)?|(3, 4)|(5, 8)|(−3, −4)|(4, 3)|Lấy tọa độ B trừ A, được (4 − 1, 6 − 2).
What is the midpoint of A = (−2, 5) and B = (4, −1)?|(1, 2)|(2, 4)|(3, −3)|(−1, 2)|Lấy trung bình từng tọa độ: ((−2 + 4)/2, (5 − 1)/2) = (1, 2).
If A = (1, 2), B = (3, 5) and C = (x, 8) are collinear, what is x?|5|4|6|7|AB = (2, 3), AC = (x − 1, 6). Vì 6 = 2·3 nên x − 1 = 4, suy ra x = 5.
11|Dot product and perpendicularity|Tích vô hướng và điều kiện vuông góc
What is the dot product of (1, 2) and (3, 4)?|11|7|10|14|Tích vô hướng là 1·3 + 2·4 = 11.
Which vector is perpendicular to (2, 3)?|(3, −2)|(2, −3)|(3, 2)|(4, 6)|Tích vô hướng 2·3 + 3·(−2) bằng 0.
What is the cosine of the angle between u = (1, 2) and v = (2, −1)?|0|1|−1|1/2|Hai vectơ khác 0 và u · v = 2 − 2 = 0. Do đó cos góc giữa chúng bằng 0.
12|Absolute error and rounding|Sai số tuyệt đối và làm tròn
What is 4.736 rounded to two decimal places?|4.74|4.73|4.70|4.80|Chữ số thập phân thứ ba là 6, nên làm tròn chữ số hàng phần trăm từ 3 lên 4.
The exact length is 24.8 cm and an estimate is 25.1 cm. What is the absolute error?|0.3 cm|0.03 cm|0.6 cm|1.3 cm|Sai số tuyệt đối là giá trị tuyệt đối của hiệu ∣25,1 − 24,8∣ = 0,3 cm.
A measurement of 2.35 m was rounded to the nearest 0.01 m. What is an upper bound on the rounding error?|0.005 m|0.01 m|0.05 m|0.1 m|Bước làm tròn là 0,01 m. Sai số làm tròn không lớn hơn một nửa bước, tức 0,005 m.
13|Mean, median and mode|Số trung bình, trung vị và mốt
What is the mode of 2, 2, 3, 5, 7?|2|3|5|7|2 xuất hiện hai lần, nhiều hơn bất kỳ giá trị nào khác.
What is the median of 8, 1, 6, 3?|4.5|3|6|5.5|Sắp xếp thành 1, 3, 6, 8. Trung vị bằng (3 + 6)/2 = 4,5.
Five scores have mean 12. Four scores are 9, 11, 13 and 15. What is the fifth score?|12|10|14|16|Tổng năm điểm là 60. Bốn điểm đã biết có tổng 48, nên điểm còn lại bằng 12.
14|Range, variance and standard deviation|Khoảng biến thiên, phương sai và độ lệch chuẩn
What is the range of 3, 6, 10 and 11?|8|7|6|14|Khoảng biến thiên bằng giá trị lớn nhất trừ nhỏ nhất: 11 − 3 = 8.
What is the variance of 2, 4 and 6 when the squared deviations are averaged over all three values?|8/3|2|4|√(8/3)|Trung bình bằng 4. Lấy (4 + 0 + 4)/3 được 8/3.
Every value in a dataset is multiplied by −3. By what factor does its standard deviation change?|3|−3|9|It does not change.|Các độ lệch đổi dấu và gấp ba về trị tuyệt đối. Phương sai gấp 9, nên độ lệch chuẩn gấp 3.
15|Domain and range|Tập xác định và tập giá trị
If f(x) = 2x + 1, what is f(3)?|7|5|6|8|Thay x = 3 được 2·3 + 1 = 7.
What is the domain of f(x) = √(x − 4)?|x ≥ 4|x > 4|x ≤ 4|All real numbers|Biểu thức dưới căn phải không âm: x − 4 ≥ 0.
What is the range of f(x) = 2 − √(x − 1) for x ≥ 1?|y ≤ 2|y ≥ 2|y < 2|y ≥ 1|Căn chạy từ 0 đến vô hạn, nên f chạy từ 2 xuống không giới hạn. Giá trị 2 đạt tại x = 1.
16|Vertex and axis of symmetry|Đỉnh và trục đối xứng của parabol
Does y = −2x² open upward or downward?|Downward|Upward|Neither|Both|Hệ số của x² âm, nên parabol có bề lõm quay xuống.
What is the vertex of y = (x − 2)² + 3?|(2, 3)|(−2, 3)|(2, −3)|(3, 2)|Dạng y = a(x − h)² + k có đỉnh (h, k).
A parabola has zeros at x = 1 and x = 5 and passes through (0, 10). What is its minimum value?|−8|−4|8|10|Dạng y = a(x − 1)(x − 5). Thay (0, 10) được a = 2. Đỉnh có hoành độ 3 và tung độ −8.
17|Roots and sign of a quadratic|Nghiệm và dấu của tam thức bậc hai
What are the roots of x² − 9 = 0?|−3 and 3|0 and 9|3 only|−9 and 9|Ta có x² = 9, suy ra x = ±3.
For which x is (x − 2)(x + 1) < 0?|−1 < x < 2|x < −1 or x > 2|−1 ≤ x ≤ 2|x > 2|Tích của hai thừa số trái dấu khi x nằm giữa hai nghiệm −1 và 2.
Solve −x² + 4x − 3 ≥ 0.|1 ≤ x ≤ 3|1 < x < 3|x ≤ 1 or x ≥ 3|−1 ≤ x ≤ 3|Biểu thức bằng −(x − 1)(x − 3), không âm giữa hai nghiệm và tại hai đầu mút.
18|Radical equation and extraneous solution|Phương trình chứa căn và nghiệm ngoại lai
Solve √(x + 1) = 3.|x = 8|x = 10|x = 2|x = 9|Bình phương được x + 1 = 9. Thay x = 8 vào phương trình gốc được √9 = 3.
Solve √(2x − 1) = x.|x = 1|x = 0|x = −1|No real solution|Điều kiện x ≥ 1/2. Bình phương được x² − 2x + 1 = 0. Nghiệm x = 1 thỏa.
Solve √(x + 6) = x.|x = 3|x = −2|x = −2 or x = 3|No real solution|Cần x ≥ 0. Bình phương được x² − x − 6 = 0, có hai nghiệm −2 và 3. Giữ x = 3.
19|Direction and normal vectors|Vectơ chỉ phương và vectơ pháp tuyến
Which is a normal vector to 2x + 3y = 7?|(2, 3)|(3, −2)|(1, 7)|(7, 1)|Hai hệ số trước x, y tạo thành vectơ pháp tuyến (2, 3).
Which line has slope 2 and passes through (1, 3)?|y = 2x + 1|y = 2x − 1|y = x + 2|y = −2x + 5|Đường thẳng có dạng y = 2x + b. Thay (1, 3) được b = 1.
Which equation describes the line x = 1 + 2t, y = 3 − t?|x + 2y = 7|x − 2y = 7|2x + y = 5|x + y = 4|Khử t: x + 2y = 1 + 2t + 6 − 2t = 7.
20|Parallel lines and distance|Đường thẳng song song và khoảng cách
Which line is parallel to y = 3x + 1?|y = 3x − 2|y = −3x + 1|y = x + 3|y = x/3 + 1|Hai đường thẳng phân biệt có cùng hệ số góc 3 thì song song.
At which point do y = x + 1 and y = −x + 5 intersect?|(2, 3)|(3, 2)|(0, 1)|(1, 4)|Giải x + 1 = −x + 5 cho x = 2, rồi thay được y = 3.
What is the distance between 3x + 4y = 0 and 3x + 4y = 15?|3|5|15|1/3|Hai đường song song có cùng pháp tuyến (3, 4). Khoảng cách bằng 15/√(9 + 16) = 3.
21|Circle and tangent line|Đường tròn và tiếp tuyến
What is the radius of x² + y² = 25?|5|25|10|√5|Bình phương bán kính bằng 25, nên bán kính bằng 5.
Which point lies on (x − 1)² + (y + 2)² = 9?|(4, −2)|(1, −2)|(1, 2)|(3, −2)|Thay (4, −2) vào được (4 − 1)² + 0² = 9.
Which line is tangent to x² + y² = 25 at (3, 4)?|3x + 4y = 25|4x − 3y = 0|3x + 4y = 5|y = 4|Tiếp tuyến vuông góc với bán kính (3, 4) và qua (3, 4), nên 3x + 4y = 9 + 16.
22|Conic sections and foci|Đường conic và tiêu điểm
Which conic is described by y = x²?|A parabola|An ellipse|A hyperbola|A circle|Đồ thị của hàm số bậc hai y = x² là một parabol.
What is the length of the major axis of x²/25 + y²/9 = 1?|10|5|6|8|Nửa trục lớn là √25 = 5, nên trục lớn dài 10.
What is the distance between the two foci of x²/25 + y²/9 = 1?|8|4|6|10|Với elip, c² = a² − b² = 25 − 9 = 16. Hai tiêu điểm cách nhau 2c = 8.
23|Addition and multiplication principles|Quy tắc cộng và quy tắc nhân
There are 4 shirts and 3 pairs of trousers. How many one-shirt, one-trouser outfits are possible?|12|7|16|24|Chọn áo có 4 cách, với mỗi cách chọn quần có 3 cách, tổng 4·3 = 12.
A student chooses one art club or one sport club. There are 3 art clubs and 5 sport clubs, with no overlap. How many choices are there?|8|15|2|5|Hai nhóm lựa chọn rời nhau, nên theo quy tắc cộng có 3 + 5 = 8 cách.
How many three-digit numbers can be formed from 0, 1, 2 and 3 if no digit is repeated?|18|24|27|36|Chữ số đầu có 3 cách vì không thể là 0. Hai vị trí còn lại có 3 rồi 2 cách. Tích bằng 18.
24|Permutations and combinations|Hoán vị, chỉnh hợp và tổ hợp
How many permutations of three distinct letters are there?|6|3|9|12|Có 3·2·1 = 6 cách sắp xếp ba chữ cái khác nhau.
How many ways can two students be chosen from five if order does not matter?|10|20|5|25|Số tổ hợp là 5·4/2 = 10.
How many distinct arrangements can be made from the letters in LEVEL?|30|60|120|20|Có 5 vị trí, L và E đều lặp hai lần. Số cách là 5!/(2!·2!) = 30.
25|Binomial expansion and coefficient|Khai triển nhị thức và hệ số
What is the coefficient of x in (1 + x)³?|3|1|6|9|Có 3 cách chọn x từ đúng một trong ba thừa số.
What is the coefficient of x² in (1 + 2x)⁴?|24|6|12|16|Chọn 2 trong 4 thừa số để lấy 2x. Hệ số là 6·2² = 24.
What is the constant term in (x + 2/x)⁴?|24|4|16|48|Muốn số mũ bằng 0, chọn 2 thừa số x và 2 thừa số 2/x. Hệ số bằng 6·2² = 24.
26|Sample space and event|Không gian mẫu và biến cố
How many outcomes are in the sample space of a single roll of a standard die?|6|2|12|36|Sáu mặt cho sáu kết quả có thể xảy ra.
What is the probability of rolling a number greater than 4 on a fair six-sided die?|1/3|1/6|1/2|2/3|Có hai kết quả thuận lợi 5, 6 trong sáu kết quả đồng khả năng.
Two fair dice are rolled. What is the probability that their sum is 7?|1/6|1/12|1/9|1/3|Có 36 cặp có thứ tự đồng khả năng. Sáu cặp từ (1, 6) đến (6, 1) có tổng 7, nên xác suất bằng 1/6.
27|Complementary event|Biến cố đối
What is the complement of “at least one head”?|No heads|Exactly one head|At least one tail|Only heads|Phủ định của “ít nhất một” là “không có”.
Two fair coins are tossed. What is the probability of getting exactly one head?|1/2|1/4|3/4|1/3|Trong bốn kết quả, có hai kết quả một ngửa một sấp, nên xác suất bằng 1/2.
Three cards are drawn uniformly without replacement from five distinct red cards and three distinct blue cards. What is the probability of drawing at least one blue card?|23/28|5/28|3/8|13/28|Biến cố đối là rút toàn thẻ đỏ. Xác suất biến cố đối bằng C(5,3)/C(8,3) = 10/56 = 5/28. Lấy 1 trừ đi được 23/28.
`,
    11: `
1|Coterminal angles and radians|Các góc cùng tia cuối và đơn vị radian
How many radians are in 180°?|π|π/2|2π|π/3|Nửa vòng tròn ứng với 180° hay π radian.
Which angle is coterminal with 45°?|405°|315°|225°|135°|Hai góc cùng tia cuối khi hơn kém nhau một bội của 360°. 405° − 45° = 360°.
The terminal side of θ is in Quadrant III and cos θ = −5/13. What is sin θ?|−12/13|12/13|−5/13|5/13|Từ sin² θ = 1 − 25/169 = 144/169. Góc phần tư III có sin âm, nên sin θ = −12/13.
2|Trigonometric identity|Đẳng thức lượng giác
What is sin² x + cos² x?|1|0|2|sin x|Đây là đẳng thức lượng giác cơ bản.
If sin x = 3/5 and cos x = 4/5, what is sin(2x)?|24/25|12/25|7/25|−7/25|Công thức nhân đôi cho sin(2x) = 2·(3/5)·(4/5) = 24/25.
What does cos(x + y) + cos(x − y) simplify to?|2 cos x cos y|2 sin x sin y|−2 sin x sin y|cos x cos y|Khai triển theo công thức cộng và trừ, hai hạng tử chứa sin x sin y triệt tiêu.
3|Period, range and symmetry|Chu kỳ, tập giá trị và tính đối xứng
What is the period of y = sin x?|2π|π|π/2|4π|Hàm sin lặp lại sau 2π, là chu kỳ dương nhỏ nhất.
What is the range of y = 3 cos x − 1?|[−4, 2]|[−3, 3]|[−2, 4]|[−1, 3]|Từ −1 ≤ cos x ≤ 1, nhân 3 rồi trừ 1 được −4 ≤ y ≤ 2.
What is the smallest positive period of y = cos(3x − π/4)?|2π/3|2π|π/3|3π/2|Đối số phải tăng 2π để hàm cos lặp lại. Giải 3T = 2π được T = 2π/3.
4|Trigonometric solution|Nghiệm phương trình lượng giác
Which angle in [0, π] satisfies cos x = 0?|π/2|0|π/3|π|Trên đoạn đã cho, cos chỉ bằng 0 tại π/2.
Which pair gives all solutions of sin x = √3/2 on [0, 2π)?|π/3 and 2π/3|π/6 and 5π/6|π/3 and 5π/3|2π/3 and 4π/3|Sin dương ở góc phần tư I, II. Giá trị √3/2 có góc tham chiếu π/3.
How many solutions does cos(2x) = 0 have on [0, 2π)?|4|2|3|8|Đặt t = 2x, ta có 0 ≤ t < 4π. Có bốn nghiệm t = π/2 + kπ với k = 0, 1, 2, 3.
5|Sequence and recursive rule|Dãy số và công thức truy hồi
If uₙ = 2n + 1, what is u₄?|9|7|8|10|Thay n = 4 được 2·4 + 1 = 9.
Let u₁ = 3 and uₙ₊₁ = 2uₙ − 1. What is u₃?|9|5|7|11|Tính lần lượt u₂ = 2·3 − 1 = 5 và u₃ = 2·5 − 1 = 9.
Which statement is true for the sequence uₙ = n/(n + 1), n ≥ 1?|It is increasing and bounded above by 1.|It is decreasing and bounded above by 1.|It is increasing and unbounded.|It is constant.|Viết uₙ = 1 − 1/(n + 1). Phần bị trừ dương và giảm dần, nên dãy tăng và luôn nhỏ hơn 1.
6|Arithmetic progression and common difference|Cấp số cộng và công sai
What is the common difference of 4, 9, 14, …?|5|4|9|13|Lấy 9 − 4 = 5.
What is the sum of the first eight terms of 2, 5, 8, …?|100|92|96|108|Số hạng thứ tám là 2 + 7·3 = 23. Tổng bằng 8(2 + 23)/2 = 100.
In an arithmetic progression, u₃ = 10 and u₇ = 22. What is the sum of its first seven terms?|91|84|98|112|Công sai bằng (22 − 10)/4 = 3, u₁ = 4. Tổng S₇ = 7(4 + 22)/2 = 91.
7|Geometric progression and common ratio|Cấp số nhân và công bội
What is the common ratio of 3, 12, 48, …?|4|3|9|12|Lấy 12/3 = 4; tỉ số tiếp theo cũng bằng 4.
What is the sum of the first four terms of 2, 6, 18, …?|80|54|78|82|Bốn số hạng là 2, 6, 18 và 54. Tổng là 80.
A geometric progression with positive ratio has u₂ = 6 and u₄ = 54. What is u₅?|162|108|81|486|Ta có q² = 54/6 = 9. Vì q dương nên q = 3, suy ra u₅ = 54·3 = 162.
8|Class interval and frequency|Nhóm số liệu và tần số
Which interval contains the value 20?|[20, 30)|[10, 20)|[0, 10)|[30, 40)|Nhóm [20, 30) chứa đầu trái 20 và không chứa đầu phải 30.
Three groups have frequencies 4, 7 and 9. What is the sample size?|20|9|16|21|Cỡ mẫu bằng tổng các tần số: 4 + 7 + 9 = 20.
Cumulative frequencies for [0, 5), [5, 10), [10, 15), [15, 20) are 3, 11, 17, 20. Which group has the largest frequency?|[5, 10)|[0, 5)|[10, 15)|[15, 20)|Lấy hiệu các tần số tích lũy liên tiếp được 3, 8, 6 và 3. Nhóm [5, 10) có tần số lớn nhất là 8.
9|Mean and median of grouped data|Số trung bình và trung vị của mẫu ghép nhóm
What is the midpoint of [10, 20)?|15|10|20|5|Trung điểm của nhóm bằng (10 + 20)/2 = 15.
Frequencies for [0, 10) and [10, 20) are 3 and 7. What is the estimated mean?|12|10|15|14|Giá trị đại diện là 5 và 15. Trung bình ước lượng bằng (3·5 + 7·15)/10 = 12.
The groups [0, 10), [10, 20), [20, 30) have frequencies 6, 8, 6. What is the estimated median by linear interpolation?|15|10|17.5|20|Vị trí giữa là 20/2 = 10 thuộc nhóm [10, 20). Nội suy được 10 + (10 − 6)/8·10 = 15.
10|Points, lines and planes|Điểm, đường thẳng và mặt phẳng
How many noncollinear points determine a unique plane?|3|1|2|4|Ba điểm không thẳng hàng xác định một mặt phẳng duy nhất.
Two distinct planes both contain the points A and B. What is their intersection?|Line AB|Point A only|Point B only|No intersection|Hai mặt phẳng phân biệt có chung A và B thì có giao tuyến là đường thẳng AB.
In tetrahedron ABCD, what is the intersection of planes (ABC) and (ACD)?|Line AC|Line AB|Line CD|Point A only|Hai mặt phẳng có chung A và C, nên giao tuyến là AC.
11|Parallel and skew lines|Hai đường thẳng song song và hai đường thẳng chéo nhau
How many common points do two distinct parallel lines have?|0|1|2|Infinitely many|Hai đường thẳng song song phân biệt không có điểm chung.
In cube ABCD.A′B′C′D′, which line is parallel to AB?|CD|BC|AA′|AC|CD và AB là hai cạnh đối của hình vuông đáy.
In tetrahedron ABCD, how are AB and CD related?|Skew|Parallel|Intersecting|Coincident|AB và CD là hai cạnh đối. Nếu đồng phẳng thì cả bốn đỉnh thuộc cùng một mặt phẳng, trái với giả thiết tứ diện.
12|A line parallel to a plane|Đường thẳng song song với mặt phẳng
Can a line parallel to a plane have a point in common with that plane?|No|Exactly one point|Exactly two points|Every point|Theo định nghĩa, đường thẳng song song với mặt phẳng khi không có điểm chung.
In cube ABCD.A′B′C′D′, which edge is parallel to plane (ABCD)?|A′B′|AA′|BB′|AB|A′B′ nằm trong mặt trên song song với mặt đáy, nên không cắt (ABCD).
In pyramid S.ABCD with parallelogram base, M and N are the midpoints of SA and SB. How is MN related to plane (ABCD)?|MN is parallel to the plane.|MN lies in the plane.|MN is perpendicular to the plane.|MN meets the plane at M.|MN là đường trung bình tam giác SAB, nên MN ∥ AB. MN nằm ngoài mặt đáy và song song với AB nằm trong đáy, nên MN ∥ (ABCD).
13|Parallel planes|Hai mặt phẳng song song
Which two face planes of cube ABCD.A′B′C′D′ are parallel?|(ABCD) and (A′B′C′D′)|(ABCD) and (ABB′A′)|(ABCD) and (BCC′B′)|(ABB′A′) and (ADD′A′)|Hai mặt đáy đối diện của hình lập phương thuộc hai mặt phẳng song song.
A third plane meets two parallel planes along distinct lines. How are the two intersection lines related?|They are parallel.|They are skew.|They intersect.|They are always perpendicular.|Hai giao tuyến cùng nằm trong mặt phẳng thứ ba. Nếu gặp nhau, hai mặt phẳng song song sẽ có điểm chung.
In tetrahedron SABC, M, N and P are the midpoints of SA, SB and SC. Which plane is parallel to (MNP)?|(ABC)|(SAB)|(SAC)|(SBC)|MN ∥ AB và MP ∥ AC. Hai đường cắt nhau của (MNP) lần lượt song song với hai đường cắt nhau của (ABC), nên hai mặt phẳng song song.
14|Parallel projection|Phép chiếu song song
What is the parallel projection of a point already in the projection plane?|The same point|A line|A plane|No image|Đường chiếu đi qua chính điểm đó trên mặt phẳng chiếu.
What is the parallel projection of a segment parallel to the projection direction?|A point|A longer segment|A ray|A line not parallel to the segment|Mọi điểm của đoạn có cùng một đường chiếu, nên cùng chiếu tới một điểm.
A, M and B are collinear, with M the midpoint of AB. The projections of A and B are distinct. What is the projection of M?|The midpoint of the projected segment|One of the two endpoints|A point outside the projected segment|The projection of M cannot be determined.|Phép chiếu song song bảo toàn tỉ số của hai đoạn thẳng cùng phương khi chúng không suy biến, nên ảnh của M là trung điểm.
15|Limit of a sequence|Giới hạn của dãy số
What is the limit of 1/n as n tends to infinity?|0|1|∞|−1|Mẫu tăng vô hạn, nên nghịch đảo tiến tới 0.
What is the limit of (3n + 1)/(n + 2) as n tends to infinity?|3|1|2|0|Chia tử và mẫu cho n. Giới hạn bằng (3 + 0)/(1 + 0) = 3.
What is the sum of the convergent series 4 + 2 + 1 + 1/2 + …?|8|6|7|12|Đây là cấp số nhân lùi vô hạn có u₁ = 4, q = 1/2. Tổng bằng 4/(1 − 1/2) = 8.
16|One-sided and two-sided limits|Giới hạn một phía và hai phía
What is the limit of 2x + 1 as x tends to 3?|7|5|6|8|Hàm bậc nhất liên tục nên thay trực tiếp x = 3.
Find the limit of (x² − 1)/(x − 1) as x tends to 1.|2|1|0|The limit does not exist.|Với x ≠ 1, rút gọn thành x + 1 rồi lấy giới hạn được 2.
What is the two-sided limit of ∣x∣/x as x tends to 0?|The limit does not exist.|0|1|−1|Giới hạn bên trái bằng −1, bên phải bằng 1. Hai giới hạn một phía khác nhau.
17|Continuity at a point|Tính liên tục tại một điểm
Is f(x) = x² + 1 continuous at x = 0?|Yes|No, it is undefined.|No, the limit does not exist.|Only if f(0) is changed to 0.|Hàm đa thức liên tục tại mọi số thực, nên liên tục tại 0.
At which point is f(x) = 1/(x − 2) discontinuous on the real line?|x = 2|x = −2|x = 0|x = 1|Tại x = 2, mẫu bằng 0 nên hàm số không xác định.
Let f(x) = 2x + k for x < 1 and f(x) = x² + 3 for x ≥ 1. Find k so that f is continuous at x = 1.|2|1|3|4|Giới hạn trái bằng 2 + k. Giá trị tại 1 và giới hạn phải đều bằng 4. Giải 2 + k = 4 được k = 2.
18|Powers and roots|Lũy thừa và căn
What is 16 raised to the power 1/2?|4|8|2|16|16^(1/2) là căn bậc hai số học của 16, bằng 4.
What is 27^(2/3)?|9|6|3|18|Lấy căn bậc ba của 27 được 3, rồi bình phương được 9.
For a > 0, what is a^(3/2) divided by a^(−1/2)?|a²|a|a³|1/a²|Khi chia hai lũy thừa cùng cơ số, trừ các số mũ: 3/2 − (−1/2) = 2.
19|Logarithm and its base|Lôgarit và cơ số
What is log₂ 8?|3|4|2|8|Vì 2³ = 8 nên log₂ 8 = 3.
What is log₃ 9 + log₃ 27?|5|6|9|3|Hai lôgarit lần lượt bằng 2 và 3, nên tổng bằng 5.
If log₂ x = 3 and log₂ y = −1, what is log₂(x²/y)?|7|5|6|8|Áp dụng quy tắc lôgarit, được 2 log₂ x − log₂ y = 6 − (−1) = 7.
20|Exponential and logarithmic functions|Hàm số mũ và hàm số lôgarit
What is the value of y = 2ˣ at x = 0?|1|0|2|−1|Cơ số dương nâng lên số mũ 0 bằng 1.
On which domain is y = log₃ x defined?|x > 0|x ≥ 0|All real numbers|x > 1|Biểu thức lấy lôgarit phải dương.
Which statement about f(x) = log₍₁⁄₂₎x is true?|It decreases for x > 0 and f(1) = 0.|It increases for x > 0 and f(1) = 0.|It is defined for all real x.|It decreases for x > 0 and f(1) = 1.|Cơ số thuộc (0, 1) nên hàm nghịch biến trên (0, +∞). Lôgarit của 1 luôn bằng 0.
21|Exponential and logarithmic equations|Phương trình mũ và lôgarit
Solve 3ˣ = 81.|x = 4|x = 3|x = 2|x = 9|Viết 81 = 3⁴ rồi đồng nhất số mũ.
Solve (1/2)ˣ > 1/8.|x < 3|x > 3|x ≥ 3|x ≤ 3|Vì 1/8 = (1/2)³ và cơ số nhỏ hơn 1, phải đổi chiều khi so sánh số mũ.
Solve log₂(x − 1) + log₂(x − 3) = 3.|x = 5|x = −1|x = −1 or x = 5|x = 4|Điều kiện x > 3. Gộp log được (x − 1)(x − 3) = 8. Hai nghiệm đại số là −1 và 5; chỉ 5 thỏa.
22|Angle between lines|Góc giữa hai đường thẳng
What is the angle between two perpendicular lines?|90°|0°|45°|180°|Hai đường thẳng vuông góc tạo góc 90°.
In cube ABCD.A′B′C′D′, what is the angle between AB and B′C′?|90°|0°|45°|60°|B′C′ ∥ BC và AB ⟂ BC, nên góc giữa AB và B′C′ bằng 90°.
If direction vectors of two lines form an angle of 140°, what is the smaller angle between the lines?|40°|50°|70°|140°|Góc giữa hai đường thẳng là góc không vượt quá 90°. Lấy 180° − 140° = 40°.
23|A line perpendicular to a plane|Đường thẳng vuông góc với mặt phẳng
A line is perpendicular to a plane. Is it perpendicular to every line in the plane through its foot?|Yes|Only to one line|Only to two parallel lines|Never|Đường thẳng vuông góc mặt phẳng thì vuông góc mọi đường trong mặt phẳng, gồm các đường qua chân chiếu.
In cube ABCD.A′B′C′D′, which line is perpendicular to plane (ABCD)?|AA′|AB|AC|A′B′|AA′ vuông góc với hai đường cắt nhau AB, AD trong mặt đáy, nên vuông góc với mặt đáy.
Line SO is perpendicular to both lines OA and OB, which intersect at O. If A, O and B are noncollinear, what follows?|SO is perpendicular to plane (AOB).|SO is parallel to plane (AOB).|SO lies in plane (AOB).|SO is perpendicular only to OA.|Một đường thẳng vuông góc với hai đường cắt nhau trong một mặt phẳng thì vuông góc với mặt phẳng đó.
24|Orthogonal projection and line–plane angle|Phép chiếu vuông góc và góc giữa đường thẳng với mặt phẳng
What is the orthogonal projection of (2, 3, 5) onto the xy-plane?|(2, 3, 0)|(0, 3, 5)|(2, 0, 5)|(0, 0, 5)|Chiếu vuông góc xuống mặt phẳng z = 0 giữ hai tọa độ x, y và thay z bằng 0.
A line segment has length 10 and its orthogonal projection onto a plane has length 8. What is the cosine of their angle?|4/5|3/5|5/4|2/5|Hình chiếu là cạnh kề ứng với góc giữa đoạn thẳng và mặt phẳng. Cosin bằng 8/10 = 4/5.
The endpoints of a segment differ by 3 units in x, 4 in y, and 5 in z. What is the angle between the segment and the xy-plane?|45°|30°|60°|90°|Hình chiếu lên Oxy dài √(3² + 4²) = 5, bằng độ chênh cao. Tang của góc bằng 1, nên góc là 45°.
25|Dihedral angle and perpendicular planes|Góc nhị diện và hai mặt phẳng vuông góc
What is the angle between two perpendicular planes?|90°|0°|45°|180°|Hai mặt phẳng vuông góc tạo với nhau một góc 90°.
Which two coordinate planes have the x-axis as their intersection?|Oxy and Oxz|Oxy and Oyz|Oxz and Oyz|Oxy and Oxy|Giao của z = 0 với y = 0 là đường có y = z = 0, tức trục Ox.
Two unit normal vectors form a 120° angle. What is the smaller angle between their planes?|60°|30°|90°|120°|Góc giữa hai mặt phẳng bằng góc nhọn giữa hai phương pháp tuyến. Lấy 180° − 120° = 60°.
26|Distance in space|Khoảng cách trong không gian
What is the distance from (1, 4, −3) to the xy-plane?|3|4|1|8|Mặt phẳng Oxy có z = 0. Khoảng cách bằng ∣−3∣ = 3.
How far apart are the planes z = −2 and z = 5?|7|3|5|10|Hai mặt phẳng ngang có khoảng cách bằng |5 − (−2)| = 7.
In cube ABCD.A′B′C′D′ of edge 4, what is the distance between the skew lines AB and B′C′?|4|4√2|8|0|BB′ vuông góc với cả AB và B′C′, nên là đoạn vuông góc chung, dài 4.
27|Volume of prisms and pyramids|Thể tích khối lăng trụ và khối chóp
What is the volume of a prism with base area 10 and height 4?|40|14|20|120|Thể tích lăng trụ bằng diện tích đáy nhân chiều cao, tức 40.
What is the volume of a pyramid with base area 18 and height 5?|30|90|15|23|Thể tích khối chóp bằng 1/3 diện tích đáy nhân chiều cao: 18·5/3 = 30.
A plane parallel to the base of a pyramid intersects its height at the midpoint. If the original volume is 80, what is the volume of the smaller pyramid sharing the apex?|10|20|40|70|Khối chóp nhỏ đồng dạng với khối ban đầu theo tỉ số 1/2. Thể tích bằng 80·(1/2)³ = 10.
28|Union, intersection and independence|Biến cố hợp, giao và tính độc lập
Which notation means that both events A and B occur?|A ∩ B|A ∪ B|A only|The complement of A|Giao A ∩ B gồm các kết quả thuộc đồng thời A và B.
A fair die is rolled. Let A be rolling an even number and B be rolling a number greater than 4. Which outcomes are in A ∩ B?|{6}|{2, 4, 6}|{5, 6}|{4, 6}|A = {2, 4, 6} và B = {5, 6}; phần chung chỉ có 6.
If P(A) = 1/2, P(B) = 1/3 and P(A ∩ B) = 1/6, which statement is true?|A and B are independent.|A and B are mutually exclusive.|A and B cannot occur together.|B is the complement of A.|Vì P(A ∩ B) = 1/6 = (1/2)(1/3), hai biến cố độc lập.
29|Addition rule of probability|Công thức cộng xác suất
If A and B are disjoint with probabilities 0.2 and 0.3, what is P(A ∪ B)?|0.5|0.6|0.06|0.1|Hai biến cố xung khắc, nên xác suất hợp bằng 0,2 + 0,3 = 0,5.
If P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, what is P(A ∪ B)?|0.7|0.9|0.6|0.1|Dùng công thức cộng: 0,5 + 0,4 − 0,2 = 0,7.
In a class, P(A ∪ B) = 0.75, P(A) = 0.45 and P(B) = 0.50. What is the probability that exactly one of A and B occurs?|0.55|0.20|0.30|0.75|Xác suất giao là 0,45 + 0,50 − 0,75 = 0,20. Trừ giao khỏi hợp được 0,75 − 0,20 = 0,55.
30|Multiplication rule and independence|Công thức nhân và tính độc lập
Independent events have probabilities 0.4 and 0.5. What is the probability of both occurring?|0.20|0.90|0.45|0.10|Với hai biến cố độc lập, nhân xác suất: 0,4·0,5 = 0,20.
Two fair coins are tossed independently. What is the probability of two tails?|1/4|1/2|3/4|1/8|Mỗi lần có xác suất sấp là 1/2. Nhân hai xác suất được 1/4.
Independent components fail with probabilities 0.1 and 0.2. What is the probability that neither fails?|0.72|0.70|0.98|0.28|Xác suất hai bộ phận hoạt động là 0,9 và 0,8. Do độc lập, xác suất cả hai hoạt động bằng 0,72.
31|Derivative and tangent slope|Đạo hàm và hệ số góc tiếp tuyến
What is the derivative of the constant function f(x) = 7?|0|1|7|x|Hàm hằng không thay đổi, nên đạo hàm bằng 0.
If f(x) = x², what is the slope of the tangent at x = 3?|6|3|9|12|Đạo hàm f′(x) = 2x, nên hệ số góc tại x = 3 bằng 6.
If s(t) = t² + 2t, what is the instantaneous velocity at t = 4?|10|6|8|24|Vận tốc tức thời là đạo hàm theo thời gian: s′(t) = 2t + 2; tại t = 4 bằng 10.
32|Product and chain rules|Quy tắc đạo hàm tích và hàm hợp
What is the derivative of x⁵?|5x⁴|x⁴|5x⁵|4x⁵|Áp dụng quy tắc lũy thừa (xⁿ)′ = nxⁿ⁻¹.
What is the derivative of (3x + 1)²?|6(3x + 1)|2(3x + 1)|9x + 3|6x + 1|Dùng quy tắc hàm hợp: 2(3x + 1) nhân đạo hàm của 3x + 1 là 3.
What is the derivative of x²eˣ?|eˣ(x² + 2x)|2xeˣ|x²eˣ|eˣ(x² − 2x)|Dùng quy tắc tích: (x²)′eˣ + x²(eˣ)′ = 2xeˣ + x²eˣ.
33|Second derivative and acceleration|Đạo hàm cấp hai và gia tốc
What is the second derivative of x²?|2|2x|x|0|Đạo hàm cấp một là 2x; lấy đạo hàm lần nữa được 2.
If displacement is s(t) = t³ − 3t, what is the acceleration at t = 2?|12|9|6|3|Gia tốc s″(t) = 6t, nên tại t = 2 bằng 12.
If f(x) = x² sin x, what is f″(0)?|0|1|2|−2|Ta có f′ = 2x sin x + x² cos x và f″ = 2 sin x + 4x cos x − x² sin x. Tại x = 0 cả ba hạng tử đều bằng 0.
`,
    12: `
1|Monotonicity and local extrema|Tính đơn điệu và cực trị
If f′(x) > 0 throughout an interval, what can be said about f there?|It is strictly increasing.|It is strictly decreasing.|It is constant.|It is undefined.|Đạo hàm dương trên khoảng thì hàm số đồng biến trên khoảng đó.
At which x does f(x) = (x − 2)² + 1 have a local minimum?|x = 2|x = −2|x = 1|x = 0|Đạo hàm f′(x) = 2(x − 2) đổi dấu từ âm sang dương tại x = 2.
On which intervals is f(x) = x³ − 12x increasing?|x < −2 or x > 2|−2 < x < 2|x > 0|All real x|f′(x) = 3(x − 2)(x + 2) dương bên ngoài hai nghiệm −2 và 2.
2|Absolute maximum and minimum|Giá trị lớn nhất và nhỏ nhất
What is the maximum of f(x) = 2x + 1 on [0, 3]?|7|1|3|6|Hàm đồng biến, nên lớn nhất tại đầu mút phải x = 3.
What is the minimum of f(x) = x² − 4x + 1 on [0, 4]?|−3|−4|0|1|f(x) = (x − 2)² − 3. Điểm x = 2 nằm trong đoạn và cho giá trị −3.
What is the absolute maximum of f(x) = x³ − 3x on [−2, 1]?|2|−2|1|3|Điểm tới hạn trong đoạn là −1 và 1. So sánh f(−2) = −2, f(−1) = 2, f(1) = −2. Giá trị lớn nhất là 2.
3|Vertical, horizontal and oblique asymptotes|Tiệm cận đứng, ngang và xiên
What is the vertical asymptote of y = 1/(x − 2)?|x = 2|y = 2|x = 0|y = 0|Khi x tiến tới 2, mẫu tiến tới 0 còn tử là 1, nên x = 2 là tiệm cận đứng.
What is the horizontal asymptote of y = (2x + 1)/(x − 3)?|y = 2|x = 3|y = 1|y = 0|Khi x tiến ra vô cực, tỉ số hai hệ số bậc cao nhất là 2/1.
What is the oblique asymptote of y = (x² + 1)/(x − 1)?|y = x + 1|y = x − 1|y = x|x = 1|Chia đa thức được y = x + 1 + 2/(x − 1). Số hạng cuối tiến tới 0 khi x ra vô cực.
4|Function graph and variation table|Đồ thị hàm số và bảng biến thiên
What is the y-intercept of y = x³ − x + 2?|(0, 2)|(2, 0)|(0, 0)|(0, −2)|Giao với trục tung xảy ra khi x = 0, cho y = 2.
Which statement about the graph of y = x³ is true?|It increases on the real line.|It decreases on the real line.|It is symmetric about the y-axis.|It has a local maximum at x = 0.|Đạo hàm 3x² dương khi x khác 0 và không đổi dấu qua 0, nên hàm đồng biến trên ℝ.
How many distinct x-intercepts does y = x³ − 3x + 2 have?|2|0|1|3|Phân tích x³ − 3x + 2 = (x − 1)²(x + 2). Có hai nghiệm phân biệt 1 và −2.
5|Optimization and objective function|Bài toán tối ưu và hàm mục tiêu
Profit equals revenue minus cost. If revenue is 90 and cost is 65, what is the profit?|25|155|65|90|Lợi nhuận bằng 90 − 65 = 25.
A rectangle has perimeter 24 m. What is its largest area?|36 m²|24 m²|48 m²|144 m²|Hai cạnh có tổng 12. Viết diện tích x(12 − x) = 36 − (x − 6)². Giá trị lớn nhất là 36.
A farmer has 60 m of fence for three sides of a rectangle beside a river. What is the largest area?|450 m²|300 m²|600 m²|900 m²|Gọi chiều rộng là x, cạnh song song sông dài 60 − 2x. Diện tích −2x² + 60x đạt lớn nhất tại x = 15, được 450 m².
6|Vector addition in space|Phép cộng vectơ trong không gian
What is AB + BC?|AC|CA|BA|CB|Quy tắc ba điểm cho AB + BC = AC, kể cả khi ba điểm nằm trong không gian.
What is the sum of (1, 3, −2) and (2, −1, 5)?|(3, 2, 3)|(3, 4, 7)|(1, 2, 3)|(−1, 4, −7)|Cộng từng tọa độ: (1 + 2, 3 − 1, −2 + 5) = (3, 2, 3).
In parallelepiped ABCD.A′B′C′D′, which vector equals AB + AD + AA′?|AC′|AC|BD′|AA′|Hai vectơ AB + AD cho AC ở đáy. Cộng AA′, bằng CC′, được AC′.
7|Coordinates of points and vectors|Tọa độ của điểm và vectơ
What is the z-coordinate of (2, −4, 7)?|7|−4|2|0|Cao độ z là tọa độ thứ ba, bằng 7.
If A = (1, 2, −1) and B = (3, 0, 4), what are the coordinates of AB?|(2, −2, 5)|(4, 2, 3)|(−2, 2, −5)|(2, 2, 5)|Lấy tọa độ B trừ tọa độ A.
What is the centroid of the triangle with vertices (0, 0, 0), (6, 0, 0), and (0, 6, 9)?|(2, 2, 3)|(3, 3, 4.5)|(6, 6, 9)|(2, 2, 9)|Tọa độ trọng tâm là trung bình cộng theo từng trục, được (6/3, 6/3, 9/3).
8|Dot product and vector operations|Tích vô hướng và các phép toán vectơ
What is 2(1, −2, 3)?|(2, −4, 6)|(2, 4, 6)|(1, −4, 3)|(3, 0, 5)|Nhân từng tọa độ của vectơ với 2.
What is the dot product of (1, 2, 3) and (2, 0, −1)?|−1|1|5|6|Tích vô hướng là 1·2 + 2·0 + 3·(−1) = −1.
Find m so that (m, 1, 2) is perpendicular to (2, −3, 1).|1/2|−1/2|1|3/2|Cho tích vô hướng bằng 0: 2m − 3 + 2 = 0, nên m = 1/2.
9|Range and interquartile range|Khoảng biến thiên và khoảng tứ phân vị
What does Q₃ − Q₁ represent?|The interquartile range|The sample mean|The variance|The standard deviation|Hiệu của tứ phân vị thứ ba và thứ nhất là khoảng tứ phân vị.
A grouped sample spans intervals from [10, 20) to [40, 50). What is its grouped range, using the outer endpoints?|40|30|50|20|Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: 50 − 10 = 40.
A grouped sample has intervals [0, 10), [10, 20), [20, 30) with frequencies 8, 4, 8. What is its estimated interquartile range using linear interpolation?|17.5|15|20|12.5|Vị trí Q₁ là 5, cho Q₁ = 0 + 5·10/8 = 6,25. Vị trí Q₃ là 15, cho Q₃ = 20 + (15 − 12)·10/8 = 23,75. Hiệu bằng 17,5.
10|Variance and standard deviation of grouped data|Phương sai và độ lệch chuẩn của mẫu ghép nhóm
If the variance is 16, what is the standard deviation?|4|8|16|256|Độ lệch chuẩn bằng căn bậc hai của phương sai.
Groups [0, 10) and [10, 20) have equal frequencies. What is the variance estimated from their midpoints?|25|5|10|100|Giá trị đại diện là 5 và 15, trung bình là 10. Hai bình phương độ lệch đều bằng 25.
The groups [0, 10), [10, 20), [20, 30) have frequencies 1, 2, 1. What is the estimated variance?|50|25|100|√50|Trung bình bằng 15. Bình phương độ lệch của ba giá trị đại diện là 100, 0, 100. Trung bình có trọng số bằng 200/4 = 50.
11|Antiderivative and constant of integration|Nguyên hàm và hằng số tích phân
Which is an antiderivative of 2x?|x²|2|2x²|x|Lấy đạo hàm của x² được 2x.
What is the general antiderivative of 3x² + 2?|x³ + 2x + C|x³ + 2 + C|6x + C|3x³ + 2x + C|Lấy nguyên hàm từng hạng tử, được x³ + 2x, rồi cộng hằng số C.
If F′(x) = 6x − 2 and F(1) = 4, what is F(x)?|3x² − 2x + 3|3x² − 2x + 4|3x² + 2x − 1|6x² − 2x + 1|F(x) = 3x² − 2x + C. Thay x = 1 được 1 + C = 4, nên C = 3.
12|Definite integral and limits of integration|Tích phân xác định và cận tích phân
What is ∫₀² 3 dx?|6|3|2|9|Tích phân của hằng số 3 trên đoạn dài 2 bằng 3·2 = 6.
What is ∫₁³ 2x dx?|8|4|6|9|Một nguyên hàm của 2x là x². Thay cận được 3² − 1² = 8.
Suppose ∫₀² f(x) dx = 4 and ∫₂⁵ f(x) dx = −1. What is ∫₅⁰ 2f(x) dx?|−6|6|−10|10|Cộng theo khoảng được ∫₀⁵ f(x) dx = 3. Nhân 2 và đổi chiều tích phân cho −6.
13|Area between curves and volume of revolution|Diện tích giữa hai đường và thể tích khối tròn xoay
Which integral gives the area under y = x on [0, 2]?|∫₀² x dx|∫₀² x² dx|∫₀² 2x dx|∫₀² √x dx|Vì y = x không âm trên [0, 2], diện tích bằng tích phân của x.
What is the area between y = 2x and y = x² on [0, 2]?|4/3|2/3|8/3|4|Trên đoạn, 2x ≥ x². Tính ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3.
The region under y = x on [0, 2] is rotated about the x-axis. What is the volume?|8π/3|4π/3|2π|8π|Thiết diện vuông góc với trục có bán kính x và diện tích πx². Tích phân từ 0 đến 2 cho 8π/3.
14|Equation and normal vector of a plane|Phương trình và vectơ pháp tuyến của mặt phẳng
Which is a normal vector of 2x − y + 4z = 7?|(2, −1, 4)|(2, 1, 4)|(7, 0, 0)|(−1, 2, 4)|Lấy ba hệ số đứng trước x, y, z.
Which plane passes through (1, 2, 3) and has normal (0, 1, 0)?|y = 2|x = 1|z = 3|x + y + z = 6|Pháp tuyến (0, 1, 0) cho mặt phẳng dạng y = h. Thay điểm được h = 2.
What is the distance from (1, 1, 1) to the plane 2x + 2y + z − 2 = 0?|1|3|3/5|1/3|Tử số là giá trị tuyệt đối của 2 + 2 + 1 − 2, bằng 3. Mẫu số √(4 + 4 + 1) cũng bằng 3.
15|Parametric equation and direction vector|Phương trình tham số và vectơ chỉ phương
Which is a direction vector for x = 1 + t, y = 2 − 3t, z = 4 + 2t?|(1, −3, 2)|(1, 2, 4)|(1, 3, 2)|(2, −3, 1)|Lấy hệ số đứng trước t của ba phương trình.
Which point is on x = t, y = 1 + 2t, z = 3 − t?|(2, 5, 1)|(2, 4, 1)|(1, 3, 3)|(0, 0, 3)|Với t = 2, tọa độ lần lượt là 2, 5, 1.
Where does the line x = 1 + 2t, y = t, z = 3 − t meet the plane x + y + z = 8?|(5, 2, 1)|(3, 1, 2)|(1, 0, 3)|(7, 3, 0)|Thay tham số vào mặt phẳng: 4 + 2t = 8, nên t = 2. Điểm giao là (5, 2, 1).
16|Angles between lines and planes|Góc giữa các đường thẳng và mặt phẳng
What is the angle between lines with direction vectors (1, 0, 0) and (0, 1, 0)?|90°|0°|45°|60°|Hai vectơ khác 0 có tích vô hướng bằng 0, nên hai phương vuông góc.
A line is parallel to the plane z = 0. What is the angle between them?|0°|30°|45°|90°|Một đường song song với mặt phẳng tạo góc 0° với mặt phẳng.
A line has direction vector (1, 1, √2). What angle does it make with the xy-plane?|45°|30°|60°|90°|Hình chiếu ngang của vectơ dài √(1² + 1²) = √2, bằng độ lớn thành phần đứng. Tang của góc bằng 1.
17|Sphere, center and radius|Mặt cầu, tâm và bán kính
What is the center of (x − 1)² + (y + 2)² + (z − 3)² = 16?|(1, −2, 3)|(−1, 2, −3)|(1, 2, 3)|(4, 4, 4)|So với dạng chuẩn, tâm có tọa độ (1, −2, 3).
Which point is on the sphere x² + y² + z² = 14?|(1, 2, 3)|(1, 1, 3)|(2, 2, 2)|(0, 0, 4)|Bình phương khoảng cách từ (1, 2, 3) đến tâm bằng 1 + 4 + 9 = 14.
What is the radius of x² + y² + z² − 2x + 4y − 6z − 2 = 0?|4|2|√14|16|Hoàn thành bình phương được (x − 1)² + (y + 2)² + (z − 3)² = 16, nên r = 4.
18|Conditional probability and multiplication|Xác suất có điều kiện và công thức nhân
Which expression gives P(A given B) when P(B) > 0?|P(A ∩ B)/P(B)|P(A)/P(B)|P(A ∪ B)/P(B)|P(B)/P(A ∩ B)|Trong không gian giới hạn bởi B, phần thuận lợi là A ∩ B, nên chia xác suất giao cho P(B).
If P(B) = 0.4 and P(A ∩ B) = 0.1, what is P(A given B)?|0.25|0.04|0.3|0.5|Áp dụng định nghĩa: P(A ∩ B)/P(B) = 0,1/0,4 = 0,25.
A bag has 4 red and 3 blue balls. Two balls are drawn at random without replacement. What is the probability that both are red?|2/7|4/7|16/49|1/3|Lần đầu P(đỏ) = 4/7. Biết lần đầu đỏ, lần hai còn 3 đỏ trong 6 quả. Nhân 4/7 với 3/6 được 2/7.
19|Total probability and Bayes’ theorem|Công thức xác suất toàn phần và định lý Bayes
When A and its complement partition all outcomes, which expression gives P(B)?|P(A)P(B given A) + P(not A)P(B given not A)|P(B given A) + P(B given not A)|P(A) + P(B given A)|P(A)P(B given A)|Tách biến cố B theo hai trường hợp A và biến cố đối của A rồi cộng xác suất.
Two suppliers provide equal numbers of items. Their defect rates are 1% and 5%. What is the overall defect rate?|3%|2%|4%|6%|Hai nguồn có trọng số bằng nhau, nên xác suất lỗi là (1% + 5%)/2 = 3%.
Box A is chosen with probability 1/3 and gives a red ball with probability 3/4. Box B is chosen otherwise and gives a red ball with probability 1/4. Given that the ball is red, what is the probability box A was chosen?|3/5|1/3|1/2|3/4|Xác suất chọn A và được đỏ là 1/4. Xác suất được đỏ là 1/4 + 1/6 = 5/12. Áp dụng Bayes, (1/4)/(5/12) = 3/5.
`,
  };

  for (const [grade, text] of Object.entries(lessons)) {
    const rows = text.trim().split('\n');
    for (let i = 0; i < rows.length; i += 4) {
      const [lesson, topic, meaning] = rows[i].split('|');
      for (const [level, row] of rows.slice(i + 1, i + 4).entries()) {
        const [question, correct, a, b, c, solution] = row.split('|');
        window.MATH_CHALLENGES[grade].push({
          lesson: Number(lesson), level, topic, question, options: [correct, a, b, c],
          hint: `${topic} nghĩa là: ${meaning.toLocaleLowerCase('vi')}.`,
          solution,
        });
      }
    }
  }
})();
