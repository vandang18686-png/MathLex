(() => {
  const lessonKey = ({ grade, lesson }) => `${grade}-${lesson}`;
  const lessons = [...new Map(window.MATH_TERMS.map(entry => [lessonKey(entry), entry])).values()];
  const chapterRanges = {
    10: [
      [2, 'Mệnh đề và tập hợp'],
      [4, 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn'],
      [6, 'Hệ thức lượng trong tam giác'],
      [11, 'Vectơ'],
      [14, 'Các số đặc trưng của mẫu số liệu không ghép nhóm'],
      [18, 'Hàm số, đồ thị và ứng dụng'],
      [22, 'Phương pháp tọa độ trong mặt phẳng'],
      [25, 'Đại số tổ hợp'],
      [27, 'Tính xác suất theo định nghĩa cổ điển'],
    ],
    11: [
      [4, 'Hàm số lượng giác và phương trình lượng giác'],
      [7, 'Dãy số. Cấp số cộng và cấp số nhân'],
      [9, 'Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm'],
      [14, 'Quan hệ song song trong không gian'],
      [17, 'Giới hạn. Hàm số liên tục'],
      [21, 'Hàm số mũ và hàm số lôgarit'],
      [27, 'Quan hệ vuông góc trong không gian'],
      [30, 'Các quy tắc tính xác suất'],
      [33, 'Đạo hàm'],
    ],
    12: [
      [5, 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số'],
      [8, 'Vectơ và hệ tọa độ trong không gian'],
      [10, 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm'],
      [13, 'Nguyên hàm và tích phân'],
      [17, 'Phương pháp tọa độ trong không gian'],
      [19, 'Xác suất có điều kiện'],
    ],
  };
  const chapterNumbers = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
  const chapters = Object.entries(chapterRanges).flatMap(([grade, ranges]) =>
    ranges.map(([, name], i) => ({ grade, key: `${grade}-${i}`, label: `Chương ${chapterNumbers[i]} · ${name}` })));
  const chapterByLesson = new Map(lessons.map((entry) => {
    const index = chapterRanges[entry.grade]?.findIndex(([last]) => entry.lesson <= last);
    return [lessonKey(entry), `${entry.grade}-${index}`];
  }));
  window.MATH_CURRICULUM = { chapters, chapterByLesson, lessons };
})();
