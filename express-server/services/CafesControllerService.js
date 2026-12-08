/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db'); 

/**
* Create cafe
*
* cafe Cafe 
* returns Cafe
* */
const createCafe = ({ cafe }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('INSERT INTO cafes (name, address, laptop_friendly, serves_food, city_id) VALUES (?, ?, ?, ?, ?)', [cafe.name, cafe.address, cafe.laptop_friendly, cafe.serves_food, cafe.city_id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(Service.rejectResponse(err.sqlMessage || 'Database error', 400));
        }
        else {
          sql.query('SELECT * FROM cafes WHERE id = ?', [res.insertId], (err2, res2) => {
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
/**
* Delete cafe
*
* id Long 
* no response value expected for this operation
* */
const deleteCafe = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM cafes WHERE id = ?', [id], (err, res) => {
        if (err || !res.affectedRows) {
          console.log(err); 
          console.log(res); 
          reject(err || Service.rejectResponse('Cafe not found', 404)); 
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
* Retrieve cafe
*
* id Long 
* returns Cafe
* */
const retrieveCafe = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM cafes WHERE id = ?', [id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          console.log(res[0]); 
          resolve(Service.successResponse(res[0])); 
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
* Retrieve cafes
*
* cityUnderscoreid Long  (optional)
* laptopUnderscorefriendly Boolean  (optional)
* servesUnderscorefood Boolean  (optional)
* userUnderscoreid Long  (optional)
* returns List
* */
const retrieveCafes = ({ city_id, laptop_friendly, serves_food, user_id }) => new Promise(
  async (resolve, reject) => {
    try {
      let query = 'SELECT DISTINCT cafes.* FROM cafes'; 
      const params = []; 

      if (user_id !== undefined) {
        query += ' JOIN reviews ON cafes.id = reviews.cafe_id'; 
      }

      query += ' WHERE 1=1'; 

      if (city_id !== undefined) {
        query += ' AND city_id = ?'; 
        params.push(city_id); 
      }

      if (laptop_friendly !== undefined) {
        query += ' AND laptop_friendly = ?'; 
        params.push(laptop_friendly); 
      }

      if (serves_food !== undefined) {
        query += ' AND serves_food = ?'; 
        params.push(serves_food); 
      }

      if (user_id !== undefined) {
        query += ' AND user_id = ?'; 
        params.push(user_id); 
      }

      sql.query(query, params, (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          console.log(res); 
          resolve(Service.successResponse(res))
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
* Update cafe
*
* id Long 
* cafe Cafe 
* returns Cafe
* */
const updateCafe = ({ id, cafe }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('UPDATE cafes SET name = ?, address = ?, laptop_friendly = ?, serves_food = ?, city_id = ? WHERE id = ?', [cafe.name, cafe.address, cafe.laptop_friendly, cafe.serves_food, cafe.city_id, id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(Service.rejectResponse(err.sqlMessage || 'Database error', 400));
        }
        else {
          sql.query('SELECT * FROM cafes WHERE id = ?', [id], (err2, res2) => {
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
  createCafe,
  deleteCafe,
  retrieveCafe,
  retrieveCafes,
  updateCafe,
};
