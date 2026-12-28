import styles from "./container.module.css";
function Container({
  children,
  className = undefined,
  cssMerge = false,
  ref = null,
  size = "sm",
  id = "container-id",
  flex = "column",
  wrap = "wrap",
  onClick = ()=>null
}) {
  const buildClass = cssMerge
    ? `${styles["container"]} ${className && className}`
    : className || styles["container"];

  return (
    <div onClick={onClick} ref={ref} id={id} className={`${styles[wrap]} ${styles[flex]} ${buildClass} ${styles[size]}`}>
      {children}
    </div>
  );
}
export default Container;
