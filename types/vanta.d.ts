declare module "vanta/dist/vanta.globe.min" {
    import * as THREE from "three";
  
    export interface VantaOptions {
      el: HTMLElement;
      THREE?: typeof THREE;
      mouseControls?: boolean;
      touchControls?: boolean;
      gyroControls?: boolean;
      minHeight?: number;
      minWidth?: number;
      scale?: number;
      scaleMobile?: number;
      color?: number;
      color2?: number;
      backgroundColor?: number;
      size?: number;
    }
  
    export interface VantaEffect {
      destroy: () => void;
    }
  
    export default function GLOBE(options: VantaOptions): VantaEffect;
  }
  