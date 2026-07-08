import { runJS } from "./jsRunner";
import type { RunRequest } from "./types";

/**
 * Worker del juez: ejecuta un caso y devuelve el resultado.
 * El TLE lo aplica quien lo creó (terminate desde judgeService),
 * porque un bucle infinito síncrono no puede auto-interrumpirse.
 */
self.onmessage = (event: MessageEvent<RunRequest>) => {
  self.postMessage(runJS(event.data));
};
