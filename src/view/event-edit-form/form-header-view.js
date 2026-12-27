import { ButtonText } from '../../const.js';
import { humanizeFormDate } from '../../utils/utils.js';
import he from 'he';

const EVENT_TYPES = [
  'taxi', 'bus', 'train', 'ship', 'drive', 'flight', 'check-in', 'sightseeing', 'restaurant',
];

function createTypeItemTemplate(eventType, type) {
  const label = eventType.charAt(0).toUpperCase() + eventType.slice(1);

  return `
    <div class="event__type-item">
      <input id="event-type-${eventType}-1" class="event__type-input  visually-hidden" type="radio"
        name="event-type" value="${eventType}" ${type === eventType ? 'checked' : ''}>
      <label class="event__type-label  event__type-label--${eventType}" for="event-type-${eventType}-1">${label}</label>
    </div>
  `;
}

function createDestinationTemplate(destination) {
  return `<option value="${he.encode(destination.name)}"></option>`;
}

function createTypeTemplate(type) {
  return `
    <div class="event__type-wrapper">
      <label class="event__type  event__type-btn" for="event-type-toggle-1">
        <span class="visually-hidden">Choose event type</span>
        <img class="event__type-icon" width="17" height="17" src="img/icons/${encodeURIComponent(type)}.png" alt="Event type icon">
      </label>
      <input class="event__type-toggle  visually-hidden" id="event-type-toggle-1" type="checkbox">

      <div class="event__type-list">
        <fieldset class="event__type-group">
          <legend class="visually-hidden">Event type</legend>

          ${EVENT_TYPES.map((eventType) => createTypeItemTemplate(eventType, type)).join('')}
        </fieldset>
      </div>
    </div>
  `;
}

function createDestinationFieldTemplate(type, destination, destinations) {
  const destinationName = destination?.name ?? '';
  const destinationsTemplate = destinations.map(createDestinationTemplate).join('');

  return `
    <div class="event__field-group  event__field-group--destination">
      <label class="event__label  event__type-output" for="event-destination-1">
        ${he.encode(type)}
      </label>
      <input class="event__input  event__input--destination" id="event-destination-1" type="text" name="event-destination" value="${he.encode(destinationName)}" list="destination-list-1" autocomplete="off">
      <datalist id="destination-list-1">
        ${destinationsTemplate}
      </datalist>
    </div>
  `;
}

function createDatesTemplate(dateFrom, dateTo) {
  const startDate = humanizeFormDate(dateFrom);
  const endDate = humanizeFormDate(dateTo);

  return `
    <div class="event__field-group  event__field-group--time">
      <label class="visually-hidden" for="event-start-time-1">From</label>
      <input class="event__input  event__input--time" id="event-start-time-1" type="text" name="event-start-time" value="${he.encode(startDate)}">
        &mdash;
      <label class="visually-hidden" for="event-end-time-1">To</label>
      <input class="event__input  event__input--time" id="event-end-time-1" type="text" name="event-end-time" value="${he.encode(endDate)}">
    </div>
  `;
}

function createPriceTemplate(basePrice) {
  return `
    <div class="event__field-group  event__field-group--price">
      <label class="event__label" for="event-price-1">
        <span class="visually-hidden">Price</span>
          &euro;
      </label>
      <input class="event__input  event__input--price" id="event-price-1" type="text" name="event-price" value="${he.encode(String(basePrice))}">
    </div>
  `;
}

function createButtonsTemplate(isNew) {
  return `
    <button class="event__save-btn  btn  btn--blue" type="submit">${ButtonText.SAVE}</button>
    <button class="event__reset-btn" type="reset">${isNew ? ButtonText.CANCEL : ButtonText.DELETE}</button>
      ${isNew ? '' : `
        <button class="event__rollup-btn" type="button">
          <span class="visually-hidden">Open event</span>
        </button>
      `}
  `;
}

export function createFormHeaderTemplate(point, destination, destinations = [], isNew = false) {
  const { type = 'flight', dateFrom, dateTo, basePrice = '' } = point;

  return `
    <header class="event__header">
      ${createTypeTemplate(type)}
      ${createDestinationFieldTemplate(type, destination, destinations)}
      ${createDatesTemplate(dateFrom, dateTo)}
      ${createPriceTemplate(basePrice)}
      ${createButtonsTemplate(isNew)}
    </header>
  `;
}
