/* eslint-disable no-unused-vars */
const Service = require('./Service');
const sql = require('../utils/db'); 

/**
* Create review
*
* review Review 
* returns Review
* */
const createReview = ({ review }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('INSERT INTO reviews (user_id, cafe_id, rating, comment, review_date) VALUES (?, ?, ?, ?, ?)', [review.user_id, review.cafe_id, review.rating, review.comment, review.review_date], (err, res) => {
        if (err) {
          console.log(err); 
          reject(Service.rejectResponse(err.sqlMessage || 'Database error', 400));
        }
        else {
          sql.query('SELECT * FROM reviews WHERE id = ?', [res.insertId], (err2, res2) => {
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
* Delete review
*
* id Long 
* no response value expected for this operation
* */
const deleteReview = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('DELETE FROM reviews WHERE id = ?', [id], (err, res) => {
        if (err || !res.affectedRows) {
          console.log(err); 
          console.log(res); 
          reject(err || Service.rejectResponse('Review not found', 404))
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
* Retrieve review
*
* id Long 
* returns Review
* */
const retrieveReview = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('SELECT * FROM reviews WHERE id = ?', [id], (err, res) => {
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
* Retrieve reviews
*
* rating Long  (optional)
* cafeUnderscoreid Long  (optional)
* returns List
* */
const retrieveReviews = ({ rating, cafe_id }) => new Promise(
  async (resolve, reject) => {
    try {
      let query = 'SELECT * FROM reviews WHERE 1=1'; 
      const params = []; 

      if (rating !== undefined) {
        query += ' AND rating = ?'; 
        params.push(rating); 
      }

      if (cafe_id !== undefined) {
        query += ' AND cafe_id = ?'; 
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
* Update review
*
* id Long 
* review Review 
* returns Review
* */
const updateReview = ({ id, review }) => new Promise(
  async (resolve, reject) => {
    try {
      sql.query('UPDATE reviews SET user_id = ?, cafe_id = ?, rating = ?, comment = ?, review_date = ? WHERE id = ?', [review.user_id, review.cafe_id, review.rating, review.comment, review.review_date, id], (err, res) => {
        if (err) {
          console.log(err); 
          reject(Service.rejectResponse(err.sqlMessage || 'Database error', 400));
        }
        else {
          sql.query('SELECT * FROM reviews WHERE id = ?', [id], (err2, res2) => {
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
  createReview,
  deleteReview,
  retrieveReview,
  retrieveReviews,
  updateReview,
};
