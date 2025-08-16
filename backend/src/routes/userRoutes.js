const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const ratingController = require('../controllers/ratingController');
const { auth, adminOnly } = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints (Admin only)
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users with filtering/sorting
 *     tags: [Users]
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
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 pagination:
 *                   type: object
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin only.
 *       500:
 *         description: Server error
 */
// Apply auth middleware to all routes
router.use(auth);

// Admin only routes
router.get('/', adminOnly, userController.getAllUsers);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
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
 *         description: User found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin only.
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get('/:id', adminOnly, userController.getUserById);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user
 *     tags: [Users]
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
 *               role:
 *                 type: string
 *                 enum: [admin, user, store_owner]
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin only.
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.put('/:id', adminOnly, userController.updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user
 *     tags: [Users]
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
 *         description: User deleted successfully
 *       401:
 *         description: No token, authorization denied
 *       403:
 *         description: Access denied. Admin only.
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', adminOnly, userController.deleteUser);

/**
 * @swagger
 * /users/{id}/ratings:
 *   get:
 *     summary: Get ratings by user
 *     tags: [Users]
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
 *         description: List of ratings by user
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
router.get('/:id/ratings', auth, ratingController.getRatingsByUser);

module.exports = router;