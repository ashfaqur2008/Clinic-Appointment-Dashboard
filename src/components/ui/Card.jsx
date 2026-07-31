/**
 * Reusable Card surface — demonstrates the `children` prop.
 * Optional `title` / `count` render a standard card header row.
 */
const Card = ({ title, count, children, className = '' }) => (
  <section className={`card ${className}`.trim()}>
    {/* Conditional rendering with && — header only when a title is given */}
    {title && (
      <div className="card__header">
        <h2 className="card__title">{title}</h2>
        {count !== undefined && <span className="card__count">{count}</span>}
      </div>
    )}
    {children}
  </section>
);

export default Card;
