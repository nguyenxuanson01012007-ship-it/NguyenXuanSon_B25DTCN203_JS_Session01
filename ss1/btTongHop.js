// Khai báo các biến
let booName = "Lập trình FE với JavaScript";
let authorName = "Nguyễn Xuân Sơn";
let publish = 2020;
let price = 1000;
let quantily =100;

// Xây dựng các chức năng theo yêu cầu


// Bài 1.Chuẩn hóa dữ liệu:
// - Tên sách: Loại bỏ khoảng trắng thừa ở 2 đầu (trim) và chuyển tất cả thành chữ in hoa.
console.log("Tên sách: ",booName.trim().toUpperCase());

// - Tên tác giả: Chuyển thành chữ in hoa.
console.log("Tên Tác giải sau khi chuẩn hóa là: ",authorName.toUpperCase());


// Bài 2. Tạo mã định danh (Book ID):
// - Mã sách được tạo tự động theo công thức: 3 ký tự đầu của Tên tác giả + Năm xuất bản + một số ngẫu nhiên từ 1 đến 1000.
// - Ví dụ: Tác giả "NGUYEN VAN A", năm "2020", số ngẫu nhiên "123" -> Mã sách: "NGU2020-123"
console.log("3 kí tự đầu của tác giả: ",authorName.slice(0,3));
console.log("Năm xuất bản: ",publish);
console.log("Số ngẫu nhiên: ",Math.ceil(Math.random() * 1000));

let bookID = `${authorName.slice(0,3)}${publish}${Math.ceil(Math.random() * 1000)}`
console.log("Mã sách ngẫu nhiên là: ",bookID);

// Bài 3 Tính toán số liệu:
// - Tuổi của sách: Tính xem sách đã xuất bản được bao nhiêu năm (Lấy năm hiện tại là 2026 trừ đi Năm xuất bản).
// Lấy ra năm hiện tại
let year = new Date().getFullYear();
let month = new Date().getMonth() + 1;
let day = new Date().getDay();

console.log("year",year);


// Lấy tuổi của sách
let booAge = year - publish;
console.log("Tuổi của sách là: ",booAge);

// - Tổng giá trị nhập kho: Giá tiền x Số lượng.
let totalPrice =price * quantily;
console.log("Tổng gái trị nhập kho: ",totalPrice);

// In ra phiếu nhập kho 
console.log(`
--- PHIẾU NHẬP KHO ---
Mã sách: ${bookID}
Tên sách: ${booName.trim().toUpperCase()}
Tác giả: ${authorName.toUpperCase()}
Năm xuất bản: ${publish}
Tuổi sách: ${booAge} năm
Tổng giá trị: ${totalPrice} VNĐ
`
);
