export default function Subscribe() {
  return (
    <form
      className="subscribe"
      aria-labelledby="subscribe-title"
      action="https://api.follow.it/subscription-form/SHNuNk14NElPRUpsYldRUEF6MWplRmh4K1FPZ0UyK0xlZHROb1Z0RTdOOTVLVmF5cU12NnNHcVhiYkNYQ2JvODhRL3JONlBUNHlLMzRpZVgweHBUL1pVbUlDZmczcFV0NWZGOERuQ1pud2M5NzRXejY5cCtTZHlVT3ZlNzYzNi98VC9UVVViYm1pSFZWdU1pWXdxNElzYUk2MkkwNEJYOXlxYmZ3aUtJaU1NST0=/8"
      method="post"
      target="_blank"
      rel="noopener"
    >
      <div className="subscribe-intro">
        <svg aria-hidden="true" width="54" height="46" viewBox="0 0 54 46">
          <rect x="3" y="3" width="48" height="40" fill="#ffbe8a" stroke="#ffbe8a" strokeWidth="5" strokeDasharray="4 2" />
          <circle cx="32" cy="17" r="7" fill="#fff6e8" />
          <path fill="#b95039" d="M7 27 18 16l10 10 7-5 12 8v10H7z" />
          <path fill="#54243a" d="m7 31 10-3 8 4 15-8 7 3v12H7z" />
          <path fill="none" stroke="#fff6e8" strokeWidth="1.5" d="M16 39c12-5 22-3 11-7s-5-6-5-6M7 7h40v32H7z" />
        </svg>
        <div>
          <h2 id="subscribe-title">New posts by email</h2>
          <p id="subscribe-info">
            Confirm via <a href="https://follow.it/">follow.it</a>. Unsubscribe anytime.
          </p>
        </div>
      </div>
      <div className="subscribe-fields">
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="Your email address"
          aria-label="Email address"
          aria-describedby="subscribe-info"
        />
        <button type="submit">Subscribe<span className="sr-only"> via follow.it in a new tab</span></button>
      </div>
    </form>
  );
}
