/**
 * The ReviewsControllerController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/ReviewsControllerService');
const createReview = async (request, response) => {
  await Controller.handleRequest(request, response, service.createReview);
};

const deleteReview = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteReview);
};

const retrieveReview = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveReview);
};

const retrieveReviews = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveReviews);
};

const updateReview = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateReview);
};


module.exports = {
  createReview,
  deleteReview,
  retrieveReview,
  retrieveReviews,
  updateReview,
};
