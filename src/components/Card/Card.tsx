import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardType = "default" | "map" | "sleep" | "reservation" | "reservationConfirmation" | "discount";

export interface PriceDetail {
  label: string;
  amount: string;
  discount?: boolean;
}

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: cardType — Default, Map, Sleep, Reservation, Reservation Confirmation, Discount */
  cardType?: CardType;
  /** Image URL. When omitted, a gray placeholder is shown. */
  image?: string;
  /** Accessible alt text for the image. */
  imageAlt?: string;
  /** Primary location text (e.g. "Groveland, California"). */
  location?: string;
  /** Secondary text (e.g. "Yosemite National Park" or "2 single beds"). */
  subtitle?: string;
  /** Date range text (e.g. "Oct 23 – 28"). */
  dates?: string;
  /** Price text (e.g. "$289 night"). */
  price?: string;
  /** Original price for discount cards (e.g. "$289"). */
  originalPrice?: string;
  /** Total price for discount cards (e.g. "$120 total"). */
  totalPrice?: string;
  /** Rating number (e.g. 4.91). */
  rating?: number;
  /** Review count (e.g. "337 reviews" or "(484)"). */
  reviewCount?: string;
  /** Whether the host is a Superhost. */
  superhost?: boolean;
  /** Whether the favorite (heart) is active. */
  favorited?: boolean;
  /** Called when the heart button is clicked. */
  onFavorite?: () => void;
  /** Called when the close button is clicked (Map Card only). */
  onClose?: () => void;
  /** Called when the Reserve button is clicked (Reservation Card only). */
  onReserve?: () => void;
  /** Check-in date text (Reservation Card). */
  checkIn?: string;
  /** Check-out date text (Reservation Card). */
  checkOut?: string;
  /** Guest count text (Reservation Card). */
  guests?: string;
  /** Price breakdown details (Reservation/Confirmation Cards). */
  priceDetails?: PriceDetail[];
  /** Total amount text (Reservation/Confirmation Cards). */
  totalAmount?: string;
  /** Number of pagination dots. */
  dots?: number;
  children?: ReactNode;
}

