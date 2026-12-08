export function WhatWeDo() {
  return (
    <section aria-labelledby="what">
      <div className="wrap">
        <span className="label" id="what">
          What we do
        </span>
        <p className="lead">
          We meet to find <em>planets, constellations</em> and the Moon&rsquo;s craters. Beginners
          are welcome, and no telescope is needed.
        </p>

        <div className="cards">
          <article className="card">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path
                d="M32 6l6.5 19.5L58 32l-19.5 6.5L32 58l-6.5-19.5L6 32l19.5-6.5z"
                fill="#FFB238"
              />
            </svg>
            <h3>Spot</h3>
            <p>Learn to find bright stars and planets.</p>
          </article>
          <article className="card">
            <svg
              viewBox="0 0 64 64"
              aria-hidden="true"
              fill="none"
              stroke="#FFB238"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="28" cy="30" r="20" />
              <circle cx="22" cy="24" r="4" />
              <circle cx="33" cy="36" r="6" />
              <path d="M44 54l12-12 4 4-12 12h-4z" />
            </svg>
            <h3>Sketch</h3>
            <p>Draw what you see on the Moon.</p>
          </article>
          <article className="card">
            <svg
              viewBox="0 0 64 64"
              aria-hidden="true"
              fill="none"
              stroke="#FFB238"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 14h34v22H22l-10 8v-8H8z" />
              <path d="M42 24h14v20h-4v8l-10-8H28v-8" />
              <path d="M25 19l2 5 5 1-5 2-2 5-2-5-5-2 5-1z" fill="#FFB238" stroke="none" />
            </svg>
            <h3>Share</h3>
            <p>Swap observations with the group.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
