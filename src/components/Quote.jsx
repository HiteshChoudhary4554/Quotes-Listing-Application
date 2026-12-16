function Quote({ quote }) {
  return (
    <div
      key={quote.id}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 560,
        padding: "48px 40px 36px",
        background:
          "linear-gradient(135deg, #1f2540 0%, #4b3bb8 60%, #a96bff 100%)",
        borderRadius: 28,
        boxShadow: "0 24px 60px rgba(75,59,184,0.35)",
        color: "#fff",
        fontFamily: 'Georgia, "Times New Roman", serif',
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Big decorative quote mark */}
      <span
        style={{
          position: "absolute",
          top: -10,
          left: 24,
          fontSize: 150,
          lineHeight: 1,
          color: "rgba(255,255,255,0.15)",
          userSelect: "none",
        }}
      >
        “
      </span>

      {/* Quote text */}
      <p
        style={{
          position: "relative",
          margin: 0,
          fontSize: 26,
          lineHeight: 1.5,
          fontStyle: "italic",
          letterSpacing: 0.2,
        }}
      >
        {quote.content}
      </p>

      {/* Divider */}
      <div
        style={{
          width: 56,
          height: 4,
          margin: "28px 0 24px",
          background: "#ffd166",
          borderRadius: 999,
        }}
      />

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            color: "#1f2540",
            background: "#ffd166",
            borderRadius: "50%",
            flexShrink: 0,
          }}
        >
          {quote.author
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("")}
        </div>

        <div style={{ fontFamily: "Segoe UI, Roboto, Arial, sans-serif" }}>
          <div style={{ fontSize: 17, fontWeight: 600 }}>{quote.author}</div>
          <div
            style={{
              fontSize: 12,
              marginTop: 2,
              opacity: 0.7,
              letterSpacing: 0.5,
            }}
          >
            Added on{" "}
            {new Date(quote.dateAdded).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      {/* Tags (sirf tab dikhenge jab tags ho) */}
      {quote.tags.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 20,
            fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
          }}
        >
          {quote.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "4px 12px",
                fontSize: 12,
                textTransform: "capitalize",
                background: "rgba(255,255,255,0.15)",
                borderRadius: 999,
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default Quote;
