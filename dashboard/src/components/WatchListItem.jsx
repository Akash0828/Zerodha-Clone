import { useState } from "react";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

export default function WatchListItem({ stock }) {
  const [showWatchListAction, setShowWatchListAction] = useState();

  const handleMouseEnter = () => {
    setShowWatchListAction(true);
  };

  const handleMouseLeave = () => {
    setShowWatchListAction(false);
  };

  return (
    <div>
      <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <div className="item">
          <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
          <div className="itemInfo" style={{textAlign: " center"}}>
            <span className="percent">{stock.percent}</span>
            &nbsp;&nbsp;
            {stock.isDown ? (
              <KeyboardArrowDown className="down" />
            ) : (
              <KeyboardArrowUp className="up" />
            )}
            &nbsp;&nbsp;
            <span className="">{stock.price}</span>
          </div>
        </div>
      </li>
    </div>
  );
}
