import TextType from '../TextType'
import './Hero.css'

// One projection for every floor tile. The same corner and edge slopes are
// used by the wall outlines, so resizing cannot separate the floor and walls.
function projectFloor(u, v) {
  const depth = 1 - (u + v) * 0.05
  return [500 + (u - v) * 100 / depth, 740 + (u + v) * 30 / depth]
}

const floorTiles = Array.from({ length: 64 }, (_, index) => {
  const u = index % 8
  const v = Math.floor(index / 8)
  return {
    points: [[u, v], [u + 1, v], [u + 1, v + 1], [u, v + 1]]
      .map(([x, y]) => projectFloor(x, y).join(',')).join(' '),
    dark: (u + v) % 2 === 0,
  }
})

const Hero = () => (
  <section className="hero-room" aria-label="Hi, I'm Sai Tailor">
    <svg className="hero-room__scene" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id="hero-room-floor"><path d="M0 890 500 740 1000 890V1000H0Z" /></clipPath>
        <filter id="hero-room-sketch" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect width="1000" height="1000" fill="white" />
      <g clipPath="url(#hero-room-floor)">
        {floorTiles.map(({ points, dark }, index) => <polygon key={index} points={points} fill={dark ? '#111' : '#fff'} stroke="#777" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />)}
      </g>
      <path d="M0 0 500 140 1000 0M500 140V740M0 890 500 740 1000 890" fill="none" stroke="#111" strokeWidth="1.8" vectorEffect="non-scaling-stroke" filter="url(#hero-room-sketch)" />
    </svg>
    <div className="hero-room__copy hero-room__copy--left">
      <TextType className="hero-room__outlined hero-room__hello" text={"'Hey"} cursorCharacter="" initialDelay={0} />
      <TextType className="hero-room__there" text="There" cursorCharacter="" initialDelay={200} />
    </div>
    <div className="hero-room__copy hero-room__copy--right">
      <TextType className="hero-room__outlined hero-room__hello" text="I Am" cursorCharacter="" initialDelay={700} />
      <TextType className="hero-room__name" text="Sai Tailor" cursorCharacter="" initialDelay={900} />
    </div>
  </section>
)

export default Hero
