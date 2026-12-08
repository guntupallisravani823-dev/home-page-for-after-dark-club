import { StarSky } from './star-sky'

export function Hero() {
  return (
    <div className="wrap hero">
      <StarSky />
      <div className="hero-copy">
        <h1>
          Look up. <span>There&rsquo;s plenty going on.</span>
        </h1>
        <p className="tagline">New stargazers welcome.</p>
      </div>

      <svg
        className="hero-art"
        viewBox="0 0 400 400"
        role="img"
        aria-label="Illustration of the Moon with craters, surrounded by stars"
      >
        <g fill="#FFB238">
          <path className="twinkle" d="M60 70l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" />
          <path className="twinkle d2" d="M345 60l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path className="twinkle d3" d="M340 320l7 18 18 7-18 7-7 18-7-18-18-7 18-7z" />
          <path className="twinkle d2" d="M45 300l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        </g>
        <g fill="#F3EEE4">
          <circle cx="120" cy="40" r="2.5" />
          <circle cx="290" cy="30" r="2" />
          <circle cx="380" cy="190" r="2.5" />
          <circle cx="20" cy="190" r="2" />
          <circle cx="200" cy="385" r="2.5" />
          <circle cx="110" cy="360" r="2" />
        </g>
        <circle cx="200" cy="200" r="130" fill="#FFB238" />
        <path d="M200 70a130 130 0 0 1 0 260a150 150 0 0 0 0-260z" fill="#0B1530" opacity=".18" />
        <g fill="#0B1530" opacity=".22">
          <circle cx="160" cy="150" r="26" />
          <circle cx="240" cy="130" r="14" />
          <circle cx="230" cy="230" r="34" />
          <circle cx="140" cy="250" r="16" />
          <circle cx="285" cy="195" r="10" />
          <circle cx="185" cy="300" r="11" />
        </g>
      </svg>
    </div>
  )
}
