import { render, remove } from './framework/render.js';
import FilterPresenter from './presenter/filter-presenter.js';
import BoardPresenter from './presenter/board-presenter.js';
import TripInfoPresenter from './presenter/trip-info-presenter.js';
import OffersModel from './model/offers-model.js';
import DestinationsModel from './model/destinations-model.js';
import PointsModel from './model/points-model.js';
import FilterModel from './model/filter-model.js';
import PointsApiService from './points-api-service.js';
import LoadingView from './view/loading-view.js';
import LoadingErrorView from './view/loading-error-view.js';

const END_POINT = 'https://24.objects.htmlacademy.pro/big-trip';
const token = Array.from(crypto.getRandomValues(new Uint8Array(8)), (byte) =>
  byte.toString(16).padStart(2, '0'),
).join('');
const authorization = `Basic ${token}`;
const pointsApiService = new PointsApiService(END_POINT, authorization);

const tripMainElement = document.querySelector('.trip-main');
const filterContainerElement = document.querySelector('.trip-controls__filters');
const tripEventsElement = document.querySelector('.trip-events');

const offersModel = new OffersModel();
const destinationsModel = new DestinationsModel();
const pointsModel = new PointsModel(pointsApiService);
const filterModel = new FilterModel();

const tripInfoPresenter = new TripInfoPresenter({
  tripContainer: tripMainElement,
  pointsModel,
  destinationsModel,
  offersModel,
});

const newEventButtonElement = document.querySelector('.trip-main__event-add-btn');

const boardPresenter = new BoardPresenter({
  boardContainer: tripEventsElement,
  offersModel,
  destinationsModel,
  pointsModel,
  filterModel,
  onNewPointFormToggle: (isOpen) => {
    newEventButtonElement.disabled = isOpen;
  },
});

const filterPresenter = new FilterPresenter({
  filterContainer: filterContainerElement,
  pointsModel,
  filterModel,
});

async function init() {
  const loadingView = new LoadingView();
  let isLoadingFailed = false;

  newEventButtonElement.disabled = true;
  render(loadingView, tripEventsElement);

  try {
    const [points, destinations, offers] = await Promise.all([
      pointsApiService.points,
      pointsApiService.destinations,
      pointsApiService.offers,
    ]);

    destinationsModel.destinations = destinations;
    offersModel.offers = offers;
    pointsModel.points = points;
    newEventButtonElement.disabled = false;
  } catch {
    isLoadingFailed = true;
  } finally {
    remove(loadingView);
  }

  filterPresenter.init();

  if (isLoadingFailed) {
    render(new LoadingErrorView(), tripEventsElement);
    return;
  }

  tripInfoPresenter.init();
  boardPresenter.init();
}

newEventButtonElement.addEventListener('click', () => {
  boardPresenter.openNewPoint();
});

init();
