import { For, type Component, createResource } from "solid-js";

import * as Icons from "solid-icons/ai";
import { Dynamic } from "solid-js/web";
import FetchData from "../function/GetData";

const Shows: Component = () => {
  const [data] = createResource(FetchData);
  return (
    <>
      <span class="text-rotate duration-11000 ">
        <span>
          <For each={data()?.Skill} fallback={<span>....</span>}>
            {(item) => (
              <span
                style={{ "background-color": item.bg }}
                class={`inline-flex items-center gap-2 font-bold rounded px-2 text-white hover:underline`}
              >
                <Dynamic component={Icons[item.icon]} class="h-4" />
                {item.skill}
              </span>
            )}
          </For>
        </span>
      </span>
      <div></div>
    </>
  );
};

export default Shows;
