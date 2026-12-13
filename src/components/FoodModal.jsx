import { useEffect } from 'react';

function FoodModal({ food, onClose, onNavigate }) {
  useEffect(() => {
    if (!food) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && onNavigate) {
        onNavigate(1);
      } else if (event.key === 'ArrowLeft' && onNavigate) {
        onNavigate(-1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [food, onClose, onNavigate]);

  if (!food) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close dish details"
          onClick={onClose}
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div className="modal-media">
          <img src={food.image} alt={food.alt} />
          <span className="modal-badge">
            {food.number} &middot; {food.category}
          </span>
        </div>

        <div className="modal-body">
          <p className="eyebrow">FAMOUS KOREAN DISH</p>
          <h2 id="food-modal-title">{food.name}</h2>
          <p className="modal-description">{food.description}</p>

          <dl className="modal-facts">
            <div>
              <dt>Flavor Profile</dt>
              <dd>{food.flavorProfile}</dd>
            </div>
            <div>
              <dt>Key Ingredients</dt>
              <dd>{food.keyIngredients}</dd>
            </div>
            <div>
              <dt>Dining Context</dt>
              <dd>{food.servingContext}</dd>
            </div>
          </dl>

          <div className="modal-actions">
            {onNavigate && (
              <div className="modal-nav-group">
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => onNavigate(-1)}
                >
                  Previous Dish
                </button>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => onNavigate(1)}
                >
                  Next Dish
                </button>
              </div>
            )}
            <button
              type="button"
              className="btn btn-primary"
              onClick={onClose}
            >
              Back to Dishes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodModal;
