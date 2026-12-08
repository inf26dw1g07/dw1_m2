/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db'); 

/**
* Create user
*
* user User 
* returns User
* */
const createUser = ({ user }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('INSERT INTO users (username, email, created_at) VALUES(?, ?, ?)', [user.username, user.email, user.created_at], (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          sql.query('SELECT * FROM users WHERE id = ?', [res.insertId], (err2, res2) => {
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
* Delete user
*
* id Long 
* no response value expected for this operation
* */
const deleteUser = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM users WHERE id = ?', [id], (err, res) => {
        if (err || !res.affectedRows) {
          console.log(err); 
          console.log(res); 
          reject(err || Service.rejectResponse('User not found', 404)); 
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
* Retrieve user
*
* id Long 
* returns User
* */
const retrieveUser = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM users WHERE id = ?', [id], (err, res) => {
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
* Retrieve users
*
* cafeUnderscoreid Long  (optional)
* returns List
* */
const retrieveUsers = ({ cafe_id }) => new Promise(
  async (resolve, reject) => {
    try {
      let query = 'SELECT * FROM users'; 
      const params = []; 
      
      if (cafe_id !== undefined) {
        query = 'SELECT DISTINCT users.id, users.username, users.email, users.created_at FROM users JOIN reviews ON users.id = reviews.user_id WHERE cafe_id = ?'; 
        params.push(cafe_id); 
      }

      sql.query(query, params, (err, res) => {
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
* Update user
*
* id Long 
* user User 
* returns User
* */
const updateUser = ({ id, user }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('UPDATE users SET username = ?, email = ?, created_at = ? WHERE id = ?', [user.username, user.email, user.created_at, id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(err); 
        }
        else {
          sql.query('SELECT * FROM users WHERE id = ?', [id], (err2, res2) => {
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
  createUser,
  deleteUser,
  retrieveUser,
  retrieveUsers,
  updateUser,
};
