import React from "react";
import FlexboxList from "./FlexboxList";
import { dataarray } from "./dataarray";
import navbar from "./navbar";
function App() {
  return (
    <div>
      <navbar />
      <FlexboxList dataarray={dataarray} />
    </div>
  );
}

export default App;
