const service = require("../services/orderService");

exports.createOrder = async (req, res) => {
    try {
        const orderId = await service.createOrder(req.body);

        res.status(201).json({
            message: "Pedido criado",
            orderId: orderId
        });
    } catch (error) {
    console.error(error);
    res.status(500).json({
        error: "Erro ao criar pedido"
    });
  }
};

exports.getOrder = async (req, res) => {
    try {
        const order = await service.getOrder(req.params.id);
        res.json(order);
    } catch (error) {
        if (error.message === "Pedido não encontrado") {
            return res.status(404).json({ error: error.message });
        }

        res.status(500).json({
            error: "Erro ao buscar pedido"
        });
    }
};

exports.listOrders = async (req, res) => {
    try {
        const orders = await service.listOrders();
        res.json(orders);
    } catch (error) {
        res.status(500).json({
            error: "Erro ao listar pedidos"
        });
    }

};

exports.updateOrder = async (req, res) => {
    try {
    const updated = await service.updateOrder(req.params.id, req.body);
    res.json({
        message: "Pedido atualizado",
        orderId: updated
    });
    } catch (error) {
        res.status(500).json({
            error: "Erro ao atualizar pedido"
        });
    }
};

exports.deleteOrder = async (req, res) => {
    try {
        await service.deleteOrder(req.params.id);
        res.json({
            message: "Pedido deletado"
        });
    } catch (error) {
        res.status(500).json({
            error: "Erro ao deletar pedido"
        });
    }
};