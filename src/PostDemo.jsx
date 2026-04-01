import { useState } from "react";
import { usePostsModule } from "./store";

const PostDemo = () => {
  const {
    submitting,
    error,
    lastCreated,
    createPost,
    clearLastCreated,
  } = usePostsModule();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    createPost({ title, body });
  };

  return (
    <section
      style={{
        marginTop: 32,
        paddingTop: 24,
        borderTop: "1px solid #ddd",
        maxWidth: 520,
      }}
    >
      <h2 style={{ marginTop: 0 }}>Модуль posts — POST /posts</h2>
      <p style={{ color: "#555" }}>
        <code>usePostsModule()</code> — <code>createPost</code>, ответ в{" "}
        <code>lastCreated</code>.
      </p>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        <label style={{ display: "grid", gap: 4 }}>
          <span>Заголовок</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting}
          />
        </label>
        <label style={{ display: "grid", gap: 4 }}>
          <span>Текст</span>
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            disabled={submitting}
          />
        </label>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button type="submit" disabled={submitting}>
            {submitting ? "Отправка…" : "Отправить POST"}
          </button>
          {lastCreated && (
            <button type="button" onClick={clearLastCreated}>
              Сбросить результат
            </button>
          )}
        </div>
      </form>

      {error && (
        <p role="alert" style={{ color: "#c00", marginTop: 12 }}>
          {error}
        </p>
      )}

      {lastCreated && (
        <pre
          style={{
            marginTop: 16,
            padding: 12,
            background: "#f5f5f5",
            borderRadius: 8,
            overflow: "auto",
            fontSize: 13,
          }}
        >
          {JSON.stringify(lastCreated, null, 2)}
        </pre>
      )}
    </section>
  );
};

export default PostDemo;
