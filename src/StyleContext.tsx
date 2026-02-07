import { createContext } from "react";

export interface StyleContextInterface {
  colorToPass?: string;
  fontToPass?: number;
}

export const StyleContext = createContext<StyleContextInterface | null>(null);
