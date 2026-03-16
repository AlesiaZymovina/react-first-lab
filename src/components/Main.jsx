import { useState } from "react";

function Main() {
  const [count, setCount] = useState(0);

  return (
    <main className="main">
      <h1>Мій перший React проєкт</h1>
      <p>
        Тут я вивчаю компоненти, структуру сайту та базову стилізацію в React.
      </p>
      <button className="main-btn" onClick={() => setCount(count + 1)}>
        Натиснули: {count}
      </button>
    </main>
  );
}

export default Main;