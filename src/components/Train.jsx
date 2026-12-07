const carriages = [0, 320, 640]
const windows = [26, 138, 194]
const wheels = [60, 92, 232, 264]

export default function Train() {
  return (
    <svg className="train" viewBox="0 0 1010 120" aria-hidden="true">
      <path className="train-link" d="M314 84h12M634 84h12" />
      {carriages.map((x, i) => {
        const isFront = i === carriages.length - 1
        return (
          <g key={x} transform={`translate(${x} 0)`}>
            {wheels.map((cx) => <circle key={cx} className="train-wheel" cx={cx} cy="102" r="11" />)}
            <path
              className="train-body"
              d={isFront ? 'M6 14H290C330 14 356 50 362 88V98H6Z' : 'M6 14H314V98H6Z'}
            />
            <path className="train-stripe" d={isFront ? 'M8 76H357L360 88H8Z' : 'M8 76H312V88H8Z'} />
            {windows.map((w) => (
              <rect key={w} className="train-window" x={w} y="30" width="46" height="30" rx="5" />
            ))}
            <path className="train-door" d="M82 26h44v72H82zM104 26v72" />
            {isFront ? (
              <path className="train-window" d="M284 30h12c20 0 34 14 42 30h-54z" />
            ) : (
              <rect className="train-window" x="250" y="30" width="46" height="30" rx="5" />
            )}
          </g>
        )
      })}
      <circle className="train-lamp" cx="988" cy="82" r="5" />
    </svg>
  )
}
