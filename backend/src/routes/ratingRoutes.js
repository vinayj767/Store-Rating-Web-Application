const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { auth } = require('../middleware/authMiddleware');
const { validateRating } = require('../middleware/validationMiddleware');

/**
 * @swagger
 * tags:
 *   name: Ratings
 *   description: Rating management endpoints
 */

/**
 * @swagger
 * /ratings:
 *   get:
 *     summary: Get all ratings (Admin only)
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           default: created_at
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *     responses:
 *       200:
 *         description: List of ratings
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ratings:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Rating'
 *                 pagination:
 *                   type: object
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin only.
 *       500:
 *         description: Server error
 */
router.get('/', auth, ratingController.getAllRatings);

/**
 * @swagger
 * /stores/{storeId}/ratings:
 *   get:
 *     summary: Get ratings for a store
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: storeId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of ratings for the store
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Rating'
 *       401:
 *         description: No token, authorization denied
 *       500:
 *         description: Server error
 */
router.get('/stores/:storeId/ratings', auth, ratingController.getRatingsByStore);

/**
 * @swagger
 * /stores/{storeId}/ratings:
 *   post:
 *     summary: Create/update rating for a store
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: storeId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating_value
 *             properties:
 *               rating_value:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *     responses:
 *       201:
 *         description: Rating created/updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rating'
 *       401:
 *         description: No token, authorization denied
 *       500:
 *         description: Server error
 */
router.post('/stores/:storeId/ratings', auth, validateRating, ratingController.createOrUpdateRating);

/**
 * @swagger
 * /ratings/{id}:
 *   put:
 *     summary: Update rating
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating_value
 *             properties:
 *               rating_value:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *     responses:
 *       200:
 *         description: Rating updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rating'
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Rating not found
 *       500:
 *         description: Server error
 */
router.put('/:id', auth, validateRating, ratingController.updateRating);

/**
 * @swagger
 * /ratings/{id}:
 *   delete:
 *     summary: Delete rating
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rating deleted successfully
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Rating not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', auth, ratingController.deleteRating);

module.exports = router;