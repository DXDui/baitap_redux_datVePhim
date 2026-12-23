import { useSelector } from "react-redux";
import Seat from "./Seat";

function Seats() {
  const danhSachGhe = useSelector((state) => state.booking.danhSachGhe);

  return (
    <div className="cinema-layout">
      <div className="cinema-screen">
        <div className="screen-light"></div>
        <p>SCREEN</p>
      </div>

      <div className="seat-map">
        {danhSachGhe.map((row) => (
          <div key={row.hang} className="seat-row">
            <div className="row-label">{row.hang}</div>

            <div className="seat-list">
              {row.danhSachGhe.map((seat, index) => (
                <div
                  key={seat.soGhe}
                  className={
                    index === 5 ? "seat-wrapper aisle" : "seat-wrapper"
                  }
                >
                  {row.hang === "" ? (
                    <span className="seat-number">{seat.soGhe}</span>
                  ) : (
                    <Seat seat={seat} />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Seats;