/**
 * A card that displays stay-listing information.
 *
 * Three variants from the Airbnb UI Kit:
 * - **default**: full card with image, heart, location/dates/price, rating, pagination dots.
 * - **map**: compact card with image, white bottom panel, elevation shadow.
 * - **sleep**: minimal card with image, title, subtitle.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    cardType = "default",
    image,
    imageAlt = "",
    location,
    subtitle,
    dates,
    price,
    originalPrice,
    totalPrice,
    rating,
    reviewCount,
    superhost = false,
    favorited = false,
    onFavorite,
    onClose,
    onReserve,
    checkIn,
    checkOut,
    guests,
    priceDetails,
    totalAmount,
    dots = 5,
    className,
    children,
    ...rest
  },
  ref,
) {
  const [liked, setLiked] = useState(favorited);
  const toggleLike = () => {
    setLiked((v) => !v);
    onFavorite?.();
  };

  const classes = [
    "ds-card",
    `ds-card--${cardType}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {/* Image area */}
      <div className="ds-card__image-wrap">
        {image ? (
          <img className="ds-card__image" src={image} alt={imageAlt} />
        ) : (
          <div className="ds-card__image ds-card__image--placeholder" aria-hidden />
        )}
        {(cardType === "default" || cardType === "map" || cardType === "discount") && (
          <button
            type="button"
            className="ds-card__heart"
            aria-label={liked ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={liked}
            onClick={toggleLike}
          >
            {liked ? (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="#FF385C" aria-hidden focusable="false">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" aria-hidden focusable="false">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
          </button>
        )}
        {cardType === "map" && (
          <button
            type="button"
            className="ds-card__close"
            aria-label="Close"
            onClick={onClose}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden focusable="false">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
        {cardType === "discount" && superhost && (
          <div className="ds-card__superhost-badge">
            <span>Superhost</span>
          </div>
        )}
        {dots > 0 && (cardType === "default" || cardType === "map" || cardType === "discount") && (
          <div className="ds-card__dots" aria-hidden>
            {Array.from({ length: dots }, (_, i) => (
              <span key={i} className={`ds-card__dot${i === 0 ? " ds-card__dot--active" : ""}`} />
            ))}
          </div>
        )}
      </div>

      {/* Default Card content */}
      {cardType === "default" && (
        <div className="ds-card__content">
          <div className="ds-card__info">
            {location && <p className="ds-card__location">{location}</p>}
            {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          <div className="ds-card__footer">
            {price && <p className="ds-card__price">{price}</p>}
            {rating !== undefined && (
              <div className="ds-card__rating">
                <svg viewBox="0 0 16 16" width="16" height="16" fill="#222222" aria-hidden focusable="false">
                  <path d="M8 0l2.47 4.94L16 5.74l-4 3.9.94 5.5L8 12.77l-4.94 2.37.94-5.5-4-3.9 5.53-.8z" />
                </svg>
                <span>{rating}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Map Card content */}
      {cardType === "map" && (
        <div className="ds-card__map-content">
          <div className="ds-card__map-info">
            {location && <p className="ds-card__location">{location}</p>}
            <div className="ds-card__map-price-row">
              {price && <p className="ds-card__price">{price}</p>}
              {dates && <span className="ds-card__map-dates">{dates}</span>}
            </div>
          </div>
          {rating !== undefined && (
            <div className="ds-card__rating">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="#222222" aria-hidden focusable="false">
                <path d="M8 0l2.47 4.94L16 5.74l-4 3.9.94 5.5L8 12.77l-4.94 2.37.94-5.5-4-3.9 5.53-.8z" />
              </svg>
              <span>{rating}</span>
            </div>
          )}
        </div>
      )}

      {/* Sleep Card content */}
      {cardType === "sleep" && (
        <div className="ds-card__sleep-content">
          {location && <p className="ds-card__sleep-title">{location}</p>}
          {subtitle && <p className="ds-card__sleep-subtitle">{subtitle}</p>}
        </div>
      )}

      {/* Discount Card content */}
      {cardType === "discount" && (
        <div className="ds-card__content">
          <div className="ds-card__info">
            {location && <p className="ds-card__location">{location}</p>}
            {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
          <div className="ds-card__footer">
            <div className="ds-card__price-group">
              {originalPrice && <span className="ds-card__original-price">{originalPrice}</span>}
              {price && <span className="ds-card__price">{price}</span>}
              {totalPrice && <span className="ds-card__total-price">{totalPrice}</span>}
            </div>
            {rating !== undefined && (
              <div className="ds-card__rating">
                <svg viewBox="0 0 16 16" width="16" height="16" fill="#222222" aria-hidden focusable="false">
                  <path d="M8 0l2.47 4.94L16 5.74l-4 3.9.94 5.5L8 12.77l-4.94 2.37.94-5.5-4-3.9 5.53-.8z" />
                </svg>
                <span>{rating}</span>
                {reviewCount && <span className="ds-card__review-count">{reviewCount}</span>}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reservation Card content */}
      {cardType === "reservation" && (
        <div className="ds-card__reservation-content">
          <div className="ds-card__reservation-header">
            {originalPrice && <span className="ds-card__original-price-large">{originalPrice}</span>}
            {price && <span className="ds-card__price-large">{price}</span>}
            <span className="ds-card__price-unit">night</span>
            {rating !== undefined && (
              <div className="ds-card__rating">
                <svg viewBox="0 0 16 16" width="16" height="16" fill="#222222" aria-hidden focusable="false">
                  <path d="M8 0l2.47 4.94L16 5.74l-4 3.9.94 5.5L8 12.77l-4.94 2.37.94-5.5-4-3.9 5.53-.8z" />
                </svg>
                <span>{rating}</span>
                {reviewCount && <span className="ds-card__review-count">· {reviewCount}</span>}
              </div>
            )}
          </div>

          <div className="ds-card__reservation-dates">
            <div className="ds-card__date-box">
              <span className="ds-card__date-label">CHECK-IN</span>
              <span className="ds-card__date-value">{checkIn}</span>
            </div>
            <div className="ds-card__date-box">
              <span className="ds-card__date-label">CHECKOUT</span>
              <span className="ds-card__date-value">{checkOut}</span>
            </div>
            <div className="ds-card__guests-box">
              <span className="ds-card__date-label">GUESTS</span>
              <span className="ds-card__date-value">{guests}</span>
            </div>
          </div>

          <button
            type="button"
            className="ds-card__reserve-button"
            onClick={onReserve}
          >
            Reserve
          </button>

          <p className="ds-card__reservation-note">You won't be charged yet</p>

          {priceDetails && (
            <div className="ds-card__price-details">
              {priceDetails.map((detail, i) => (
                <div key={i} className="ds-card__price-row">
                  <span className={`ds-card__price-label${detail.discount ? " ds-card__price-label--underline" : ""}`}>{detail.label}</span>
                  <span className={`ds-card__price-amount${detail.discount ? " ds-card__price-amount--discount" : ""}`}>{detail.amount}</span>
                </div>
              ))}
            </div>
          )}

          <div className="ds-card__price-total">
            <span className="ds-card__price-total-label">Total before taxes</span>
            <span className="ds-card__price-total-amount">{totalAmount}</span>
          </div>
        </div>
      )}

      {/* Reservation Confirmation Card content */}
      {cardType === "reservationConfirmation" && (
        <div className="ds-card__confirmation-content">
          <div className="ds-card__confirmation-header">
            {image ? (
              <img className="ds-card__confirmation-image" src={image} alt={imageAlt} />
            ) : (
              <div className="ds-card__confirmation-image ds-card__image--placeholder" aria-hidden />
            )}
            <div className="ds-card__confirmation-info">
              {subtitle && <p className="ds-card__confirmation-subtitle">{subtitle}</p>}
              {location && <p className="ds-card__confirmation-title">{location}</p>}
              <div className="ds-card__confirmation-meta">
                {rating !== undefined && (
                  <div className="ds-card__rating">
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="#222222" aria-hidden focusable="false">
                      <path d="M8 0l2.47 4.94L16 5.74l-4 3.9.94 5.5L8 12.77l-4.94 2.37.94-5.5-4-3.9 5.53-.8z" />
                    </svg>
                    <span>{rating}</span>
                    {reviewCount && <span className="ds-card__review-count">({reviewCount})</span>}
                  </div>
                )}
                {superhost && (
                  <div className="ds-card__superhost-inline">
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="#222222" aria-hidden focusable="false">
                      <path d="M8 0l2.47 4.94L16 5.74l-4 3.9.94 5.5L8 12.77l-4.94 2.37.94-5.5-4-3.9 5.53-.8z" />
                    </svg>
                    <span>Superhost</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ds-card__aircover">
            <span>Your booking is protected by </span>
            <strong>aircover</strong>
          </div>

          <h3 className="ds-card__price-details-title">Price details</h3>

          {priceDetails && (
            <div className="ds-card__price-details">
              {priceDetails.map((detail, i) => (
                <div key={i} className="ds-card__price-row">
                  <span className="ds-card__price-label--underline">{detail.label}</span>
                  <span className="ds-card__price-amount">{detail.amount}</span>
                </div>
              ))}
            </div>
          )}

          <div className="ds-card__price-total">
            <span className="ds-card__price-total-label">Total (USD)</span>
            <span className="ds-card__price-total-amount">{totalAmount}</span>
          </div>
        </div>
      )}

      {children}
    </div>
  );
});
