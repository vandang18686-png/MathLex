(()=>{
const rows=[
 [
  "Đọc đề",
  "What are we trying to find?",
  "Ta cần tìm gì?",
  "We need to find the area of the triangle.",
  "Ta cần tìm diện tích tam giác."
 ],
 [
  "Đọc đề",
  "What information are we given?",
  "Đề bài cho biết những gì?",
  "We know the base and the height.",
  "Ta biết độ dài đáy và chiều cao."
 ],
 [
  "Đọc đề",
  "Which formula should we use?",
  "Ta nên dùng công thức nào?",
  "We multiply the base by the height and divide by two.",
  "Ta nhân độ dài đáy với chiều cao rồi chia cho hai."
 ],
 [
  "Đọc đề",
  "What if the base is six and the height is four?",
  "Nếu đáy dài sáu đơn vị và chiều cao là bốn đơn vị thì sao?",
  "The area is twelve square units.",
  "Diện tích là mười hai đơn vị vuông."
 ],
 [
  "Đọc đề",
  "Why do we divide by two?",
  "Vì sao ta chia cho hai?",
  "The triangle has half the area of a parallelogram with the same base and height.",
  "Diện tích tam giác bằng một nửa diện tích hình bình hành có cùng đáy và chiều cao."
 ],
 [
  "Đại số",
  "How do we solve two x plus three equals eleven?",
  "Ta giải phương trình 2x + 3 = 11 thế nào?",
  "First, we subtract three from both sides.",
  "Trước tiên, ta trừ cả hai vế cho 3."
 ],
 [
  "Đại số",
  "What equation do we get after subtracting three?",
  "Sau khi trừ đi 3, ta được phương trình nào?",
  "Two x equals eight.",
  "2x bằng 8."
 ],
 [
  "Đại số",
  "How can we isolate x now?",
  "Bây giờ làm thế nào để tách x ra?",
  "We divide both sides by two.",
  "Ta chia cả hai vế cho 2."
 ],
 [
  "Đại số",
  "What is the value of x?",
  "Giá trị của x là bao nhiêu?",
  "The solution is four.",
  "Nghiệm là 4."
 ],
 [
  "Đại số",
  "How can we check our answer?",
  "Ta kiểm tra đáp án bằng cách nào?",
  "We substitute four for x in the original equation.",
  "Ta thay x bằng 4 trong phương trình ban đầu."
 ],
 [
  "Hàm số",
  "What does the horizontal axis represent?",
  "Trục ngang biểu diễn đại lượng nào?",
  "It represents time in seconds.",
  "Trục ngang biểu diễn thời gian tính bằng giây."
 ],
 [
  "Hàm số",
  "What does the vertical axis show?",
  "Trục đứng biểu diễn gì?",
  "It shows distance in metres.",
  "Trục đứng biểu diễn quãng đường tính bằng mét."
 ],
 [
  "Hàm số",
  "What does the slope of this distance versus time graph tell us?",
  "Hệ số góc của đồ thị quãng đường theo thời gian cho ta biết gì?",
  "It tells us the speed.",
  "Nó cho ta biết tốc độ."
 ],
 [
  "Hàm số",
  "What does a horizontal segment mean here?",
  "Ở đây, một đoạn nằm ngang có ý nghĩa gì?",
  "The object is at rest during that interval.",
  "Vật đứng yên trong khoảng thời gian đó."
 ],
 [
  "Hàm số",
  "How fast is the object moving if it travels ten metres in two seconds at a constant speed?",
  "Nếu vật đi đều được 10 mét trong 2 giây thì tốc độ là bao nhiêu?",
  "It moves at five metres per second.",
  "Vật chuyển động với tốc độ 5 mét mỗi giây."
 ],
 [
  "Xác suất",
  "How many outcomes are possible when we roll a standard die once?",
  "Gieo một con xúc xắc thông thường một lần thì có bao nhiêu kết quả có thể xảy ra?",
  "There are six possible outcomes.",
  "Có sáu kết quả có thể xảy ra."
 ],
 [
  "Xác suất",
  "Are all six outcomes equally likely?",
  "Cả sáu kết quả có đồng khả năng xảy ra không?",
  "Yes, if the die is fair.",
  "Có, nếu xúc xắc cân đối và đồng chất."
 ],
 [
  "Xác suất",
  "Which outcomes give us an even number?",
  "Những kết quả nào cho ta số chẵn?",
  "Two, four and six are even.",
  "Hai, bốn và sáu là các số chẵn."
 ],
 [
  "Xác suất",
  "What is the probability of rolling an even number on a fair die?",
  "Xác suất gieo được số chẵn với xúc xắc cân đối và đồng chất là bao nhiêu?",
  "Three out of six, or one half.",
  "Ba phần sáu, tức là một phần hai."
 ],
 [
  "Xác suất",
  "Can we roll a seven with this die?",
  "Ta có thể gieo được mặt bảy chấm với xúc xắc này không?",
  "No, the probability is zero.",
  "Không, xác suất bằng không."
 ],
 [
  "10-1",
  "Is five an even number?",
  "Năm có phải là số chẵn không?",
  "No. The statement is false.",
  "Không. Mệnh đề đó sai."
 ],
 [
  "10-1",
  "How would you negate “all primes are odd”?",
  "Em phủ định “mọi số nguyên tố đều lẻ” thế nào?",
  "At least one prime is even. Two is an example.",
  "Có ít nhất một số nguyên tố chẵn, chẳng hạn số 2."
 ],
 [
  "10-2",
  "What is the intersection of the sets containing one and two, and two and three?",
  "Giao của hai tập {1, 2} và {2, 3} là gì?",
  "Only two belongs to both sets.",
  "Chỉ có số 2 thuộc cả hai tập."
 ],
 [
  "10-2",
  "Do we list repeated elements in a union?",
  "Khi lấy hợp, ta có liệt kê phần tử trùng lặp nhiều lần không?",
  "No, we list each element once.",
  "Không, ta chỉ viết mỗi phần tử một lần."
 ],
 [
  "10-3",
  "Does the point two, one satisfy x plus y less than four?",
  "Điểm (2, 1) có thỏa mãn x + y < 4 không?",
  "Yes. Three is less than four.",
  "Có. Vì 3 nhỏ hơn 4."
 ],
 [
  "10-3",
  "Why is the boundary dashed for x plus y less than four?",
  "Vì sao đường biên của x + y < 4 được vẽ nét đứt?",
  "Points on the line are excluded.",
  "Các điểm trên đường thẳng không thuộc miền nghiệm."
 ],
 [
  "10-4",
  "How do we graph a system of linear inequalities?",
  "Ta biểu diễn miền nghiệm của hệ bất phương trình bậc nhất hai ẩn thế nào?",
  "We find where all the solution regions overlap.",
  "Ta tìm phần giao của tất cả các miền nghiệm."
 ],
 [
  "10-4",
  "Can a point satisfy just one of two inequalities and solve the system?",
  "Một điểm chỉ thỏa mãn một trong hai bất phương trình thì có là nghiệm của hệ không?",
  "No, it must satisfy both.",
  "Không, điểm đó phải thỏa mãn cả hai."
 ],
 [
  "10-5",
  "What is the sine of thirty degrees?",
  "Sin của góc 30° bằng bao nhiêu?",
  "It is one half.",
  "Bằng một phần hai."
 ],
 [
  "10-5",
  "Why is the cosine of an obtuse angle negative?",
  "Vì sao cosin của góc tù âm?",
  "The corresponding point on the unit circle has a negative horizontal coordinate.",
  "Điểm tương ứng trên đường tròn đơn vị có hoành độ âm."
 ],
 [
  "10-6",
  "We know two sides and the included angle. Which rule finds the third side?",
  "Biết hai cạnh và góc xen giữa, ta dùng định lí nào để tìm cạnh còn lại?",
  "We can use the cosine rule.",
  "Ta có thể dùng định lí côsin."
 ],
 [
  "10-6",
  "When can we use the sine rule to find a side?",
  "Khi nào ta có thể dùng định lí sin để tìm một cạnh?",
  "We need its opposite angle and a known side with its opposite angle.",
  "Ta cần góc đối diện cạnh cần tìm và một cặp cạnh, góc đối diện đã biết."
 ],
 [
  "10-7",
  "When are two nonzero vectors equal?",
  "Khi nào hai vectơ khác vectơ không bằng nhau?",
  "They have the same direction and magnitude.",
  "Chúng cùng hướng và cùng độ dài."
 ],
 [
  "10-7",
  "Does moving a vector without rotating it change the vector?",
  "Tịnh tiến một vectơ có làm thay đổi vectơ đó không?",
  "No. Its length and direction stay the same.",
  "Không. Độ dài và hướng được giữ nguyên."
 ],
 [
  "10-8",
  "How do we add two vectors using the triangle rule?",
  "Ta cộng hai vectơ theo quy tắc ba điểm thế nào?",
  "Place the tail of the second at the head of the first and join the first tail to the last head.",
  "Đặt điểm đầu vectơ thứ hai tại điểm cuối vectơ thứ nhất rồi nối từ điểm đầu tiên đến điểm cuối cùng."
 ],
 [
  "10-8",
  "What happens when we add a vector to its opposite?",
  "Cộng một vectơ với vectơ đối của nó thì được gì?",
  "Their sum is the zero vector.",
  "Tổng của chúng là vectơ không."
 ],
 [
  "10-9",
  "What does multiplying a nonzero vector by negative two do?",
  "Nhân một vectơ khác vectơ không với −2 thì được gì?",
  "It doubles the length and reverses the direction.",
  "Độ dài tăng gấp đôi và hướng bị đảo ngược."
 ],
 [
  "10-9",
  "How can we shorten a vector by half without reversing it?",
  "Làm sao giảm một nửa độ dài vectơ mà không đổi hướng?",
  "Multiply it by one half.",
  "Nhân vectơ đó với một phần hai."
 ],
 [
  "10-10",
  "How do we find the components of a displacement vector?",
  "Ta tìm tọa độ vectơ dịch chuyển thế nào?",
  "Subtract the starting coordinates from the ending coordinates.",
  "Lấy tọa độ điểm cuối trừ tọa độ điểm đầu tương ứng."
 ],
 [
  "10-10",
  "How long is the vector with components three and four?",
  "Vectơ có tọa độ (3, 4) dài bao nhiêu?",
  "Its length is five by the Pythagorean theorem.",
  "Theo định lí Pythagore, độ dài của nó bằng 5."
 ],
 [
  "10-11",
  "What is the dot product of perpendicular vectors?",
  "Tích vô hướng của hai vectơ vuông góc bằng bao nhiêu?",
  "Their dot product is zero.",
  "Tích vô hướng của chúng bằng 0."
 ],
 [
  "10-11",
  "What does a negative dot product tell us about the angle between two vectors?",
  "Tích vô hướng âm cho biết gì về góc giữa hai vectơ?",
  "The angle is greater than ninety degrees.",
  "Góc đó lớn hơn 90°."
 ],
 [
  "10-12",
  "How do we find the absolute error of an approximation?",
  "Làm sao tìm sai số tuyệt đối của một số gần đúng?",
  "Take the absolute difference between the approximate and exact values.",
  "Lấy giá trị tuyệt đối của hiệu giữa số gần đúng và số đúng."
 ],
 [
  "10-12",
  "Can you round three point one four six to two decimal places?",
  "Em hãy làm tròn 3,146 đến hàng phần trăm.",
  "It rounds to three point one five.",
  "Kết quả là 3,15."
 ],
 [
  "10-13",
  "What is the median of two, five and nine?",
  "Trung vị của 2, 5 và 9 là bao nhiêu?",
  "Five is the middle value.",
  "Số 5 là giá trị ở giữa."
 ],
 [
  "10-13",
  "Why use the median for salaries?",
  "Vì sao dùng trung vị để mô tả mức lương?",
  "A few very high salaries can pull the mean up.",
  "Một vài mức lương rất cao có thể kéo số trung bình lên."
 ],
 [
  "10-14",
  "What is the range of four, seven and twelve?",
  "Khoảng biến thiên của 4, 7 và 12 là bao nhiêu?",
  "Twelve minus four gives eight.",
  "Lấy 12 trừ 4 được 8."
 ],
 [
  "10-14",
  "What does a small standard deviation suggest?",
  "Độ lệch chuẩn nhỏ cho biết điều gì?",
  "The values tend to be close to the mean.",
  "Các giá trị có xu hướng gần số trung bình."
 ],
 [
  "10-15",
  "Can a function assign two different outputs to one input?",
  "Một hàm số có thể cho hai đầu ra khác nhau với cùng một đầu vào không?",
  "No, each input in the domain has exactly one output.",
  "Không, mỗi đầu vào thuộc tập xác định chỉ có một đầu ra."
 ],
 [
  "10-15",
  "What is the real domain of the square root of x?",
  "Tập xác định trên ℝ của căn bậc hai của x là gì?",
  "All nonnegative real numbers.",
  "Tất cả các số thực không âm."
 ],
 [
  "10-16",
  "Which way does the parabola open if the leading coefficient is negative?",
  "Parabol có hệ số bậc hai âm thì mở về phía nào?",
  "It opens downwards.",
  "Nó mở xuống dưới."
 ],
 [
  "10-16",
  "Where is the vertex of y equals x squared plus three?",
  "Đỉnh của parabol y = x² + 3 ở đâu?",
  "The vertex is at zero, three.",
  "Đỉnh là điểm (0, 3)."
 ],
 [
  "10-17",
  "Where is x squared minus four negative?",
  "Khi nào x² − 4 âm?",
  "Between negative two and two, excluding both endpoints.",
  "Giữa −2 và 2, không kể hai đầu mút."
 ],
 [
  "10-17",
  "What sign does a quadratic with a positive leading coefficient and no real roots have?",
  "Tam thức bậc hai có hệ số đầu dương và không có nghiệm thực mang dấu gì?",
  "It is positive for every real input.",
  "Nó dương với mọi giá trị thực của biến."
 ],
 [
  "10-18",
  "Why check solutions after squaring both sides?",
  "Tại sao phải thử lại nghiệm sau khi bình phương hai vế?",
  "Squaring can introduce extra solutions.",
  "Bình phương có thể tạo ra nghiệm ngoại lai."
 ],
 [
  "10-18",
  "Can the square root of x equal negative three over the reals?",
  "Căn bậc hai số học của x có thể bằng −3 trong tập số thực không?",
  "No. The principal square root is nonnegative.",
  "Không. Căn bậc hai số học luôn không âm."
 ],
 [
  "10-19",
  "What is the slope of y equals three x minus two?",
  "Hệ số góc của y = 3x − 2 là bao nhiêu?",
  "The coefficient of x is three, so the slope is three.",
  "Hệ số của x là 3 nên hệ số góc bằng 3."
 ],
 [
  "10-19",
  "How do we write the vertical line through the point four, two?",
  "Viết phương trình đường thẳng đứng qua (4, 2) thế nào?",
  "Its equation is x equals four.",
  "Phương trình là x = 4."
 ],
 [
  "10-20",
  "How can we tell whether two distinct nonvertical lines are parallel?",
  "Làm sao biết hai đường thẳng phân biệt không thẳng đứng có song song không?",
  "We check whether their slopes are equal.",
  "Ta kiểm tra xem hai hệ số góc có bằng nhau không."
 ],
 [
  "10-20",
  "What is the distance from the point three, four to the horizontal axis?",
  "Khoảng cách từ điểm (3, 4) đến trục hoành bằng bao nhiêu?",
  "It is four units.",
  "Khoảng cách là 4 đơn vị."
 ],
 [
  "10-21",
  "What is the radius if x squared plus y squared equals twenty five?",
  "Đường tròn x² + y² = 25 có bán kính bao nhiêu?",
  "The radius is the square root of twenty five, which is five.",
  "Bán kính là căn bậc hai của 25, bằng 5."
 ],
 [
  "10-21",
  "How is a tangent related to the radius at the point of contact?",
  "Tiếp tuyến có quan hệ gì với bán kính tại tiếp điểm?",
  "They are perpendicular.",
  "Chúng vuông góc với nhau."
 ],
 [
  "10-22",
  "Which conic has a constant sum of distances to two fixed foci?",
  "Đường conic nào có tổng khoảng cách đến hai tiêu điểm cố định không đổi?",
  "That describes an ellipse.",
  "Đó là đường elip."
 ],
 [
  "10-22",
  "What defines a parabola in terms of distance?",
  "Parabol được định nghĩa theo khoảng cách thế nào?",
  "Each point is equally distant from the focus and the directrix.",
  "Mỗi điểm cách đều tiêu điểm và đường chuẩn."
 ],
 [
  "10-23",
  "How many outfits can we make with three shirts and two skirts?",
  "Ba áo và hai chân váy tạo được bao nhiêu bộ trang phục?",
  "Three times two gives six outfits.",
  "Ba nhân hai được sáu bộ."
 ],
 [
  "10-23",
  "When can we add the numbers of choices?",
  "Khi nào ta cộng số cách lựa chọn?",
  "When we choose from mutually exclusive alternatives.",
  "Khi ta chọn một trong các phương án không trùng nhau."
 ],
 [
  "10-24",
  "Does order matter when choosing a committee?",
  "Khi chọn một nhóm thành viên, thứ tự có quan trọng không?",
  "No, so we use combinations.",
  "Không, vì vậy ta dùng tổ hợp."
 ],
 [
  "10-24",
  "How many ways can four different books be arranged in a row?",
  "Có bao nhiêu cách xếp bốn cuốn sách khác nhau thành một hàng?",
  "Four factorial gives twenty four ways.",
  "Bốn giai thừa bằng 24 cách."
 ],
 [
  "10-25",
  "How many terms appear in the expansion of the fifth power of x plus one?",
  "Khai triển (x + 1)⁵ có bao nhiêu số hạng sau khi thu gọn?",
  "There are six terms.",
  "Có 6 số hạng."
 ],
 [
  "10-25",
  "What is the coefficient of x squared in the expansion of the fourth power of x plus one?",
  "Hệ số của x² trong khai triển (x + 1)⁴ là bao nhiêu?",
  "It is four choose two, which is six.",
  "Đó là tổ hợp chập 2 của 4, bằng 6."
 ],
 [
  "10-26",
  "What is the sample space for one coin toss?",
  "Không gian mẫu của một lần tung đồng xu là gì?",
  "It consists of heads and tails.",
  "Gồm hai kết quả sấp và ngửa."
 ],
 [
  "10-26",
  "How do we calculate probability when all outcomes are equally likely?",
  "Ta tính xác suất thế nào khi các kết quả đồng khả năng?",
  "Divide the number of favourable outcomes by the total number of outcomes.",
  "Chia số kết quả thuận lợi cho tổng số kết quả có thể xảy ra."
 ],
 [
  "10-27",
  "Two fair coins are tossed independently. What is the chance of two heads?",
  "Tung độc lập hai đồng xu cân đối. Xác suất cả hai đều ngửa là bao nhiêu?",
  "One of the four equally likely outcomes gives two heads.",
  "Có một trong bốn kết quả đồng khả năng cho hai mặt ngửa."
 ],
 [
  "10-27",
  "What is the chance of drawing a red ball from a bag with three red and two blue balls at random?",
  "Rút ngẫu nhiên một quả bóng từ túi có 3 bóng đỏ và 2 bóng xanh. Xác suất rút được bóng đỏ là bao nhiêu?",
  "Three of the five balls are red, so it is three fifths.",
  "Có 3 quả đỏ trong 5 quả nên xác suất bằng 3/5."
 ],
 [
  "11-1",
  "How many radians are in half a turn?",
  "Nửa vòng quay ứng với bao nhiêu radian?",
  "Half a turn is pi radians.",
  "Nửa vòng quay bằng π radian."
 ],
 [
  "11-1",
  "What does a negative angle mean on the unit circle?",
  "Góc lượng giác âm trên đường tròn lượng giác có ý nghĩa gì?",
  "We rotate clockwise from the starting ray.",
  "Ta quay theo chiều kim đồng hồ từ tia đầu."
 ],
 [
  "11-2",
  "What is sine squared plus cosine squared for the same angle?",
  "Tổng bình phương sin và bình phương cosin của cùng một góc bằng bao nhiêu?",
  "The sum is always one.",
  "Tổng luôn bằng 1."
 ],
 [
  "11-2",
  "How can we express the sine of twice an angle?",
  "Ta biểu diễn sin của góc nhân đôi thế nào?",
  "Multiply twice the sine of the angle by its cosine.",
  "Lấy hai lần sin của góc đó nhân với cosin của nó."
 ],
 [
  "11-3",
  "Is the sine function odd or even?",
  "Hàm số sin là hàm lẻ hay hàm chẵn?",
  "It is odd because reversing the angle reverses the sign of its sine.",
  "Đó là hàm lẻ vì đổi dấu góc thì giá trị sin đổi dấu."
 ],
 [
  "11-3",
  "What is the range of the cosine function?",
  "Tập giá trị của hàm số cosin là gì?",
  "It runs from negative one to one, including both endpoints.",
  "Từ −1 đến 1, kể cả hai đầu mút."
 ],
 [
  "11-4",
  "Can the sine of a real angle equal two?",
  "Sin của một góc thực có thể bằng 2 không?",
  "No. Its maximum value is one.",
  "Không. Giá trị lớn nhất của sin là 1."
 ],
 [
  "11-4",
  "Where does the sine function equal zero?",
  "Hàm số sin bằng 0 khi nào?",
  "At every integer multiple of pi.",
  "Tại mọi bội nguyên của π."
 ],
 [
  "11-5",
  "How do we find the fifth term from an explicit formula?",
  "Làm thế nào tìm số hạng thứ năm từ công thức số hạng tổng quát?",
  "We substitute five for the index.",
  "Ta thay chỉ số bằng 5."
 ],
 [
  "11-5",
  "Does a bounded sequence have to be increasing?",
  "Một dãy bị chặn có nhất thiết phải tăng không?",
  "No. It can alternate between zero and one.",
  "Không. Dãy có thể luân phiên giữa 0 và 1."
 ],
 [
  "11-6",
  "How do you find the common difference of an arithmetic sequence?",
  "Em tìm công sai của cấp số cộng thế nào?",
  "Subtract any term from the next term.",
  "Lấy số hạng sau trừ số hạng ngay trước nó."
 ],
 [
  "11-6",
  "An arithmetic sequence starts at three and increases by four. What is its tenth term?",
  "Cấp số cộng có số hạng đầu là 3 và công sai 4. Số hạng thứ mười bằng bao nhiêu?",
  "There are nine steps, so we get thirty nine.",
  "Có 9 bước tăng nên ta được 39."
 ],
 [
  "11-7",
  "What makes a sequence geometric?",
  "Điều gì làm nên một cấp số nhân?",
  "Each term after the first is the previous term times a fixed number.",
  "Mỗi số hạng sau số hạng đầu bằng số hạng trước nhân với một số không đổi."
 ],
 [
  "11-7",
  "A population doubles every hour. How many times larger is it after three hours?",
  "Một quần thể tăng gấp đôi mỗi giờ. Sau 3 giờ, số lượng gấp mấy lần ban đầu?",
  "Three doublings give eight times the original population.",
  "Sau ba lần nhân đôi, số lượng gấp 8 lần ban đầu."
 ],
 [
  "11-8",
  "Why group data into intervals?",
  "Vì sao ta ghép số liệu thành các khoảng?",
  "It makes a large data set easier to summarise.",
  "Cách này giúp tóm tắt một mẫu số liệu lớn dễ hơn."
 ],
 [
  "11-8",
  "What does the frequency of a class tell us?",
  "Tần số của một nhóm cho biết điều gì?",
  "It tells us how many observations fall in that interval.",
  "Nó cho biết có bao nhiêu giá trị quan sát thuộc khoảng đó."
 ],
 [
  "11-9",
  "What is the midpoint of the class from ten to twenty?",
  "Giá trị đại diện của nhóm từ 10 đến 20 bằng bao nhiêu?",
  "The average of the endpoints is fifteen.",
  "Trung bình cộng của hai đầu mút là 15."
 ],
 [
  "11-9",
  "How can we estimate the mean from grouped data?",
  "Ta ước lượng trung bình của mẫu số liệu ghép nhóm thế nào?",
  "Weight each midpoint by its frequency, add the products and divide by the total frequency.",
  "Nhân từng giá trị đại diện với tần số, cộng các tích rồi chia cho tổng tần số."
 ],
 [
  "11-10",
  "Do three points always determine a unique plane?",
  "Ba điểm có luôn xác định một mặt phẳng duy nhất không?",
  "Only if they are not collinear.",
  "Chỉ khi ba điểm không thẳng hàng."
 ],
 [
  "11-10",
  "How do two distinct planes intersect if they share a point?",
  "Hai mặt phẳng phân biệt có một điểm chung thì giao nhau thế nào?",
  "They intersect along a line.",
  "Chúng cắt nhau theo một đường thẳng."
 ],
 [
  "11-11",
  "Are two lines in space parallel if they never meet?",
  "Hai đường thẳng trong không gian không gặp nhau có chắc là song song không?",
  "Not necessarily. They could be skew.",
  "Chưa chắc. Chúng có thể chéo nhau."
 ],
 [
  "11-11",
  "How can we distinguish parallel lines from skew lines?",
  "Ta phân biệt hai đường thẳng song song với hai đường thẳng chéo nhau thế nào?",
  "Parallel lines are coplanar, but skew lines are not.",
  "Hai đường thẳng song song đồng phẳng, còn hai đường thẳng chéo nhau thì không."
 ],
 [
  "11-12",
  "How many points does a line parallel to a plane share with it?",
  "Đường thẳng song song với mặt phẳng có bao nhiêu điểm chung với mặt phẳng đó?",
  "They have no points in common.",
  "Chúng không có điểm chung."
 ],
 [
  "11-12",
  "A line outside a plane is parallel to a line in it. What follows?",
  "Một đường thẳng không nằm trong mặt phẳng và song song với một đường thẳng thuộc mặt phẳng đó. Ta suy ra gì?",
  "The first line is parallel to the plane.",
  "Đường thẳng thứ nhất song song với mặt phẳng."
 ],
 [
  "11-13",
  "Can two distinct parallel planes share a line?",
  "Hai mặt phẳng song song phân biệt có thể có chung một đường thẳng không?",
  "No. They do not intersect.",
  "Không. Chúng không giao nhau."
 ],
 [
  "11-13",
  "Which faces of a cube are parallel?",
  "Các mặt nào của hình lập phương song song với nhau?",
  "Each pair of opposite faces is parallel.",
  "Mỗi cặp mặt đối diện đều song song."
 ],
 [
  "11-14",
  "Does parallel projection always preserve length?",
  "Phép chiếu song song có luôn bảo toàn độ dài không?",
  "No. A segment can appear shorter in the projection.",
  "Không. Một đoạn thẳng có thể ngắn hơn trên hình chiếu."
 ],
 [
  "11-14",
  "When does a segment project to a single point?",
  "Khi nào một đoạn thẳng được chiếu thành một điểm?",
  "When it is parallel to the direction of projection.",
  "Khi nó song song với phương chiếu."
 ],
 [
  "11-15",
  "What happens to one over n as n increases without bound?",
  "Điều gì xảy ra với 1/n khi n tăng vô hạn?",
  "It approaches zero.",
  "Nó tiến tới 0."
 ],
 [
  "11-15",
  "Does the sequence alternating between one and negative one converge?",
  "Dãy luân phiên giữa 1 và −1 có hội tụ không?",
  "No. It does not approach a single value.",
  "Không. Nó không tiến tới một giá trị duy nhất."
 ],
 [
  "11-16",
  "When does a finite two-sided limit exist?",
  "Khi nào một giới hạn hữu hạn hai phía tồn tại?",
  "Both one-sided limits must exist and be equal.",
  "Hai giới hạn một phía phải hữu hạn và bằng nhau."
 ],
 [
  "11-16",
  "What does x squared approach as x approaches three?",
  "Khi x tiến tới 3 thì x² tiến tới bao nhiêu?",
  "It approaches nine by direct substitution.",
  "Thay trực tiếp, ta được giới hạn là 9."
 ],
 [
  "11-17",
  "How do we check continuity at a point?",
  "Ta kiểm tra tính liên tục tại một điểm thế nào?",
  "Check that the limit exists and equals the function value there.",
  "Kiểm tra giới hạn tồn tại và bằng giá trị hàm số tại đó."
 ],
 [
  "11-17",
  "Is every polynomial continuous on the real line?",
  "Mọi hàm đa thức có liên tục trên ℝ không?",
  "Yes, polynomials are continuous at every real number.",
  "Có, hàm đa thức liên tục tại mọi số thực."
 ],
 [
  "11-18",
  "What is nine to the power of one half?",
  "Chín mũ một phần hai bằng bao nhiêu?",
  "It is the positive square root of nine, which is three.",
  "Đó là căn bậc hai dương của 9, bằng 3."
 ],
 [
  "11-18",
  "What does a negative integer exponent do to a nonzero base?",
  "Số mũ nguyên âm có tác dụng gì với cơ số khác 0?",
  "We take the reciprocal of the corresponding positive power.",
  "Ta lấy nghịch đảo của lũy thừa với số mũ đối."
 ],
 [
  "11-19",
  "What is the logarithm of eight to base two?",
  "Lôgarit cơ số 2 của 8 bằng bao nhiêu?",
  "It is three because two cubed is eight.",
  "Bằng 3 vì 2 mũ 3 bằng 8."
 ],
 [
  "11-19",
  "Can we take the real logarithm of zero?",
  "Ta có thể lấy lôgarit thực của 0 không?",
  "No. The argument must be positive.",
  "Không. Số lấy lôgarit phải dương."
 ],
 [
  "11-20",
  "How are exponential and logarithmic functions with the same valid base related?",
  "Hàm mũ và hàm lôgarit cùng cơ số hợp lệ liên hệ thế nào?",
  "They are inverse functions.",
  "Chúng là hai hàm ngược của nhau."
 ],
 [
  "11-20",
  "When is an exponential function decreasing?",
  "Hàm số mũ nghịch biến khi nào?",
  "When its base is strictly between zero and one.",
  "Khi cơ số lớn hơn 0 và nhỏ hơn 1."
 ],
 [
  "11-21",
  "How do we solve two to the power of x equals sixteen?",
  "Ta giải phương trình 2 mũ x bằng 16 thế nào?",
  "Write sixteen as two to the fourth power, so x equals four.",
  "Viết 16 bằng 2 mũ 4, suy ra x = 4."
 ],
 [
  "11-21",
  "What happens to an inequality when we take logarithms to base one half on both positive sides?",
  "Khi lấy lôgarit cơ số 1/2 của hai vế dương, bất đẳng thức thay đổi thế nào?",
  "The inequality reverses because the logarithm is decreasing.",
  "Bất đẳng thức đổi chiều vì hàm lôgarit này nghịch biến."
 ],
 [
  "11-22",
  "How do we measure the angle between skew lines?",
  "Ta xác định góc giữa hai đường thẳng chéo nhau thế nào?",
  "Draw parallel copies through the same point and take the smaller angle.",
  "Qua cùng một điểm, vẽ hai đường lần lượt song song với chúng rồi lấy góc không vượt quá 90°."
 ],
 [
  "11-22",
  "Can two skew lines be perpendicular?",
  "Hai đường thẳng chéo nhau có thể vuông góc không?",
  "Yes, if the angle between their directions is ninety degrees.",
  "Có, nếu góc giữa hai phương của chúng là 90°."
 ],
 [
  "11-23",
  "How can we prove that a line is perpendicular to a plane?",
  "Làm sao chứng minh một đường thẳng vuông góc với một mặt phẳng?",
  "Show that it is perpendicular to two intersecting lines in the plane.",
  "Chứng minh nó vuông góc với hai đường thẳng cắt nhau trong mặt phẳng."
 ],
 [
  "11-23",
  "Which edges of a cube are perpendicular to its base?",
  "Những cạnh nào của hình lập phương vuông góc với mặt đáy?",
  "The four lateral edges are perpendicular to the base.",
  "Bốn cạnh bên vuông góc với mặt đáy."
 ],
 [
  "11-24",
  "How do we project a point onto a plane orthogonally?",
  "Chiếu vuông góc một điểm lên mặt phẳng thế nào?",
  "Draw the perpendicular through the point and mark its intersection with the plane.",
  "Kẻ đường vuông góc qua điểm đó và đánh dấu giao điểm với mặt phẳng."
 ],
 [
  "11-24",
  "How do we find the angle between an oblique line and a plane?",
  "Ta tìm góc giữa đường xiên và mặt phẳng thế nào?",
  "Use the angle between the line and its orthogonal projection.",
  "Dùng góc giữa đường thẳng và hình chiếu vuông góc của nó."
 ],
 [
  "11-25",
  "What angle do perpendicular planes form?",
  "Hai mặt phẳng vuông góc tạo thành góc bao nhiêu?",
  "They form a right angle.",
  "Chúng tạo thành góc vuông."
 ],
 [
  "11-25",
  "How do we measure a dihedral angle?",
  "Ta đo góc nhị diện thế nào?",
  "Cut both faces with a plane perpendicular to the common edge and measure the angle between the resulting rays.",
  "Cắt hai mặt bằng một mặt phẳng vuông góc với cạnh chung rồi đo góc giữa hai tia giao tuyến."
 ],
 [
  "11-26",
  "What is the shortest distance from a point to a plane?",
  "Khoảng cách ngắn nhất từ một điểm đến mặt phẳng bằng gì?",
  "It is the length of the perpendicular segment.",
  "Đó là độ dài đoạn vuông góc."
 ],
 [
  "11-26",
  "How do we measure the distance between two skew lines?",
  "Ta đo khoảng cách giữa hai đường thẳng chéo nhau thế nào?",
  "Find the length of their common perpendicular segment.",
  "Tìm độ dài đoạn vuông góc chung của chúng."
 ],
 [
  "11-27",
  "How do we find the volume of a prism?",
  "Ta tính thể tích hình lăng trụ thế nào?",
  "Multiply the base area by the perpendicular height.",
  "Nhân diện tích đáy với chiều cao."
 ],
 [
  "11-27",
  "How does a pyramid compare with a prism of equal base area and height?",
  "So sánh thể tích hình chóp với hình lăng trụ cùng diện tích đáy và chiều cao.",
  "The pyramid has one third of the volume of the prism.",
  "Thể tích hình chóp bằng một phần ba thể tích hình lăng trụ."
 ],
 [
  "11-28",
  "What does the intersection of two events mean?",
  "Giao của hai biến cố có nghĩa gì?",
  "Both events occur.",
  "Cả hai biến cố cùng xảy ra."
 ],
 [
  "11-28",
  "Does the union include outcomes where both events occur?",
  "Hợp của hai biến cố có bao gồm kết quả mà cả hai cùng xảy ra không?",
  "Yes. At least one event must occur.",
  "Có. Chỉ cần ít nhất một biến cố xảy ra."
 ],
 [
  "11-29",
  "Why do we subtract the probability of the intersection in the addition rule?",
  "Vì sao trong công thức cộng ta trừ xác suất của giao?",
  "Otherwise we count the overlap twice.",
  "Nếu không, phần chung sẽ bị tính hai lần."
 ],
 [
  "11-29",
  "How does the addition rule simplify for disjoint events?",
  "Công thức cộng rút gọn thế nào với hai biến cố xung khắc?",
  "We simply add their probabilities.",
  "Ta chỉ cần cộng hai xác suất."
 ],
 [
  "11-30",
  "How do we find the probability that two independent events both occur?",
  "Ta tính xác suất để hai biến cố độc lập cùng xảy ra thế nào?",
  "Multiply their probabilities.",
  "Nhân hai xác suất của chúng."
 ],
 [
  "11-30",
  "What is the chance of three heads in three independent tosses of a fair coin?",
  "Tung độc lập đồng xu cân đối ba lần, xác suất cả ba lần đều ngửa bằng bao nhiêu?",
  "One half cubed gives one eighth.",
  "Một phần hai mũ ba bằng một phần tám."
 ],
 [
  "11-31",
  "What does the derivative represent on a graph?",
  "Trên đồ thị, đạo hàm biểu thị điều gì?",
  "It gives the slope of the tangent at that point.",
  "Nó cho biết hệ số góc của tiếp tuyến tại điểm đó."
 ],
 [
  "11-31",
  "How do we obtain velocity from position?",
  "Từ vị trí, ta tìm vận tốc thế nào?",
  "Differentiate position with respect to time.",
  "Lấy đạo hàm của vị trí theo thời gian."
 ],
 [
  "11-31",
  "How is a derivative related to a difference quotient?",
  "Đạo hàm liên hệ với tỉ số giữa số gia hàm số và số gia đối số thế nào?",
  "It is the limit of that quotient as the input change approaches zero, if the limit exists.",
  "Đó là giới hạn của tỉ số ấy khi số gia đối số tiến tới 0, nếu giới hạn hữu hạn tồn tại."
 ],
 [
  "11-32",
  "What is the derivative of x cubed?",
  "Đạo hàm của x³ là gì?",
  "It is three x squared.",
  "Bằng 3x²."
 ],
 [
  "11-32",
  "Which rule applies to a composite function?",
  "Ta dùng quy tắc nào cho hàm hợp?",
  "We use the chain rule.",
  "Ta dùng quy tắc đạo hàm hàm hợp."
 ],
 [
  "11-32",
  "How do we differentiate a product of two functions?",
  "Ta lấy đạo hàm tích hai hàm số thế nào?",
  "Differentiate each factor in turn, keep the other unchanged, and add the two products.",
  "Lần lượt lấy đạo hàm từng thừa số, giữ nguyên thừa số kia rồi cộng hai tích."
 ],
 [
  "11-33",
  "What is the second derivative of x squared?",
  "Đạo hàm cấp hai của x² là gì?",
  "The first derivative is two x, so the second is two.",
  "Đạo hàm cấp một là 2x nên đạo hàm cấp hai bằng 2."
 ],
 [
  "11-33",
  "What does the second derivative of position tell us?",
  "Đạo hàm cấp hai của vị trí theo thời gian cho ta biết gì?",
  "It gives the acceleration.",
  "Nó cho biết gia tốc."
 ],
 [
  "11-33",
  "If velocity is constant, what is the acceleration?",
  "Nếu vận tốc không đổi thì gia tốc bằng bao nhiêu?",
  "It is zero because velocity does not change.",
  "Bằng 0 vì vận tốc không thay đổi."
 ],
 [
  "12-1",
  "What does a positive derivative throughout an interval tell us?",
  "Đạo hàm dương trên cả một khoảng cho ta biết gì?",
  "The function is strictly increasing there.",
  "Hàm số đồng biến trên khoảng đó."
 ],
 [
  "12-1",
  "The derivative changes from positive to negative at an interior point where the function is differentiable. What happens there?",
  "Đạo hàm đổi dấu từ dương sang âm tại một điểm trong khoảng mà hàm số có đạo hàm. Điều gì xảy ra tại đó?",
  "The function has a local maximum there.",
  "Hàm số đạt cực đại tại đó."
 ],
 [
  "12-1",
  "Does a zero derivative always mean a local extremum?",
  "Đạo hàm bằng 0 có luôn cho ta một điểm cực trị không?",
  "No. For example, x cubed keeps increasing through zero.",
  "Không. Chẳng hạn, hàm số y = x³ vẫn đồng biến khi đi qua 0."
 ],
 [
  "12-2",
  "Where should we look for the maximum of a smooth function on a closed interval?",
  "Ta tìm giá trị lớn nhất của hàm số trơn trên một đoạn ở những đâu?",
  "Compare the values at the endpoints and at interior stationary points.",
  "So sánh giá trị tại hai đầu mút và tại các điểm bên trong có đạo hàm bằng 0."
 ],
 [
  "12-2",
  "What is the minimum of x squared on the interval from negative two to three, including the endpoints?",
  "Giá trị nhỏ nhất của x² trên đoạn [−2, 3] bằng bao nhiêu?",
  "The minimum is zero, attained at zero.",
  "Giá trị nhỏ nhất bằng 0, đạt tại x = 0."
 ],
 [
  "12-2",
  "Can a function have a local maximum that is not its absolute maximum?",
  "Hàm số có thể có giá trị cực đại không phải giá trị lớn nhất không?",
  "Yes, the function may take a larger value elsewhere.",
  "Có, hàm số có thể nhận giá trị lớn hơn ở nơi khác."
 ],
 [
  "12-3",
  "Which vertical asymptote does one over x have?",
  "Đồ thị y = 1/x có tiệm cận đứng nào?",
  "The vertical axis is its vertical asymptote.",
  "Trục tung là tiệm cận đứng của đồ thị."
 ],
 [
  "12-3",
  "What is the horizontal asymptote if the function approaches four as x tends to positive infinity?",
  "Nếu hàm số tiến tới 4 khi x tiến tới dương vô cùng thì tiệm cận ngang là gì?",
  "The horizontal line y equals four.",
  "Đường thẳng y = 4."
 ],
 [
  "12-3",
  "How can we verify a proposed slant asymptote?",
  "Ta kiểm tra một đường thẳng có phải tiệm cận xiên thế nào?",
  "Check that the difference between the function and the line approaches zero at one end of the graph.",
  "Kiểm tra hiệu giữa hàm số và biểu thức của đường thẳng tiến tới 0 khi x tiến tới một trong hai vô cực."
 ],
 [
  "12-4",
  "What should we find before sketching a function graph?",
  "Trước khi vẽ đồ thị hàm số, ta nên tìm gì?",
  "First, determine the domain.",
  "Trước tiên, xác định tập xác định."
 ],
 [
  "12-4",
  "How do the signs of the derivative help us sketch the graph?",
  "Dấu của đạo hàm giúp ta vẽ đồ thị thế nào?",
  "They show where the graph rises or falls.",
  "Chúng cho biết đồ thị đi lên hoặc đi xuống trên những khoảng nào."
 ],
 [
  "12-4",
  "How do we find the points where a graph crosses or touches the horizontal axis?",
  "Làm sao tìm các điểm đồ thị cắt hoặc tiếp xúc với trục hoành?",
  "Set the function equal to zero and solve for x.",
  "Cho hàm số bằng 0 rồi giải phương trình theo x."
 ],
 [
  "12-5",
  "A rectangle has a perimeter of forty metres. How can we express its length using its width?",
  "Hình chữ nhật có chu vi 40 mét. Biểu diễn chiều dài theo chiều rộng thế nào?",
  "The length is twenty metres minus the width.",
  "Chiều dài bằng 20 mét trừ chiều rộng."
 ],
 [
  "12-5",
  "Which rectangle has the greatest area for a fixed perimeter?",
  "Với chu vi cố định, hình chữ nhật nào có diện tích lớn nhất?",
  "The square has the greatest area.",
  "Hình vuông có diện tích lớn nhất."
 ],
 [
  "12-5",
  "Why check the feasible interval in an optimisation problem?",
  "Tại sao phải kiểm tra miền giá trị khả thi trong bài toán tối ưu?",
  "A mathematical solution may violate a physical constraint.",
  "Một nghiệm toán học có thể vi phạm điều kiện thực tế."
 ],
 [
  "12-6",
  "Can we add two vectors in space if they start at different points?",
  "Ta có thể cộng hai vectơ trong không gian có điểm đầu khác nhau không?",
  "Yes. We can translate one to use the triangle rule.",
  "Có. Ta có thể tịnh tiến một vectơ để dùng quy tắc ba điểm."
 ],
 [
  "12-6",
  "How do we express a body diagonal vector of a box using edge vectors?",
  "Biểu diễn vectơ đường chéo hình hộp theo các vectơ cạnh thế nào?",
  "Add the three edge vectors starting at the same vertex as the diagonal.",
  "Cộng ba vectơ cạnh có cùng điểm đầu với vectơ đường chéo."
 ],
 [
  "12-6",
  "What is the sum of the directed side vectors around a closed triangle in space?",
  "Tổng ba vectơ cạnh đi theo một vòng khép kín của tam giác trong không gian là gì?",
  "The sum is zero because we return to the starting point.",
  "Tổng là vectơ không vì ta trở lại điểm xuất phát."
 ],
 [
  "12-7",
  "How many coordinates locate a point in three-dimensional space?",
  "Cần mấy tọa độ để xác định một điểm trong không gian ba chiều?",
  "We need three coordinates in a fixed coordinate system.",
  "Ta cần ba tọa độ trong một hệ tọa độ cố định."
 ],
 [
  "12-7",
  "Which points lie on the horizontal coordinate plane in the usual three-dimensional system?",
  "Trong hệ Oxyz với mặt phẳng ngang là Oxy, những điểm nào thuộc mặt phẳng này?",
  "Their third coordinate is zero.",
  "Các điểm có tọa độ thứ ba bằng 0."
 ],
 [
  "12-7",
  "How far is the point two, three, six from the origin?",
  "Điểm (2, 3, 6) cách gốc tọa độ bao xa?",
  "The square root of forty nine gives seven units.",
  "Căn bậc hai của 49 bằng 7 đơn vị."
 ],
 [
  "12-8",
  "How do we add vectors given by three components each?",
  "Ta cộng hai vectơ có ba tọa độ thế nào?",
  "Add the corresponding components.",
  "Cộng các tọa độ tương ứng."
 ],
 [
  "12-8",
  "How do we calculate a dot product in coordinates?",
  "Ta tính tích vô hướng theo tọa độ thế nào?",
  "Multiply matching components and add the three products.",
  "Nhân các tọa độ tương ứng rồi cộng ba tích."
 ],
 [
  "12-8",
  "How can we find the midpoint of a segment in space?",
  "Ta tìm trung điểm của đoạn thẳng trong không gian thế nào?",
  "Average each pair of corresponding endpoint coordinates.",
  "Lấy trung bình cộng từng cặp tọa độ tương ứng của hai đầu mút."
 ],
 [
  "12-9",
  "How do we estimate the range from a grouped frequency table?",
  "Ta tính khoảng biến thiên của mẫu số liệu ghép nhóm thế nào?",
  "Subtract the first class lower boundary from the last class upper boundary.",
  "Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu."
 ],
 [
  "12-9",
  "What is the interquartile range if the lower quartile is twelve and the upper quartile is twenty?",
  "Nếu tứ phân vị thứ nhất là 12 và tứ phân vị thứ ba là 20 thì khoảng tứ phân vị bằng bao nhiêu?",
  "Twenty minus twelve gives eight.",
  "Hai mươi trừ mười hai bằng tám."
 ],
 [
  "12-9",
  "Why might we prefer the interquartile range to the range?",
  "Khi nào ta ưu tiên khoảng tứ phân vị hơn khoảng biến thiên?",
  "It is less sensitive to extreme values.",
  "Vì nó ít chịu ảnh hưởng của các giá trị cực đoan hơn."
 ],
 [
  "12-10",
  "Why do we use class midpoints to estimate variance?",
  "Vì sao dùng giá trị đại diện của nhóm khi ước lượng phương sai?",
  "The exact observations within each class are unavailable.",
  "Ta không có từng số liệu chính xác trong mỗi nhóm."
 ],
 [
  "12-10",
  "How do we recover the standard deviation from a variance of sixteen?",
  "Nếu phương sai bằng 16 thì ta tìm độ lệch chuẩn thế nào?",
  "Take the positive square root to get four.",
  "Lấy căn bậc hai dương, ta được 4."
 ],
 [
  "12-10",
  "What happens to the standard deviation if every measurement is doubled?",
  "Độ lệch chuẩn thay đổi thế nào khi mọi số đo đều tăng gấp đôi?",
  "It doubles, while the variance becomes four times as large.",
  "Độ lệch chuẩn tăng gấp đôi, còn phương sai tăng gấp bốn."
 ],
 [
  "12-11",
  "Can you give an antiderivative of two x?",
  "Em hãy cho một nguyên hàm của 2x.",
  "One possible answer is x squared.",
  "Một đáp án là x²."
 ],
 [
  "12-11",
  "Why do we add a constant to an indefinite integral?",
  "Tại sao ta thêm hằng số vào kết quả lấy nguyên hàm?",
  "The derivative of any constant is zero.",
  "Đạo hàm của mọi hằng số đều bằng 0."
 ],
 [
  "12-11",
  "How can you check an antiderivative?",
  "Em có thể kiểm tra một nguyên hàm thế nào?",
  "Differentiate it and compare the result with the original function.",
  "Lấy đạo hàm rồi so sánh kết quả với hàm số ban đầu."
 ],
 [
  "12-12",
  "How do we evaluate a definite integral using an antiderivative?",
  "Ta tính tích phân xác định bằng nguyên hàm thế nào?",
  "Subtract its value at the lower limit from its value at the upper limit.",
  "Lấy giá trị nguyên hàm tại cận trên trừ giá trị tại cận dưới."
 ],
 [
  "12-12",
  "What happens when we reverse the limits of integration?",
  "Điều gì xảy ra khi ta đổi chỗ hai cận tích phân?",
  "The integral changes sign.",
  "Tích phân đổi dấu."
 ],
 [
  "12-12",
  "What is the integral of two x from zero to three?",
  "Tích phân của 2x từ 0 đến 3 bằng bao nhiêu?",
  "Three squared minus zero squared gives nine.",
  "Ba bình phương trừ không bình phương bằng chín."
 ],
 [
  "12-13",
  "How do we find the area between a curve and the horizontal axis over an interval?",
  "Ta tính diện tích giữa đồ thị và trục hoành trên một đoạn thế nào?",
  "Integrate the absolute value of the function over that interval.",
  "Lấy tích phân giá trị tuyệt đối của hàm số trên đoạn đó."
 ],
 [
  "12-13",
  "What if two curves switch positions inside the interval?",
  "Nếu hai đồ thị đổi vị trí trên dưới trong đoạn thì sao?",
  "Split the interval at the crossings and integrate the upper function minus the lower one on each part.",
  "Chia đoạn tại các điểm đổi vị trí và tích phân hiệu hàm trên trừ hàm dưới trên từng phần."
 ],
 [
  "12-13",
  "How do we find a volume from known cross sections?",
  "Ta tính thể tích khi biết các thiết diện thế nào?",
  "Integrate the cross-sectional area along the axis perpendicular to the slices.",
  "Lấy tích phân diện tích thiết diện theo trục vuông góc với các lát cắt."
 ],
 [
  "12-14",
  "What is a normal vector to a plane?",
  "Vectơ pháp tuyến của mặt phẳng là gì?",
  "It is a nonzero vector perpendicular to the plane.",
  "Đó là vectơ khác vectơ không và vuông góc với mặt phẳng."
 ],
 [
  "12-14",
  "What information determines a unique plane in point-normal form?",
  "Dạng phương trình qua điểm và có pháp tuyến cần dữ kiện gì để xác định duy nhất một mặt phẳng?",
  "We need a point on the plane and a normal vector.",
  "Ta cần một điểm thuộc mặt phẳng và một vectơ pháp tuyến."
 ],
 [
  "12-14",
  "How can we check whether a point lies on a plane?",
  "Làm sao kiểm tra một điểm có thuộc mặt phẳng không?",
  "Substitute its coordinates into the equation of the plane.",
  "Thay tọa độ của điểm vào phương trình mặt phẳng."
 ],
 [
  "12-15",
  "What do we need to write parametric equations of a line in space?",
  "Ta cần gì để viết phương trình tham số của đường thẳng trong không gian?",
  "A point on the line and a nonzero direction vector.",
  "Một điểm thuộc đường thẳng và một vectơ chỉ phương khác vectơ không."
 ],
 [
  "12-15",
  "How do two distinct points give us a direction vector?",
  "Hai điểm phân biệt cho ta vectơ chỉ phương thế nào?",
  "Use the vector from the first point to the second.",
  "Dùng vectơ đi từ điểm thứ nhất đến điểm thứ hai."
 ],
 [
  "12-15",
  "What does a zero first component of the direction vector imply?",
  "Tọa độ thứ nhất của vectơ chỉ phương bằng 0 cho biết điều gì?",
  "The first coordinate stays constant along the line.",
  "Tọa độ thứ nhất không đổi trên đường thẳng."
 ],
 [
  "12-16",
  "Which vectors help us calculate the angle between two planes?",
  "Ta dùng những vectơ nào để tính góc giữa hai mặt phẳng?",
  "We can use their normal vectors.",
  "Ta có thể dùng hai vectơ pháp tuyến."
 ],
 [
  "12-16",
  "Why take the absolute value of the dot product when finding the angle between two lines?",
  "Vì sao lấy giá trị tuyệt đối của tích vô hướng khi tìm góc giữa hai đường thẳng?",
  "The angle between lines cannot exceed ninety degrees.",
  "Vì góc giữa hai đường thẳng không vượt quá 90°."
 ],
 [
  "12-16",
  "A line makes an angle of thirty degrees with a normal to a plane. What angle does it make with the plane?",
  "Một đường thẳng tạo góc 30° với đường pháp tuyến. Góc giữa đường thẳng và mặt phẳng bằng bao nhiêu?",
  "The angles are complementary, so it is sixty degrees.",
  "Hai góc phụ nhau nên góc cần tìm bằng 60°."
 ],
 [
  "12-17",
  "What defines a sphere in space?",
  "Mặt cầu trong không gian được xác định thế nào?",
  "It is the set of points at a fixed positive distance from a centre.",
  "Đó là tập hợp các điểm cách tâm một khoảng dương không đổi."
 ],
 [
  "12-17",
  "A sphere has radius five. Where is a point three units from its centre?",
  "Mặt cầu có bán kính 5. Điểm cách tâm 3 đơn vị nằm ở đâu?",
  "It lies inside the sphere.",
  "Điểm đó nằm bên trong mặt cầu."
 ],
 [
  "12-17",
  "When is a plane tangent to a sphere?",
  "Khi nào một mặt phẳng tiếp xúc với mặt cầu?",
  "When its distance from the centre equals the radius.",
  "Khi khoảng cách từ tâm đến mặt phẳng bằng bán kính."
 ],
 [
  "12-18",
  "What changes when we know that an event has occurred?",
  "Khi biết một biến cố đã xảy ra, điều gì thay đổi?",
  "We restrict attention to outcomes in that event.",
  "Ta chỉ xét những kết quả thuộc biến cố đó."
 ],
 [
  "12-18",
  "A fair die shows an even number. What is the chance that it shows six?",
  "Biết một con xúc xắc cân đối ra số chẵn. Xác suất ra mặt 6 là bao nhiêu?",
  "One third, because the possible outcomes are two, four and six.",
  "Bằng 1/3 vì các kết quả có thể là 2, 4 và 6."
 ],
 [
  "12-18",
  "Can we use the usual conditional probability formula if the conditioning event has probability zero?",
  "Có thể dùng công thức xác suất có điều kiện thông thường khi biến cố điều kiện có xác suất bằng 0 không?",
  "No, the denominator would be zero.",
  "Không, vì mẫu số sẽ bằng 0."
 ],
 [
  "12-19",
  "How does a probability tree help us find a total probability?",
  "Sơ đồ cây giúp tính xác suất toàn phần thế nào?",
  "Multiply along each path and add the probabilities of the relevant paths.",
  "Nhân dọc theo từng đường đi rồi cộng xác suất các đường đi phù hợp."
 ],
 [
  "12-19",
  "Two equally likely factories have defect rates of two and four percent. What is the overall defect rate?",
  "Chọn một trong hai nhà máy với xác suất như nhau rồi chọn ngẫu nhiên một sản phẩm. Tỉ lệ lỗi lần lượt là 2% và 4%. Xác suất sản phẩm lỗi là bao nhiêu?",
  "The average of the two rates is three percent.",
  "Trung bình cộng hai tỉ lệ là 3%."
 ],
 [
  "12-19",
  "Each factory supplies half the items. Their defect rates are two and four percent. Given a defective item, how likely is it to come from the second factory?",
  "Mỗi nhà máy cung cấp một nửa số sản phẩm, tỉ lệ lỗi lần lượt là 2% và 4%. Biết sản phẩm chọn ngẫu nhiên bị lỗi, xác suất nó đến từ nhà máy thứ hai là bao nhiêu?",
  "By Bayes' theorem, we divide two percent by three percent and get two thirds.",
  "Theo định lí Bayes, ta lấy 2% chia cho 3% và được 2/3."
 ]
];
const titles=[["Mệnh đề","Tập hợp và các phép toán","Bất phương trình bậc nhất hai ẩn","Hệ bất phương trình bậc nhất hai ẩn","Giá trị lượng giác của góc từ 0° đến 180°","Định lí côsin và định lí sin","Khái niệm vectơ","Tổng và hiệu hai vectơ","Tích của vectơ với một số","Vectơ trong mặt phẳng tọa độ","Tích vô hướng","Số gần đúng và sai số","Xu thế trung tâm","Mức độ phân tán","Hàm số","Hàm số bậc hai","Dấu tam thức và bất phương trình bậc hai","Phương trình quy về bậc hai","Phương trình đường thẳng","Vị trí, góc và khoảng cách","Đường tròn","Ba đường conic","Quy tắc đếm","Hoán vị, chỉnh hợp và tổ hợp","Nhị thức Newton","Biến cố và xác suất cổ điển","Thực hành tính xác suất"],["Góc lượng giác","Công thức lượng giác","Hàm số lượng giác","Phương trình lượng giác cơ bản","Dãy số","Cấp số cộng","Cấp số nhân","Mẫu số liệu ghép nhóm","Xu thế trung tâm của số liệu ghép nhóm","Điểm, đường thẳng và mặt phẳng","Hai đường thẳng song song","Đường thẳng song song với mặt phẳng","Hai mặt phẳng song song","Phép chiếu song song","Giới hạn của dãy số","Giới hạn của hàm số","Hàm số liên tục","Lũy thừa với số mũ thực","Lôgarit","Hàm số mũ và lôgarit","Phương trình, bất phương trình mũ và lôgarit","Hai đường thẳng vuông góc","Đường thẳng vuông góc với mặt phẳng","Phép chiếu vuông góc và góc giữa đường và mặt","Hai mặt phẳng vuông góc và góc nhị diện","Khoảng cách trong không gian","Thể tích","Biến cố hợp, giao và độc lập","Công thức cộng xác suất","Công thức nhân xác suất","Định nghĩa và ý nghĩa của đạo hàm","Quy tắc tính đạo hàm","Đạo hàm cấp hai"],["Tính đơn điệu và cực trị","Giá trị lớn nhất và nhỏ nhất","Đường tiệm cận","Khảo sát và vẽ đồ thị","Ứng dụng đạo hàm","Vectơ trong không gian","Hệ tọa độ trong không gian","Biểu thức tọa độ của các phép toán vectơ","Khoảng biến thiên và khoảng tứ phân vị","Phương sai và độ lệch chuẩn","Nguyên hàm","Tích phân","Ứng dụng hình học của tích phân","Phương trình mặt phẳng","Phương trình đường thẳng","Góc trong không gian","Phương trình mặt cầu","Xác suất có điều kiện","Xác suất toàn phần và định lí Bayes"]];
const $=id=>document.getElementById('talk-'+id);
const {chapters,chapterByLesson,lessons}=window.MATH_CURRICULUM;
const basics=[...new Set(rows.slice(0,20).map(r=>r[0]))];
const grades=['10','11','12',''];
const heading=key=>{
 if(basics.includes(key))return key;
 const [g,l]=key.split('-');
 return 'Bài '+l+' · '+titles[g-10][l-1];
};
const normal=t=>t.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').replace(/[^a-z0-9]+/g,' ').trim();
const searchText=rows.map(row=>normal([...row,heading(row[0])].join(' ')));
let grade='10',pool=[],cursor=0;
function inGrade(key){return grade?key.startsWith(grade+'-'):basics.includes(key)}
function setGrade(g){
 grade=g;
 [...$('topics').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(grades[i]===grade)));
 $('chapter-box').hidden=!grade;
 $('chapter').replaceChildren(new Option('Tất cả chương',''));
 for(const ch of chapters.filter(c=>String(c.grade)===grade))$('chapter').add(new Option(ch.label,ch.key));
 $('lesson-label').textContent=grade?'Bài học':'Chủ đề';
 $('query').value='';
 setLessons();
}
function setLessons(){
 const keys=grade?lessons.map(l=>l.grade+'-'+l.lesson).filter(k=>inGrade(k)&&(!$('chapter').value||chapterByLesson.get(k)===$('chapter').value)):basics;
 $('lesson').replaceChildren(new Option(grade?'Tất cả bài học':'Tất cả chủ đề',''));
 for(const k of keys)$('lesson').add(new Option(heading(k),k));
 filter();
}
function filter(){
 const terms=normal($('query').value).split(' ');
 pool=rows.map((_,i)=>i).filter(i=>{
  const key=rows[i][0];
  return inGrade(key)&&(!$('chapter').value||chapterByLesson.get(key)===$('chapter').value)&&(!$('lesson').value||key===$('lesson').value)&&terms.every(t=>searchText[i].includes(t));
 });
 cursor=0;show();
}
const player=mathSound.player();
let index=0,active=null,paused=null;
window.addEventListener('practice-open',stop);
function stop(){
 player.pause();
 if(active){active.textContent='▶ Nghe';active.setAttribute('aria-pressed','false')}
 active=paused=null;
}
function play(n,b){
 if(active===b){stop();paused=b;return}
 const resume=paused===b;
 stop();$('error').textContent='';
 if(!resume)player.src='talk-audio/'+$('voice').value+'/'+n+'.mp3?v=12';
 player.playbackRate=+$('speed').value;
 active=b;b.textContent='❚❚ Tạm dừng';b.setAttribute('aria-pressed','true');
 player.play(b).catch(e=>{if(active===b&&e.name!=='AbortError'){stop();$('error').textContent='Chưa phát được âm thanh. Em thử lại nhé.'}});
}
player.onended=stop;
function el(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
function warm(){
 if(location.hash==='#classroom')mathSound.warm(pool.slice(cursor,cursor+2).flatMap(i=>[2*i,2*i+1]).map(n=>'talk-audio/'+$('voice').value+'/'+n+'.mp3?v=12'));
}
function show(){
 stop();$('error').textContent='';
 $('empty').hidden=!!pool.length;$('panel').hidden=!pool.length;
 if(!pool.length)return;
 index=pool[cursor];warm();
 const row=rows[index],group=basics.indexOf(row[0]);
 $('step').textContent=(grade?'Lớp '+grade+' · ':'')+heading(row[0])+'　·　Hội thoại '+(cursor+1)+' / '+pool.length;
 if(group>=0){
 const examples=['Find the area of a triangle with a base of 6 units and a height of 4 units.','Solve the equation 2x + 3 = 11.','A distance–time graph shows time (s) along the horizontal axis and distance (m) along the vertical axis.','Roll a fair six-sided die numbered 1 to 6.'];
 const hints=['Tính diện tích tam giác có đáy dài 6 đơn vị và chiều cao 4 đơn vị.','Giải phương trình 2x + 3 = 11.','Đồ thị quãng đường theo thời gian có trục ngang chỉ thời gian (s), trục đứng chỉ quãng đường (m).','Gieo một con xúc xắc cân đối có sáu mặt đánh số từ 1 đến 6.'];
 const prompt=el('div',examples[group]);prompt.lang='en';
 $('step').append(prompt,el('span',hints[group]));
 }
 $('turns').replaceChildren();
 function add(k){
  const box=el('div',''),head=el('div',''),b=el('button','▶ Nghe');
  b.onclick=()=>play(index*2+k,b);
  head.append(el('strong',k?'Học sinh':'Giáo viên'),b);
  const phrase=el('p',row[1+k*2]);phrase.lang='en';
  head.append(speaking.button(phrase.textContent,v=>'talk-audio/'+v+'/'+(index*2+k)+'.mp3?v=12',()=>$('voice').value));
  box.append(head,phrase,el('p',row[2+k*2]));
  $('turns').append(box);
 }
 add(0);
 if($('practice').checked){
  const reveal=el('button','Xem câu trả lời mẫu');
  reveal.onclick=()=>{reveal.remove();add(1);$('turns').lastChild.querySelector('button').focus()};
  $('turns').append(reveal);
 }else add(1);

 $('prev').disabled=cursor===0;
 $('next').textContent=cursor===pool.length-1?'Học lại từ đầu':'Câu sau →';
}
grades.forEach(g=>{
 const b=el('button',g?'Lớp '+g:'Ôn nền tảng');
 b.append(el('small',String(rows.filter(r=>g?r[0].startsWith(g+'-'):basics.includes(r[0])).length)));
 b.onclick=()=>setGrade(g);$('topics').append(b);
});
$('chapter').onchange=setLessons;
$('lesson').onchange=filter;
$('query').oninput=filter;
$('clear').onclick=()=>{$('query').value='';filter();$('query').focus()};
function move(n){
 cursor=n;show();
 if($('panel').getBoundingClientRect().top<0)$('panel').scrollIntoView({block:'start'});
}
$('prev').onclick=()=>move(Math.max(0,cursor-1));
$('next').onclick=()=>move((cursor+1)%pool.length);
$('practice').onchange=show;
$('voice').onchange=()=>{stop();warm()};
$('speed').onchange=()=>player.playbackRate=+$('speed').value;
window.addEventListener('hashchange',()=>{stop();warm();if(location.hash==='#classroom')window.scrollTo(0,0)});
setGrade('10');
})();
