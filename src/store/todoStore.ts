import { atomWithStorage } from "jotai/utils";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export const todosAtom = atomWithStorage<Todo[]>("todos", []);
