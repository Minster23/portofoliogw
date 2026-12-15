import { Component, For, createResource } from "solid-js";
import FetchData from "../function/GetData";

const ProjectShow: Component = () => {
  const [data] = createResource(FetchData);

  return (
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
      <For each={data()?.Project}>
        {(item) => (
          <div>
            <div class="card text-primary-content max-w-64 flex flex-col">
              <div class="card-body">
                <img src={item.Img} />
                <h2 class="card-title">{item.Title}</h2>
                <p>{item.Tentang}</p>
                <div class="card-actions justify-end">
                  <button class="btn">
                    <a href={item.Link} target="_blank">
                      Lihat
                    </a>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </For>
    </div>
  );
};

export default ProjectShow;
