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
    <button onClick={onClick} className={`${classname && classname} ${b[type]} ${b[size]}`}>{children}</button>
  );
};
export const ButtonCircle = ({
  classname = null,
  children,
  type = "primary",
  size = "auto",
  transparent=false,
  onClick = ()=> undefined
}) => {
  if (!children) return;
  return (
    <button onClick={onClick} className={`${b["circle"]} ${b[type]} ${b[size]} ${classname && classname} ${transparent && "transparent"}`}>
      {children}
    </button>
  );
};
