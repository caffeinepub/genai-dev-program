declare module "@monaco-editor/react" {
  import type { ComponentProps } from "react";

  export interface EditorProps {
    height?: string | number;
    language?: string;
    value?: string;
    defaultValue?: string;
    theme?: string;
    options?: Record<string, unknown>;
    onChange?: (value: string | undefined, ev: unknown) => void;
    onMount?: (editor: unknown, monaco: unknown) => void;
    "data-ocid"?: string;
  }

  const Editor: React.ComponentType<EditorProps>;
  export default Editor;
}

declare module "canvas-confetti" {
  interface Options {
    particleCount?: number;
    spread?: number;
    origin?: { x?: number; y?: number };
    colors?: string[];
    ticks?: number;
    gravity?: number;
    scalar?: number;
    drift?: number;
    startVelocity?: number;
    zIndex?: number;
    shapes?: string[];
    decay?: number;
    angle?: number;
    disableForReducedMotion?: boolean;
  }
  function confetti(options?: Options): Promise<null> | null;
  export default confetti;
}
