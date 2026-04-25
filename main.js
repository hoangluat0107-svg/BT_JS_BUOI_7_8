var arr = [];

// hiển thị mảng
function hienThi() {
    document.getElementById("hienThiMang").innerHTML =
        "Mảng: " + arr.join(", ");
}

// thêm số
function themSo() {
    var so = Number(document.getElementById("txtSo").value);
    arr.push(so);
    hienThi();
}

// toggle accordion
function toggle(element) {
    var content = element.nextElementSibling;

    if (content.style.display === "block") {
        content.style.display = "none";
    } else {
        content.style.display = "block";
    }
}

// lấy output đúng tab
function getOutput(btn) {
    return btn.parentElement.querySelector(".output");
}

// 1
function tongSoDuong(btn) {
    var tong = 0;
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > 0) tong += arr[i];
    }
    getOutput(btn).innerHTML = "👉 Tổng: " + tong;
}

// 2
function demSoDuong(btn) {
    var dem = 0;
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > 0) dem++;
    }
    getOutput(btn).innerHTML = "👉 Có " + dem + " số dương";
}

// 3
function timMin(btn) {
    if (arr.length == 0) {
        getOutput(btn).innerHTML = "❌ Mảng rỗng";
        return;
    }

    var min = arr[0];
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    getOutput(btn).innerHTML = "👉 Min: " + min;
}

// 4
function timDuongMin(btn) {
    var min = -1;

    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            if (min == -1 || arr[i] < min) {
                min = arr[i];
            }
        }
    }

    getOutput(btn).innerHTML = "👉 KQ: " + min;
}

// 5
function timChanCuoi(btn) {
    var result = -1;

    for (var i = arr.length - 1; i >= 0; i--) {
        if (arr[i] % 2 == 0) {
            result = arr[i];
            break;
        }
    }

    getOutput(btn).innerHTML = "👉 KQ: " + result;
}

// 6
function doiCho(btn) {
    var i1 = Number(document.getElementById("viTri1").value);
    var i2 = Number(document.getElementById("viTri2").value);

    if (i1 < 0 || i2 < 0 || i1 >= arr.length || i2 >= arr.length) {
        getOutput(btn).innerHTML = "❌ Vị trí không hợp lệ";
        return;
    }

    var temp = arr[i1];
    arr[i1] = arr[i2];
    arr[i2] = temp;

    hienThi();

    getOutput(btn).innerHTML =
        "👉 Mảng sau khi đổi: " + arr.join(", ");
}

// 7
function sapXep(btn) {
    for (var i = 0; i < arr.length - 1; i++) {
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                var temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }

    hienThi();

    getOutput(btn).innerHTML =
        "👉 Mảng sau khi sắp xếp: " + arr.join(", ");
}

// kiểm tra SNT
function laSNT(n) {
    if (n < 2) return false;

    for (var i = 2; i <= Math.sqrt(n); i++) {
        if (n % i == 0) return false;
    }
    return true;
}

// 8
function timSNT(btn) {
    var result = -1;

    for (var i = 0; i < arr.length; i++) {
        if (laSNT(arr[i])) {
            result = arr[i];
            break;
        }
    }

    getOutput(btn).innerHTML = "👉 KQ: " + result;
}

// 9
function demSoNguyen(btn) {
    var arr2 = [1.2, 2, 3.5, 4, 5.7];
    var dem = 0;

    for (var i = 0; i < arr2.length; i++) {
        if (Number.isInteger(arr2[i])) dem++;
    }

    getOutput(btn).innerHTML = "👉 Có " + dem + " số nguyên";
}

// 10
function soSanh(btn) {
    var duong = 0;
    var am = 0;

    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > 0) duong++;
        else if (arr[i] < 0) am++;
    }

    var kq = "Bằng nhau";

    if (duong > am) kq = "Dương nhiều hơn";
    else if (am > duong) kq = "Âm nhiều hơn";

    getOutput(btn).innerHTML = "👉 " + kq;
}