import { useDispatch, useSelector } from "react-redux";

import { deselectSeat, cancelSelection, thanhToan } from "../slice";

function ConfirmSelection() {
  const dispatch = useDispatch();

  const {
    danhSachGhe,
    danhSachGheDangChon,
    danhSachVeDaDat,
    thongTinNguoiDat,
    soLuongGhe,
    isSelecting,
  } = useSelector((state) => state.booking);

  // Lấy thông tin chi tiết ghế đang chọn
  const selectedSeats = danhSachGheDangChon
    .map((soGhe) =>
      danhSachGhe
        .flatMap((row) => row.danhSachGhe)
        .find((seat) => seat.soGhe === soGhe),
    )
    .filter(Boolean);

  // Tính tổng tiền
  const tongTien = selectedSeats.reduce((total, seat) => total + seat.gia, 0);

  const formatMoney = (money) => money.toLocaleString("vi-VN") + "đ";

  const handlePayment = () => {
    if (selectedSeats.length !== soLuongGhe) return;

    dispatch(thanhToan());
  };

  return (
    <div className="payment-container">
      {/* Thanh toán */}
      <div className="payment-card">
        <h2 className="payment-title">Thông tin thanh toán</h2>

        <div className="payment-info">
          <span>Người đặt:</span>
          <strong>{thongTinNguoiDat || "Chưa nhập tên"}</strong>
        </div>

        <div className="payment-info">
          <span>Số ghế cần đặt:</span>
          <strong>{soLuongGhe}</strong>
        </div>

        <div className="payment-info">
          <span>Số ghế đang chọn:</span>
          <strong>
            {selectedSeats.length}/{soLuongGhe}
          </strong>
        </div>

        <div className="payment-divider"></div>

        <h3 className="text-lg font-semibold mb-3">Ghế đã chọn</h3>

        {selectedSeats.length === 0 ? (
          <p className="empty-selection">Bạn chưa chọn ghế nào.</p>
        ) : (
          <div className="selected-seat-list">
            {selectedSeats.map((seat) => (
              <div key={seat.soGhe} className="selected-seat-item">
                <div>
                  <strong>{seat.soGhe}</strong>
                  <span>{formatMoney(seat.gia)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => dispatch(deselectSeat(seat.soGhe))}
                  disabled={!isSelecting}
                  className="remove-seat"
                  title="Hủy ghế"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="payment-divider"></div>

        <div className="total-price">
          <span>Tổng thanh toán</span>
          <strong>{formatMoney(tongTien)}</strong>
        </div>

        <div className="payment-actions">
          <button
            type="button"
            onClick={() => dispatch(cancelSelection())}
            disabled={!isSelecting || selectedSeats.length === 0}
            className="cancel-button"
          >
            Hủy chọn
          </button>

          <button
            type="button"
            onClick={handlePayment}
            disabled={
              !isSelecting ||
              thongTinNguoiDat.trim() === "" ||
              soLuongGhe <= 0 ||
              selectedSeats.length !== soLuongGhe
            }
            className="payment-button"
          >
            Thanh toán
          </button>
        </div>
      </div>

      {/* Lịch sử đặt vé */}
      <div className="booking-history">
        <h2 className="payment-title">Lịch sử đặt vé</h2>

        <div className="overflow-x-auto">
          <table className="booking-table">
            <thead>
              <tr>
                <th>Người đặt</th>
                <th>Số ghế</th>
                <th>Danh sách ghế</th>
                <th>Tổng tiền</th>
              </tr>
            </thead>

            <tbody>
              {danhSachVeDaDat.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.tenNguoiDat}</td>

                  <td>{ticket.soLuongGhe}</td>

                  <td>
                    {ticket.danhSachGhe.map((seat) => seat.soGhe).join(", ")}
                  </td>

                  <td>{formatMoney(ticket.tongTien)}</td>
                </tr>
              ))}

              {danhSachVeDaDat.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-history">
                    Chưa có giao dịch nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ConfirmSelection;
