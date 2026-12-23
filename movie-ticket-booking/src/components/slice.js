import { createSlice } from "@reduxjs/toolkit";
import danhSachGhe from "./danhSachGhe.json";

// Tạo các ghế giả lập đã được đặt ngẫu nhiên
const createInitialSeats = () => {
  return danhSachGhe.map((row) => ({
    ...row,
    danhSachGhe: row.danhSachGhe.map((seat) => {
      // Giữ nguyên trạng thái ghế đã đặt trong JSON
      const daDat = seat.daDat === true;

      // Tạo thêm ghế giả lập đã đặt
      const randomReserved = row.hang !== "" && !daDat && Math.random() < 0.15;

      return {
        ...seat,
        daDat: daDat || randomReserved,
        vuaDat: false,
      };
    }),
  }));
};

const initialState = {
  danhSachGhe: createInitialSeats(),

  thongTinNguoiDat: "",

  soLuongGhe: 0,

  danhSachGheDangChon: [],

  danhSachVeDaDat: [],

  isSelecting: false,
};

const bookingSlice = createSlice({
  name: "booking",

  initialState,

  reducers: {
    setThongTinNguoiDat: (state, action) => {
      state.thongTinNguoiDat = action.payload;
    },

    setSoLuongGhe: (state, action) => {
      state.soLuongGhe = Math.max(0, Number(action.payload) || 0);

      state.danhSachGheDangChon = [];
      state.isSelecting = false;
    },

    startSelecting: (state) => {
      if (state.thongTinNguoiDat.trim() === "" || state.soLuongGhe <= 0) {
        return;
      }

      state.isSelecting = true;
      state.danhSachGheDangChon = [];
    },

    // Chọn ghế
    selectSeat: (state, action) => {
      const soGhe = action.payload;

      const seat = state.danhSachGhe
        .flatMap((row) => row.danhSachGhe)
        .find((item) => item.soGhe === soGhe);

      if (!state.isSelecting || !seat || seat.daDat) {
        return;
      }

      if (state.danhSachGheDangChon.includes(soGhe)) {
        return;
      }

      if (state.danhSachGheDangChon.length >= state.soLuongGhe) {
        return;
      }

      state.danhSachGheDangChon.push(soGhe);
    },

    // Hủy một ghế đang chọn
    deselectSeat: (state, action) => {
      state.danhSachGheDangChon = state.danhSachGheDangChon.filter(
        (item) => item !== action.payload,
      );
    },

    // Hủy toàn bộ ghế đang chọn
    cancelSelection: (state) => {
      state.danhSachGheDangChon = [];
      state.isSelecting = false;
    },

    // Thanh toán và cập nhật trạng thái ghế
    thanhToan: (state) => {
      if (
        !state.isSelecting ||
        state.thongTinNguoiDat.trim() === "" ||
        state.soLuongGhe <= 0 ||
        state.danhSachGheDangChon.length !== state.soLuongGhe
      ) {
        return;
      }

      const selectedSeats = [];

      // Cập nhật trạng thái ghế trong Redux Store
      state.danhSachGhe.forEach((row) => {
        row.danhSachGhe.forEach((seat) => {
          if (state.danhSachGheDangChon.includes(seat.soGhe)) {
            seat.daDat = true;
            seat.vuaDat = true;

            selectedSeats.push({
              soGhe: seat.soGhe,
              gia: seat.gia,
            });
          }
        });
      });

      const tongTien = selectedSeats.reduce(
        (total, seat) => total + seat.gia,
        0,
      );

      // Lưu thông tin vé đã thanh toán
      state.danhSachVeDaDat.push({
        id: Date.now(),
        tenNguoiDat: state.thongTinNguoiDat,
        soLuongGhe: selectedSeats.length,
        danhSachGhe: selectedSeats,
        tongTien,
      });

      // Xóa ghế đang chọn
      state.danhSachGheDangChon = [];
      state.isSelecting = false;
    },
  },
});

export const {
  setThongTinNguoiDat,
  setSoLuongGhe,
  startSelecting,
  selectSeat,
  deselectSeat,
  cancelSelection,
  thanhToan,
} = bookingSlice.actions;

export default bookingSlice.reducer;
