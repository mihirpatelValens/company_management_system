import { useEffect, useState } from "react";

export const useDebounce = (text, dalay) => {
  const [deBounceText, setDeBounceText] = useState("");

  useEffect(() => {
    const timeOutId = setTimeout(() => {
      setDeBounceText(text);
    }, dalay);

    return () => {
      clearTimeout(timeOutId);
    };
  }, [text]);

  return deBounceText;
};
