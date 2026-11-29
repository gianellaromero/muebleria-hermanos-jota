const Product = require("../models/Product");

const descontarStock = async (productoId, cantidad, session) => {
    const producto = await Product.findOneAndUpdate(
        {
            _id: productoId,
            stock: { $gte: cantidad },
        },
        {
            $inc: { stock: -cantidad },
        },
        {
            new: true,
            session,
        }
    );

    if (!producto) {
        const error = new Error(
            `Producto ${productoId} inexistente o sin stock suficiente`
        );
        error.statusCode = 400;
        throw error;
    }

    return producto;
};

module.exports = { descontarStock };