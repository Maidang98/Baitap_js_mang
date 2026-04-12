let arr = [];

// hiển thị mảng
function hienThi() {
  document.getElementById("mang").innerHTML = arr.join(", ");
}

function themSo() {
  let input = document.getElementById("soNhap");

  if (input.value === "") {
    alert("Nhập số đi!");
    return;
  }

  arr.push(Number(input.value));
  hienThi();

  input.value = "";
  input.focus();
}

document.getElementById("soNhap").addEventListener("keydown", function(e){
  if(e.key === "Enter") themSo();
});

// hiển thị kết quả
function ketQua(text) {
  document.getElementById("ketQua").innerHTML =
    `<i class="fa-solid fa-circle-check me-1 text-success"></i> ${text}`;
}

// 1. Tổng các số dương trong mảng
function tongDuong() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    let sum = arr.filter(x => x > 0).reduce((a, b) => a + b, 0);
    ketQua("Tổng số dương: " + sum);
  }

// 2. Đếm có bao nhiêu số dương trong mảng
function demDuong() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    ketQua("Số dương: " + arr.filter(x => x > 0).length);
  }

// 3. Tìm số nhỏ nhất trong mảng
function timMin() {
  if(arr.length===0) return ketQua("Mảng rỗng");
  ketQua("Min: " + Math.min(...arr));
}

// 4. Tìm số dương nhỏ nhất trong mảng
function timDuongMin() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    let a = arr.filter(x => x > 0);
    ketQua(a.length ? "Số dương nhỏ nhất: " + Math.min(...a) : -1);
  }

// 5. Tìm số chẵn cuối cùng trong mảng. Nếu mảng không có giá trị chẵn thì trả về -1
function soChanCuoi() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    for (let i = arr.length - 1; i >= 0; i--) {
      if (arr[i] % 2 === 0) return ketQua("Số chẵn cuối: " + arr[i]);
    }
  
    ketQua(-1);
  }

// 6. Đổi chỗ 2 giá trị trong mảng theo vị trí (Cho nhập vào 2 vị trí muốn đổi chỗ giá trị).
function doiCho() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    let i = +prompt("Vị trí 1") - 1;
    let j = +prompt("Vị trí 2") - 1;
  
    if (i < 0 || j < 0 || i >= arr.length || j >= arr.length) {
      alert("Sai vị trí!");
      return;
    }
  
    [arr[i], arr[j]] = [arr[j], arr[i]];
    hienThi();
  
    ketQua(`Đã đổi vị trí ${i+1} và ${j+1}: ${arr.join(", ")}`);
  }

// 7. Sắp xếp mảng theo thứ tự tăng dần.
function sapXep() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    arr.sort((a, b) => a - b);
    hienThi();
  
    ketQua("Mảng sau khi sắp xếp: " + arr.join(", "));
  }

// 8. Tìm số nguyên tố đầu tiên trong mảng. Nếu mảng không có số nguyên tố thì trả về – 1.
function isPrime(n){
  if(n<2) return false;
  for(let i=2;i<=Math.sqrt(n);i++)
    if(n%i===0) return false;
  return true;
}

function soNguyenTo() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    let x = arr.find(isPrime);
  
    ketQua(x !== undefined ? "Số nguyên tố đầu tiên: " + x : -1);
  }
  
// 9. Nhập thêm 1 mảng số thực, tìm xem trong mảng có bao nhiêu số nguyên?
function demSoNguyen(){
    let input = prompt("Nhập mảng số thực, cách nhau dấu phẩy");
    let arr2 = input.split(",").map(Number);
  
    let count = arr2.filter(Number.isInteger).length;
  
    ketQua(`Có ${count} số nguyên trong mảng mới`);
  }

// 10. So sánh số lượng số dương và số lượng số âm xem số nào nhiều hơn.
function soSanh() {
    if (arr.length === 0) {
      return ketQua("Mảng rỗng");
    }
  
    let d = arr.filter(x => x > 0).length;
    let a = arr.filter(x => x < 0).length;
  
    ketQua(d > a ? "Dương nhiều hơn" : a > d ? "Âm nhiều hơn" : "Bằng nhau");
  }