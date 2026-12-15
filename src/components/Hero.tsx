import {
  createResource,
  createSignal,
  For,
  useTransition,
  type Component,
} from "solid-js";

import Shows from "./Show";
import { Dynamic } from "solid-js/web";
import * as Icon from "solid-icons/fa";
import FetchData from "../function/GetData";

const Hero: Component = () => {
  const [data] = createResource(FetchData);

  return (
    <div class="hero bg-base-200">
      <div class="hero-content flex-col lg:flex-row">
        <div>
          <h1 class="text-5xl font-bold font-sans">
            <span class="hover:underline">Hello</span>
          </h1>
          <p class="py-6">
            <span>
              i'm <a class="kbd">{data()?.Nama}</a>
              {data()?.Tentang} <Shows />
            </span>
          </p>
          <span>Links: </span>
          <div class="mb-2 mt-2 flex flex-wrap gap-2 justify-start items-center hover:cursor-pointer">
            <For each={data()?.Social}>
              {(i) => (
                <div class="badge badge-md badge-outline kbd">
                  <Dynamic component={Icon[i.Icon]} />
                  <a href={i.Link} target="_blank">
                    {i.Title}
                  </a>
                </div>
              )}
            </For>
          </div>
          <span>Languages: </span>
          <div class="flex flex-wrap gap-2 justify-start items-center mt-2">
            <For each={data()?.Lang}>{(i) => <div class="kbd">{i}</div>}</For>
          </div>
        </div>
        <iframe
          class="rounded-lg md:max-w-178 mb-2 mt-2"
          height="80%"
          width="88%"
          src="https://git-graph.vercel.app/embed/Minster23?showColorLegend=true&showWeekdayLabels=true&showMonthLabels=true&showTotalCount=true&blockMargin=2&blockRadius=0&blockSize=10&fontSize=14&weekStart=4&year=2026"
        ></iframe>
      </div>
    </div>
  );
};

export default Hero;
