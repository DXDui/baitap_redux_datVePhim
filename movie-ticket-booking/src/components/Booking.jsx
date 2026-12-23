import { useDispatch, useSelector } from "react-redux";

import { setThongTinNguoiDat, setSoLuongGhe, startSelecting } from "./slice";

import Seats from "./seats/Seats";
import ConfirmSelection from "./confirm-selection/ConfirmSelection";

function Booking() {
  const dispatch = useDispatch();

  const { thongTinNguoiDat, soLuongGhe, danhSachGheDangChon, isSelecting } =
    useSelector((state) => state.booking);

  const handleStartSelecting = () => {
    if (!thongTinNguoiDat.trim() || soLuongGhe <= 0) {
      alert("Vui lòng nhập tên và số lượng ghế!");
      return;
    }

    dispatch(startSelecting());
  };

  return (
    <div className="booking-page">
      <div className="booking-wrapper">
        <h1 className="booking-heading">MOVIE TICKET BOOKING</h1>

        <p className="booking-subheading">
          Fill The Required Details Below And Select Your Seats
        </p>

        {/* Thông tin người đặt */}
        <div className="booking-form">
          <div className="form-group">
            <label>
              Name <span>*</span>
            </label>

            <input
              type="text"
              value={thongTinNguoiDat}
              onChange={(e) => dispatch(setThongTinNguoiDat(e.target.value))}
              placeholder="Enter your name"
              disabled={isSelecting}
            />
          </div>

          <div className="form-group">
            <label>
              Number of Seats <span>*</span>
            </label>

            <input
              type="number"
              min="1"
              max="20"
              value={soLuongGhe || ""}
              onChange={(e) => dispatch(setSoLuongGhe(e.target.value))}
              placeholder="Enter number of seats"
              disabled={isSelecting}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleStartSelecting}
          disabled={isSelecting}
          className="start-button"
        >
          {isSelecting ? "Selecting Seats..." : "Start Selecting"}
        </button>

        {/* Chú thích ghế */}
        <div className="seat-legend">
          <div>
            <span className="legend-seat empty"></span>
            Empty Seat
          </div>

          <div>
            <span className="legend-seat selected"></span>
            Selected Seat
          </div>

          <div>
            <span className="legend-seat reserved"></span>
            Reserved Seat
          </div>

          <div>
            <span className="legend-seat just-booked"></span>
            Your Booking
          </div>
        </div>

        {/* Khu vực đặt vé */}
        <div className="booking-content">
          {/* Cột bên trái: Sơ đồ ghế */}
          <div className="cinema-section">
            <div className="cinema-container">
              <Seats />
            </div>

            <div className="selection-message">
              {!isSelecting ? (
                <p>Please enter your details and start selecting seats.</p>
              ) : (
                <p>
                  Please Select Your Seats NOW!
                  <br />
                  <strong>
                    {danhSachGheDangChon.length}/{soLuongGhe} Seats Selected
                  </strong>
                </p>
              )}
            </div>
          </div>

          {/* Cột bên phải: Thanh toán */}
          <aside className="payment-section">
            <ConfirmSelection />
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Booking;
