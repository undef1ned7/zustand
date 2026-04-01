import { useEffect } from "react";
import Btn from "./Btn";
import Num from "./Num";
import PostDemo from "./PostDemo";
import { useUsersModule } from "./store";

const App = () => {
  const { list: users, loading, error, fetchUsers } = useUsersModule();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ marginTop: 0 }}>Zustand: модульная архитектура</h1>
      <p style={{ color: "#555", maxWidth: 680 }}>
        Корневой <code>useAppStore</code> с слайсами и middleware (persist →
        devtools → immer). Подписки в UI через доменные хуки с{" "}
        <code>useShallow</code> (<code>useUsersModule</code>,{" "}
        <code>usePostsModule</code>) и узкие селекторы для счётчика. In-flight
        GET/POST отменяются при новом запросе. Vanilla API:{" "}
        <code>getAppState()</code>, <code>subscribeApp</code>.
      </p>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ marginTop: 0, fontSize: 18 }}>Модуль counter</h2>
        <p style={{ color: "#555", marginTop: 0 }}>
          <code>useCounterCount</code> / <code>useCounterActions</code>
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Num />
          <Btn />
        </div>
      </section>

      <section>
        <h2 style={{ marginTop: 0, fontSize: 18 }}>Модуль users (GET)</h2>
        <p style={{ color: "#555", marginTop: 0 }}>
          <code>useUsersModule()</code> — <code>state.users.*</code>
        </p>

        <button
          type="button"
          onClick={() => fetchUsers()}
          disabled={loading}
          style={{ marginBottom: 16 }}
        >
          {loading ? "Загрузка…" : "Обновить"}
        </button>

        {error && (
          <p role="alert" style={{ color: "#c00" }}>
            {error}
          </p>
        )}

        {!loading && !error && users.length === 0 && <p>Нет записей.</p>}

        <ul style={{ paddingLeft: 20 }}>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong>
              <span style={{ color: "#666" }}> — {user.phone}</span>
            </li>
          ))}
        </ul>
      </section>

      <PostDemo />
    </div>
  );
};

export default App;
