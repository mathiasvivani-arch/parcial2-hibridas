export default function Mensaje({ tipo = "error", children }) {
    if (!children) return null;
    return <p className={`mensaje ${tipo}`}>{children}</p>;
}
