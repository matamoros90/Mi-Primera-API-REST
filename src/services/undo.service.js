import { UndoActionModel } from "../models/undoAction.model.js";
import { HttpError } from "../utils/errors.js";

export class UndoService {
  constructor(undoRepository) {
    this.undoRepository = undoRepository;
  }

  registerAction(payload) {
    const rawDescription = payload?.description ?? payload?.action;
    const description = typeof rawDescription === "string" ? rawDescription.trim() : "";

    if (!description) {
      throw new HttpError(
        400,
        'Field "description" is required and must be a non-empty string.'
      );
    }

    const action = new UndoActionModel({ description });
    this.undoRepository.push(action);
    return action;
  }

  peekLastAction() {
    const action = this.undoRepository.peek();
    if (!action) {
      throw new HttpError(404, "Undo stack is empty.");
    }
    return action;
  }

  popLastAction() {
    const action = this.undoRepository.pop();
    if (!action) {
      throw new HttpError(404, "Undo stack is empty.");
    }
    return action;
  }
}
