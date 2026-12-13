import b from "./button.module.css";

export const Button = ({
  classname,
  children,
  type = "primary",
  size = "auto",
  onClick = ()=> undefined
}) => {
  if (!children) return;
  return (
    <button onClick={onClick} className={`${classname && classname} ${b[type]} ${b[size]}`}>
      <p>{children}</p>
    </button>
  );
};
export const ButtonCircle = ({
  children,
  size = "auto",
  type = "primary",
  classname = null,
  transparent=false,
  onClick = ()=> undefined,
}) => {
  if (!children) return;
  return (
    <button onClick={onClick} className={`${b["circle"]} ${b[type]} ${b[size]} ${b[`${size}-circle`]} ${classname && classname} ${transparent && "transparent"}`}>
      {children}
    </button>
  );
};
