import { handleError, readJsonBody, sendJson, sendNoContent } from "../utils/http.js";

export class UndoController {
  constructor(undoService) {
    this.undoService = undoService;
  }

  async pushAction(req, res) {
    try {
      const body = await readJsonBody(req);
      const action = this.undoService.registerAction(body);
      sendJson(res, 201, { data: action });
    } catch (error) {
      handleError(res, error);
    }
  }

  peekAction(_req, res) {
    try {
      const action = this.undoService.peekLastAction();
      sendJson(res, 200, { data: action });
    } catch (error) {
      handleError(res, error);
    }
  }

  popAction(_req, res) {
    try {
      this.undoService.popLastAction();
      sendNoContent(res);
    } catch (error) {
      handleError(res, error);
    }
  }
}
