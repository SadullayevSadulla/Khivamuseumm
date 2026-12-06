import { useEffect, useState } from "react";

const DURATION = 1750;

const SiteEntrance = ({ isLeaving }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  return (
    <div
      className={`site-entrance ${isLeaving ? "is-leaving" : ""}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className="site-entrance__pattern" />

      <div className="site-entrance__stage">
        <div className="site-entrance__brand">
          <span className="site-entrance__line site-entrance__line--left" />
          <img src="/logo.png" alt="" />
          <span className="site-entrance__line site-entrance__line--right" />
        </div>

        <p className="site-entrance__title">Khiva Museum</p>

        <div className="site-entrance__meter">
          <div className="site-entrance__bar">
            <span style={{ transform: `scaleX(${percent / 100})` }} />
          </div>
          <b>{percent}%</b>
        </div>
      </div>
    </div>
  );
};

export default SiteEntrance;