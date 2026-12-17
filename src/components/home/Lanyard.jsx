export default function Lanyard({ handlers }) {
  return (
    <svg className="pass-lanyard" viewBox="0 0 1 1" fill="none" aria-hidden="true" {...handlers}>
      <defs>
        <linearGradient id="pass-lanyard-fabric" x1="0" x2="1">
          <stop stopColor="#360d1a" />
          <stop offset=".08" stopColor="#a04b59" />
          <stop offset=".18" stopColor="#651529" />
          <stop offset=".42" stopColor="#892d42" />
          <stop offset=".72" stopColor="#6f1e36" />
          <stop offset=".91" stopColor="#481124" />
          <stop offset=".98" stopColor="#a45359" />
          <stop offset="1" stopColor="#411221" />
        </linearGradient>
        <linearGradient id="pass-lanyard-weave" x1="0" x2="1">
          <stop stopColor="#ffeac6" stopOpacity=".4" />
          <stop offset=".5" stopColor="#16020b" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffeac6" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <g className="pass-lanyard__strand">
        <path className="pass-lanyard__shadow" data-strap-path d="" />
        <path className="pass-lanyard__fabric" data-strap-path d="" />
        <path className="pass-lanyard__weave" data-strap-path d="" />
        <path className="pass-lanyard__stitch" data-strap-path d="" />
        <path className="pass-lanyard__hit" data-strap-path d="" />
      </g>
      <g className="pass-lanyard__strand">
        <path className="pass-lanyard__shadow" data-strap-path d="" />
        <path className="pass-lanyard__fabric" data-strap-path d="" />
        <path className="pass-lanyard__weave" data-strap-path d="" />
        <path className="pass-lanyard__stitch" data-strap-path d="" />
        <path className="pass-lanyard__hit" data-strap-path d="" />
      </g>
    </svg>
  );
}
