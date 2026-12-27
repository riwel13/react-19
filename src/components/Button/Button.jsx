
import style from "./Button.module.css";

function Button ({onClick}) {
  
    return (
      <button className={style.button} onClick={onClick} type="button">
        load more
      </button>
    );
  
}
export default Button;
