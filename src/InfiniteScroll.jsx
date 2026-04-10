import { useEffect, useState } from "react";

export default function InfiniteScroll() {
  const allItems = [...Array(200)].map((_, i) => `Item ${i + 1}`);

  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight
      ) {
        setVisibleCount((prev) => prev + 20);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div>
      <h3>Infinite Scroll</h3>

      {allItems.slice(0, visibleCount).map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}