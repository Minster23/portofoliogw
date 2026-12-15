import { Show, type Component, createResource, Switch, Match } from "solid-js";
import Hero from "./components/Hero";
import Tabs from "./components/Tab";
import Footer from "./components/footer";
import FetchData from "./function/GetData";

const App: Component = () => {
  const [data] = createResource(FetchData);
  return (
    <div class="max-h-full max-w-full font-mono">
      <Show when={data.loading}>
        <p>Tunggu ya kak...</p>
      </Show>
      <Switch>
        <Match when={data.error}>
          <p>Maaf gak bisa naymbung</p>
        </Match>
        <Match when={data()}>
          <Hero />
          <Tabs />
        </Match>
      </Switch>
      <Footer />
    </div>
  );
};

export default App;
