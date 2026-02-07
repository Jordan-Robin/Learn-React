import { Outlet } from "react-router-dom";
import { Menu } from "./Menu";
import { StyleContext, type StyleContextInterface } from "./StyleContext";

export function App() {
  const contextValue: StyleContextInterface = {
    colorToPass: "red",
    fontToPass: 13,
  };

  return (
    <StyleContext.Provider value={contextValue}>
      <nav>
        <Menu />
      </nav>
      <Outlet />
    </StyleContext.Provider>
  );
}
