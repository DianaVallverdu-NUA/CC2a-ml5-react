import { ReactP5Wrapper } from "@p5-wrapper/react";
import sketch from "./helpers/p5";
import { useEffect, useState } from "react";
export default function App() {

  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => console.log(counter), 1000);

    return () => clearInterval(interval);
  })

  return <ReactP5Wrapper sketch={sketch} setCounter={setCounter}  />;
}
