import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export { publicRoutes } from "./site-routes";
export async function render(path) {
  const context = {};
  const html = await new Promise((resolve, reject) => {
    const output = new PassThrough();
    let result = "";
    output.setEncoding("utf8");
    output.on("data", chunk => { result += chunk; });
    output.on("end", () => resolve(result));
    output.on("error", reject);
    const stream = renderToPipeableStream(
      <StaticRouter location={path}><App helmetContext={context} /></StaticRouter>,
      { onAllReady() { stream.pipe(output); }, onError(error) { reject(error); } },
    );
  });
  return { html, helmet: context.helmet };
}
