import { Root } from "./Root";
import { Provider } from "react-redux";
import { store } from "./store";

export const App = () => {
  return (
    <Provider store={store}>
      <Root />
    </Provider>
  );
};
