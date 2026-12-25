// The pages as HTML, for the build to write into files, so that they are read without running any script.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";

export { headOf, markdownOf, ROUTES, SITE } from "./seo";
export { FAQ } from "./faq";

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <App url={path} />
    </StrictMode>,
  );
