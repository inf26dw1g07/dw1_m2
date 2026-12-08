/**
 * The CitiesControllerController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/CitiesControllerService');
const createCity = async (request, response) => {
  await Controller.handleRequest(request, response, service.createCity);
};

const deleteCity = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteCity);
};

const retrieveCities = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveCities);
};

const retrieveCity = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveCity);
};

const updateCity = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateCity);
};


module.exports = {
  createCity,
  deleteCity,
  retrieveCities,
  retrieveCity,
  updateCity,
};
