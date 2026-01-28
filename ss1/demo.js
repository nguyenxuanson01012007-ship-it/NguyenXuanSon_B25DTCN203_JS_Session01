// cách khai báo biến var(trước năm 2015 đến nay),let,const (từ 2015 đến nay)
// Các kiêur đặt tên biến camel case (useName),snackcase (user_name),pascal case (UserName)
// 1.Từ khóa Var
var userName = "Nguyễn Van A";
console.log("Giá trị cẩu userName :", userName);

// 1.1. Tiêu chí khai báo lại (có)
var userName = "Lê văn B";
console.log("Giá trị khai báo của userName sau khi báo lại là: ",userName);

// 1.2. Tiêu chsi gán lại giá trị 
userName ="NGuyễn văn C";
console.log("Giá trị khai báo của userName sau khi báo lại là: ",userName);

// 1.3. PHạm vi của biến (global - Toàn cục)

// 1.4. Cơ chế Hoisting - có thể sử dụng biến trước khi khsi báo
age =10;
console.log("age",age); // sử dụng

var age =20;

// 2.Từ khóa let
let address = "Thiệu Hóa, Thanh Hóa";
console.log("Giá trị của biến address : ",address);

// 2.1 KHai báo biến lại ( không )
// let address = "nctc";

// 2.2 Gán lại giá trị (có)
address = "Thanh Hóa";
console.log("Giá trị của biến address : ",address);

// 2.3 PHạm vi của biến Block

//  2.4 Cở chế hositing (có-tuy nhiên biến được dùng trong TDZ)
// console.log("email", email);
// let email = "nva@gamil.com"
 
// 3. Từ khóa const
const gender ="nam"

// 3.1 KHai báo biến lại ( không )

// 3.2 Gán lại giá trị (không)

// 3.3 Phạm vi của biến (block)

// 3.4 Cơ chế hoisting (có-Tương tự như let)

// Các kiểu dữ kiệu cơ bản trong javascrip 
// number, string , boolean , null ,undefined ,NaN (Not a Number)

let firstNumber = 110;
let secondNUmber = 30;

console.log(firstNumber + " + " + secondNUmber + " = ",firstNumber + secondNUmber);
console.log(firstNumber + " - " + secondNUmber + " = ",firstNumber - secondNUmber);
console.log(firstNumber + " * " + secondNUmber + " = ",firstNumber * secondNUmber);
console.log(firstNumber + " / " + secondNUmber + " = ",firstNumber / secondNUmber);
console.log(firstNumber + " % " + secondNUmber + " = ",firstNumber % secondNUmber);

//  2. KIểu dữ liệu chuỗi
let possitiontName = " Giám đốc ";
let departmentNmae = "Phòng marketing";

// Output: Vị trí :Giám đốc - Phòng ban : PHòng maketing
console.log("Vị trí: "+possitiontName +" - "+ "Phòng ban: " +departmentNmae);

// Lấy đọ dài của mottj chuỗi
console.log("Chiều dài của Phòng maketing: "+ departmentNmae.length);

// Template string : Ký TỰ ``
console.log(`vị trí: ${possitiontName.trim()} - phòng ban: ${departmentNmae.toUpperCase()}`);

// 3 Kiểu dữ liệu Boolenal (true/false)

// 4. KIểu dữ liệu null ( được sửa dụng khi 1 biến được khai báo nhưng chauw xác định giá trị của nó là gì , nên được gọi là null)

// 5.KIểu dữ liệu undefind (Được sử dụng khi biến được khai báo nhưng chưa dược gán giá trị)
let email;
console.log("Email",email);

// 6 Kiểu dữ liệu NaN
console.log("Result: ",10 / "abc");

// NHập dữ liệu (Lấy dữ liệu về người dùng)
// let phoneNumber = prompt("Vui lòng nhập số điện thoại: ");

// console.log("phonNumber: ",typeof phoneNumber);

// Xuất dữ liệu dưới dạng hộp thoại
// alert("Xin chào các bạn")

// Lấy xác nhận từ người dùng 
let isConfirm = confirm ("Bạn có chắc chắn muốn đăng xuất không");
console.log("isconfim",isConfirm);

// chuyển đổi dữu liệu tường minh 
let thirNumber = 20;
console.log("KIểu dữ liệu: ", String (thirNumber));
console.log("KIểu dữ liệu: ", thirNumber.toString());

// Chuyển đổi từ chuỗi sang số 
let numberString ="1234"
// console.log("Kết quae sau khi chuyển đổi: ",Number(numberString));
// console.log("Kết quae sau khi chuyển đổi: ",parseInt(numberString));
console.log("Kết quae sau khi chuyển đổi: ",+numberString);


// chuyển đổi từ một gái trị cụ thể thành kiểu boolean
console.log("Kết quả khi chuyển dổi: ",Boolean(1)); // true
console.log("Kết quả khi chuyển dổi: ",Boolean(0)); // false
console.log("Kết quả khi chuyển dổi: ",Boolean(""));// false
console.log("Kết quả khi chuyển dổi: ",Boolean(null));// false
console.log("Kết quả khi chuyển dổi: ",Boolean(undefined));// false
console.log("Kết quả khi chuyển dổi: ",Boolean(NaN));// false
console.log("Kết quả khi chuyển dổi: ",Boolean(false));// false


// Đối tượng Math
console.log("PI",Math.PI);
console.log("Số random",Math.random());
console.log("Làm tròn số lên : ",Math.ceil(2.1));
console.log("Làm tròn số dưới : ",Math.floor(2.1));
console.log("Làm tròn số khi thập phân >= 5: ",Math.round(2.5));


