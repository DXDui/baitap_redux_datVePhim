import { useDispatch, useSelector } from "react-redux";

import { selectSeat, deselectSeat } from "../slice";

function Seat({ seat }) {
  const dispatch = useDispatch();

  const { danhSachGheDangChon, isSelecting } = useSelector(
    (state) => state.booking,
  );

  const isSelected = danhSachGheDangChon.includes(seat.soGhe);

  const handleClick = () => {
    if (!isSelecting || seat.daDat) return;

    if (isSelected) {
      dispatch(deselectSeat(seat.soGhe));
    } else {
      dispatch(selectSeat(seat.soGhe));
    }
  };

  let seatClass = "seat";

  if (seat.vuaDat) {
    seatClass += " just-booked";
  } else if (seat.daDat) {
    seatClass += " reserved";
  } else if (isSelected) {
    seatClass += " selected";
  }

  return (
    <button
      type="button"
      title={`${seat.soGhe} - ${seat.gia.toLocaleString("vi-VN")}đ`}
      disabled={!isSelecting || seat.daDat}
      onClick={handleClick}
      className={seatClass}
    >
      {seat.soGhe.replace(/[A-Z]/g, "")}
    </button>
  );
}

export default Seat;
