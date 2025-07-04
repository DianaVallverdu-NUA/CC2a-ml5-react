import { P5CanvasInstance } from "@p5-wrapper/react";

export default function sketch(p5: P5CanvasInstance) {

  p5.setup = () => {
    p5.createCanvas(p5.windowWidth, p5.windowHeight);
    p5.stroke(100, 100, 100);
    p5.background(100);
  };

  p5.draw = () => {
  };

  p5.mousePressed = () => {
    if(p5.mouseButton !== p5.LEFT) return;
    console.log(p5.mouseButton);
  };

  p5.mouseReleased = () => {
    if(p5.mouseButton !== p5.LEFT) return;
  };

  p5.mouseDragged = () => {
    if(p5.mouseButton !== p5.LEFT) return;
  };
};
