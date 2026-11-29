import Classes from "./styles/squareCard.module.css";
import type SQUARE_CARD_PROPS_INTERFACE from "./interfaces/squareCardPropsInterface";
import clsx from "clsx";


export const SquareCard = ({ text,onClick ,className}: SQUARE_CARD_PROPS_INTERFACE) => {
  return (
    <div className={clsx(Classes.squareCard,className)} onClick={onClick}>
      <span className={Classes.text}>{text}</span>
    </div>
  );
};
