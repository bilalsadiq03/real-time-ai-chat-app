export default function ImageStage({ imageUrl, highlightTarget }) {
  return (
    <div
      style={{
        margin: "20px auto",
        width: "400px",
        border: highlightTarget ? "5px solid gold" : "2px solid #ccc",
        borderRadius: "12px",
        padding: "10px",
        transition: "border 0.3s ease",
      }}
    >
      <img
        src={imageUrl}
        alt="Scene"
        style={{ width: "100%", borderRadius: "8px" }}
      />
      {highlightTarget && (
        <p style={{ color: "goldenrod", fontWeight: "bold" }}>
          ⭐ Highlighting: {highlightTarget}
        </p>
      )}
    </div>
  );
}
