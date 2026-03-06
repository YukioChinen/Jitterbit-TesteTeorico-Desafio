const repository = require("../repositories/orderRepository");

exports.createOrder = async (data) => {
    const { numeroPedido, valorTotal, dataCriacao, items } = data;
    const orderId = numeroPedido.split("-")[0];

    await repository.insertOrder(
        orderId,
        valorTotal,
        dataCriacao
    );

    for (const item of items) {
        await repository.insertItem(
        orderId,
        parseInt(item.idItem),
        item.quantidadeItem,
        item.valorItem
        );
    }

    return orderId;
};

exports.getOrder = async (id) => {
    const result = await repository.findOrderById(id);

    if (!result.order) {
    throw new Error("Pedido não encontrado");
    }

    return {
        orderId: result.order.order_id,
        value: result.order.value,
        creationDate: result.order.creation_date,
        items: result.items.map(i => ({
            productId: i.product_id,
            quantity: i.quantity,
            price: i.price
        }))
    };
};

exports.listOrders = async () => {
    return await repository.findAllOrders();
};

exports.updateOrder = async (id, data) => {
    const { valorTotal, dataCriacao, items } = data;

    await repository.updateOrder(id, valorTotal, dataCriacao);
    await repository.deleteItemsByOrderId(id);

    for (const item of items) {

    await repository.insertItem(
        id,
        parseInt(item.idItem),
        item.quantidadeItem,
        item.valorItem
    );
    }

    return id;
};

exports.deleteOrder = async (id) => {
    await repository.deleteItemsByOrderId(id);
    await repository.deleteOrder(id);
};