const pool = require("../db/connection");

exports.insertOrder = async (orderId, value, creationDate) => {
    return await pool.query(
        `INSERT INTO orders (order_id, value, creation_date)
        VALUES ($1,$2,$3)`,
        [orderId, value, creationDate]
    );
};

exports.insertItem = async (orderId, productId, quantity, price) => {
    return await pool.query(
        `INSERT INTO items (order_id, product_id, quantity, price)
        VALUES ($1,$2,$3,$4)`,
        [orderId, productId, quantity, price]
    );
};

exports.findOrderById = async (id) => {
    const order = await pool.query(
        `SELECT * FROM orders WHERE order_id=$1`,
        [id]
    );

    const items = await pool.query(
        `SELECT * FROM items WHERE order_id=$1`,
        [id]
    );

    return {
        order: order.rows[0],
        items: items.rows
    };
};

exports.findAllOrders = async () => {
    const orders = await pool.query(
        `SELECT * FROM orders`
    );

    return orders.rows;
};

exports.updateOrder = async (orderId, value, creationDate) => {
    return await pool.query(
        `UPDATE orders
        SET value=$1, creation_date=$2
        WHERE order_id=$3`,
        [value, creationDate, orderId]
    );
};

exports.deleteItemsByOrderId = async (orderId) => {
    return await pool.query(
        `DELETE FROM items WHERE order_id=$1`,
        [orderId]
    );
};

exports.deleteOrder = async (orderId) => {
    return await pool.query(
        `DELETE FROM orders WHERE order_id=$1`,
        [orderId]
    );
};