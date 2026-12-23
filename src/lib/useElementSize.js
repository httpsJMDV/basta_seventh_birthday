import { useLayoutEffect, useState } from 'react';

/** Measures an element, again whenever the screen size changes. */
export default function useElementSize(ref) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    function measure() {
      const { clientWidth, clientHeight } = ref.current;
      setSize({ width: clientWidth, height: clientHeight });
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [ref]);

  return size;
}
