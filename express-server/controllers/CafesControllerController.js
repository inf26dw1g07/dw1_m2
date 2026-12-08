/**
 * The CafesControllerController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/CafesControllerService');
const createCafe = async (request, response) => {
  await Controller.handleRequest(request, response, service.createCafe);
};

const deleteCafe = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteCafe);
};

const retrieveCafe = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveCafe);
};

const retrieveCafes = async (request, response) => {
  await Controller.handleRequest(request, response, service.retrieveCafes);
};

const updateCafe = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateCafe);
};


module.exports = {
  createCafe,
  deleteCafe,
  retrieveCafe,
  retrieveCafes,
  updateCafe,
};
