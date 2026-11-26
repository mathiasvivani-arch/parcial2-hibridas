export default function Campo({ label, error, children }) {
    return (
        <label className="campo">
            <span>{label}</span>
            {children}
            {error && <small className="error">{error}</small>}
        </label>
    );
}
