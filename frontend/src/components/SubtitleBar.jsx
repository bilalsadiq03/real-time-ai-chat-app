export default function SubtitleBar({ text }) {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "12px 20px",
        background: "#f5f5f5",
        borderRadius: "10px",
        minHeight: "50px",
        display: "inline-block",
        maxWidth: "600px",
      }}
    >
      <strong>AI says:</strong> {text}
    </div>
  );
}
