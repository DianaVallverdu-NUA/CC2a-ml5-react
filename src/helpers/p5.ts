// @ts-nocheck
import { P5CanvasInstance, SketchProps } from "@p5-wrapper/react";


interface MySketchProps extends SketchProps {
  setCounter?: React.Dispatch<React.SetStateAction<number>>;
}

export default function sketch(p5: P5CanvasInstance<MySketchProps>) {
  let setCounter: React.Dispatch<React.SetStateAction<number>> = () => {};

  let classifier;
  let img;

  p5.preload = () => {

    classifier = ml5.imageClassifier(
      "MobileNet",
      modelReady,
    );
  }

  p5.setup = () => {
    p5.createCanvas(p5.windowWidth, p5.windowHeight);
    p5.stroke(100, 100, 100);
    p5.background(100);
    setCounter(10);

  };

  p5.updateWithProps = (props: MySketchProps) => {
    if (props.setCounter) setCounter = props.setCounter;
  };

  p5.draw = () => {};

  function modelReady() {
    console.log("ready");
  }

  function gotResult(results: string) {
    console.log(results);
  }
}
