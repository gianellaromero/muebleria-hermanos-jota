const mongoose = require("mongoose");
const Pedido = require("../models/Pedido");
const Product = require("../models/Product");
const { descontarStock } = require("../services/productService");

const crearPedido = async (req, res, next) => {
  let session;

  try {
    const { productos } = req.body;

    if (!Array.isArray(productos) || productos.length === 0) {
      return res.status(400).json({
        mensaje: "El pedido debe incluir al menos un producto",
      });
    }

    for (const item of productos) {
      if (
        !item.producto ||
        !mongoose.isValidObjectId(item.producto) ||
        !Number.isInteger(item.cantidad) ||
        item.cantidad < 1
      ) {
        return res.status(400).json({
          mensaje: "Cada producto debe tener un ID válido y una cantidad entera mayor a cero",
        });
      }
    }

    if (!req.user?._id) {
      return res.status(401).json({
        mensaje: "Debes iniciar sesión para crear un pedido",
      });
    }

    session = await mongoose.startSession();
    session.startTransaction();

    const idsProductos = productos.map((item) => item.producto);

    const productosDB = await Product.find({
      _id: { $in: idsProductos },
    }).session(session);

    if (productosDB.length !== new Set(idsProductos.map(String)).size) {
      const error = new Error("Uno o más productos no existen");
      error.statusCode = 404;
      throw error;
    }

    // Descontar el stock mediante el servicio
    for (const item of productos) {
      await descontarStock(
        item.producto,
        item.cantidad,
        session
      );
    }

    const productosCalculados = productos.map((item) => {
      const productoDB = productosDB.find(
        (producto) => producto._id.toString() === item.producto
      );

      const subtotal = productoDB.precio * item.cantidad;

      return {
        producto: productoDB._id,
        nombre: productoDB.nombre,
        precio: productoDB.precio,
        cantidad: item.cantidad,
        subtotal,
      };
    });

    const total = productosCalculados.reduce(
      (acumulado, item) => acumulado + item.subtotal,
      0
    );

    const pedido = new Pedido({
      usuario: req.user._id,
      productos: productosCalculados,
      total,
    });

    await pedido.save({ session });

    await session.commitTransaction();

    return res.status(201).json(pedido);

  } catch (error) {
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }

    next(error);

  } finally {
    if (session) {
      await session.endSession();
    }
  }
};
  const misPedidos = async (req, res, next) => {
    try {
      if (!req.user?._id) {
        return res.status(401).json({
          mensaje: "Debes iniciar sesión para ver tus pedidos",
        });
      }

      const pedidos = await Pedido.find({ usuario: req.user._id })
        .populate("productos.producto")
        .sort({ createdAt: -1 });

      return res.json(pedidos);
    } catch (error) {
      next(error);
    }
  };
  module.exports = {
    crearPedido,
    misPedidos,
  };