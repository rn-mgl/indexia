import { LOADER_BARS, LOADER_STYLES } from "@/configs/loader.config";
import type { WaveLoaderProps } from "@/interfaces/loader.interface";

// Takes the text color around it. The words next to it say what is going on.
const WaveLoader = (props: WaveLoaderProps) => {
  const style = LOADER_STYLES[props.size];

  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-end ${style.box}`}>
      {LOADER_BARS.map((bar) => (
        <span key={bar} className={`wave-bar h-full rounded-xs bg-current ${style.bar}`} />
      ))}
    </span>
  );
};

export default WaveLoader;
