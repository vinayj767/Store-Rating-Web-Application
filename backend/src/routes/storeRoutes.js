const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const ratingController = require('../controllers/ratingController');
const { auth, adminOrStoreOwner, adminOnly } = require('../middleware/authMiddleware');
const { validateRating } = require('../middleware/validationMiddleware');

/**
 * @swagger
 * tags:
 *   name: Stores
 *   description: Store management endpoints
 */

/**
 * @swagger
 * /stores:
 *   get:
 *     summary: Get all stores with filtering/sorting
 *     tags: [Stores]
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
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of stores
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 stores:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Store'
 *                 pagination:
 *                   type: object
 *       401:
 *         description: No token, authorization denied
 *       500:
 *         description: Server error
 */
router.get('/', storeController.getAllStores);

/**
 * @swagger
 * /stores/{id}:
 *   get:
 *     summary: Get store by ID
 *     tags: [Stores]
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
 *         description: Store found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Store'
 *       401:
 *         description: No token, authorization denied
 *       404:
 *         description: Store not found
 *       500:
 *         description: Server error
 */
router.get('/:id', storeController.getStoreById);

/**
 * @swagger
 * /stores:
 *   post:
 *     summary: Create store
 *     tags: [Stores]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 60
 *               email:
 *                 type: string
 *                 format: email
 *               address:
 *                 type: string
 *                 maxLength: 400
 *               owner_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Store created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Store'
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin or store owner only.
 *       500:
 *         description: Server error
 */
router.post('/', auth, adminOrStoreOwner, storeController.createStore);

/**
 * @swagger
 * /stores/{id}:
 *   put:
 *     summary: Update store
 *     tags: [Stores]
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
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 60
 *               email:
 *                 type: string
 *                 format: email
 *               address:
 *                 type: string
 *                 maxLength: 400
 *     responses:
 *       200:
 *         description: Store updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Store'
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Store not found
 *       500:
 *         description: Server error
 */
router.put('/:id', auth, adminOrStoreOwner, storeController.updateStore);

/**
 * @swagger
 * /stores/{id}:
 *   delete:
 *     summary: Delete store
 *     tags: [Stores]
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
 *         description: Store deleted successfully
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin only.
 *       404:
 *         description: Store not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', auth, adminOnly, storeController.deleteStore);

// Store ratings routes
router.get('/:id/ratings', auth, ratingController.getRatingsByStore);
router.post('/:id/ratings', auth, validateRating, ratingController.createOrUpdateRating);

module.exports = router;