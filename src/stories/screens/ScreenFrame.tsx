export interface ScreenFrameProps {
  /** Name of a file in docs/screens, without `.html`. */
  file: string;
  width: number;
  height: number;
}

/** Shows one designed screen exactly as its HTML file draws it. */
export const ScreenFrame = ({ file, width, height }: ScreenFrameProps) => (
  <iframe
    src={`docs/screens/${file}.html`}
    title={file.replaceAll('-', ' ')}
    width={width}
    height={height}
    className="block max-w-none outline-1 outline-rule"
  />
);
