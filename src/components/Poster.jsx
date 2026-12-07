import '../styles/poster.css'

const petalAngles = [0, 72, 144, 216, 288]

function Flower({ x, y, size, tone }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {petalAngles.map((angle) => (
        <ellipse key={angle} className={tone} cy="-27" rx="17" ry="26" transform={`rotate(${angle})`} />
      ))}
      <circle className="c-light" r="10" />
    </g>
  )
}

const scenes = {
  garden: (
    <>
      <circle className="c-sun" cx="150" cy="130" r="104" />
      <path className="c-stem" d="M150 130C146 220 154 270 150 340M64 206c4 50 20 90 40 134M238 218c-4 50-18 80-40 122" />
      <path className="c-mid" d="M151 262c24-34 52-34 68-28-12 26-40 38-68 28ZM149 238c-24-30-48-30-64-24 12 24 38 34 64 24Z" />
      <Flower x={150} y={130} size={1.45} tone="c-far" />
      <Flower x={64} y={206} size={0.8} tone="c-petal-two" />
      <Flower x={238} y={218} size={0.8} tone="c-petal-three" />
      <path className="c-near" d="M0 314c90-24 200-20 300 4v62H0Z" />
    </>
  ),
  city: (
    <>
      <circle className="c-sun" cx="214" cy="72" r="34" />
      <path className="c-far" d="M0 300V170h34v-40h40v60h26V96h44v70h30v-30h46v54h30v-40h50v150Z" />
      <path className="c-mid" d="M0 300V226h50v-50h38v70h34v-96h46v80h40v-34h34v50h58v54Z" />
      <path className="c-light" d="M62 190h8v10h-8zM62 212h8v10h-8zM134 166h8v10h-8zM150 166h8v10h-8zM134 190h8v10h-8zM150 214h8v10h-8zM220 210h8v10h-8z" />
      <path className="c-near" d="M0 290h300v90H0z" />
    </>
  ),
  coast: (
    <>
      <circle className="c-sun" cx="90" cy="120" r="46" />
      <path className="c-far" d="M140 212c40-60 90-84 160-92v100Z" />
      <path className="c-mid" d="M0 208h300v172H0z" />
      <path className="c-line" d="M20 234h60M110 250h60M30 272h90M210 290h70" />
      <path className="c-light" d="M216 250l26-74 4 74zM204 256h56l-12 14h-34z" />
      <path className="c-near" d="M0 380v-72c70-26 120 0 170 12s90 8 130-4v64Z" />
    </>
  ),
  hills: (
    <>
      <circle className="c-sun" cx="216" cy="80" r="30" />
      <path className="c-far" d="M0 250 84 100l58 92 46-60 112 130v60H0Z" />
      <path className="c-light" d="M84 100l26 42-20-8-12 14-18-6z" />
      <path className="c-mid" d="M0 270c60-50 120-40 170-6s90 20 130-6v122H0Z" />
      <path className="c-near" d="M0 318c80-30 170-20 300 4v58H0Z" />
    </>
  ),
  desert: (
    <>
      <circle className="c-sun" cx="150" cy="130" r="58" />
      <path className="c-far" d="M0 240h40l14-70h62l12 70h54l10-44h48l10 44h50v70H0Z" />
      <path className="c-mid" d="M0 280c80-40 150-30 300 10v90H0Z" />
      <path className="c-near" d="M0 330c90-40 190-30 300-6v56H0Z" />
      <path className="c-cactus" d="M232 330v-92M232 296h-22v-26M232 280h20v-28" />
    </>
  ),
}

export default function Poster({ project }) {
  if (project.image) {
    return <img className="poster-image" loading="lazy" {...project.image} />
  }
  return (
    <div className={`poster is-${project.poster}`} aria-hidden="true">
      <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMax slice">{scenes[project.poster]}</svg>
      <p>{project.title}</p>
    </div>
  )
}
