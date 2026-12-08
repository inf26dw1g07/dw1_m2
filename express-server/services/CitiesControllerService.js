/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db'); 

/**
* Create city
*
* city City 
* returns City
* */
const createCity = ({ city }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('INSERT INTO cities (name, country) VALUES(?, ?)', [city.name, city.country], (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          sql.query('SELECT * FROM cities WHERE id = ?', [res.insertId], (err2, res2) => {
            if (err2) {
              console.log(err2); 
              reject(err2); 
            }
            else {
              console.log(res2[0]); 
              resolve(Service.successResponse(res2[0])); 
            }
          }); 
        }
      }); 
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Delete city
*
* id Long 
* no response value expected for this operation
* */
const deleteCity = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM cities WHERE id = ?', [id], (err, res) => {
        if (err || !res.affectedRows) {
          console.log(err); 
          console.log(res); 
          reject(err || Service.rejectResponse('City not found', 404)); 
        }
        else {
          console.log(res); 
          resolve(Service.successResponse({deleted: id})); 
        }
      })
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Retrieve cities
*
* returns List
* */
const retrieveCities = () => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM cities', (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          console.log(res); 
          resolve(Service.successResponse(res)); 
        }
      })
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Retrieve city
*
* id Long 
* returns City
* */
const retrieveCity = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM cities WHERE id = ?', [id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          console.log(res[0]); 
          resolve(Service.successResponse(res[0])); 
        }
      }); 
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Update city
*
* id Long 
* city City 
* returns City
* */
const updateCity = ({ id, city }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('UPDATE cities SET name = ?, country = ? WHERE id = ?', [city.name, city.country, id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          sql.query('SELECT * FROM cities WHERE id = ?', [id], (err2, res2) => {
            if (err2) {
              console.log(err2); 
              reject(err2); 
            }
            else {
              console.log(res2[0]); 
              resolve(Service.successResponse(res2[0])); 
            }
          })
        }
      })
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  createCity,
  deleteCity,
  retrieveCities,
  retrieveCity,
  updateCity,
};
